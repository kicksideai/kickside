#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Select native gates for a PR and its transitive in-repository consumers."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess

import yaml


def git_paths(repository, *arguments):
    output = subprocess.check_output(['git', *arguments], cwd=repository)
    return output.decode().rstrip('\0').split('\0') if output else []


def owner(path, modules):
    return next((module for module in modules if path.startswith(module + '/')), None)


def test_source(path):
    """Whether a path inside a module only feeds that module's own test runs."""
    parts = path.split('/')
    return (parts[0].startswith('test') or parts[-1].startswith('vitest.config.')
            or any(part in ('test', 'tests', '__tests__') for part in parts[:-1]))


MATRIX = '.github/module-matrix.json'
SPEC_FILE = re.compile(r'\.(test|spec)\.(ts|tsx|js|jsx|mjs|cjs)$')
IGNORED_DIRS = {'node_modules', 'dist', '.wippy', '.git'}


def has_vitest_specs(directory):
    for _, dirs, files in os.walk(directory):
        dirs[:] = [name for name in dirs if name not in IGNORED_DIRS]
        if any(SPEC_FILE.search(name) and not name.endswith('.browser.mjs') for name in files):
            return True
    return False


def ui_test_command(repository, module, commands):
    """Return a Vitest command for a module's UI package when its row does not run one."""
    if re.search(r'\btest-ui\b|\bvitest\b', commands):
        return None
    module_root = repository / module
    for candidate in (module_root / 'ui', module_root):
        package_file = candidate / 'package.json'
        if not package_file.is_file():
            continue
        package = json.loads(package_file.read_text())
        scripts = package.get('scripts') or {}
        test_script = scripts.get('test', '')
        deps = {**(package.get('dependencies') or {}), **(package.get('devDependencies') or {})}
        if 'vitest' not in test_script and 'vitest' not in deps:
            continue
        if not has_vitest_specs(candidate):
            continue
        if candidate == module_root and re.search(r'(?m)^make test\b', commands):
            return None
        relative = candidate.relative_to(repository).as_posix()
        if 'vitest' in test_script:
            return f'( cd {relative} && npm test -- --maxWorkers=2 )'
        return f'( cd {relative} && npx --no-install vitest run --maxWorkers=2 )'
    return None


def insert_ui_command(commands, command):
    lines = commands.splitlines()
    for anchor in (r'^make build\b', r'^make install\b'):
        for index, line in enumerate(lines):
            if re.match(anchor, line):
                lines.insert(index + 1, command)
                return '\n'.join(lines) + ('\n' if commands.endswith('\n') else '')
    lines.append(command)
    return '\n'.join(lines) + ('\n' if commands.endswith('\n') else '')


def with_ui_specs(repository, matrix):
    rows = []
    for row in matrix['include']:
        if row['engine'] == 'sqlite':
            command = ui_test_command(repository, row['module'], row['commands'])
            if command:
                row = {**row, 'commands': insert_ui_command(row['commands'], command)}
        rows.append(row)
    return {**matrix, 'include': rows}


def changed_matrix_modules(repository, base, head):
    """Modules whose rows differ between two revisions of the matrix, or None when more than rows differ."""
    def rows(revision):
        content = subprocess.check_output(['git', 'show', f'{revision}:{MATRIX}'], cwd=repository)
        matrix = json.loads(content)
        if set(matrix) != {'include'}:
            return None
        return {(row['module'], row['engine']): row for row in matrix['include']}
    before, after = rows(base), rows(head)
    if before is None or after is None:
        return None
    return {key[0] for key in before.keys() | after.keys() if before.get(key) != after.get(key)}


def target_owner(path, repository, modules):
    target = path.resolve()
    if target.is_relative_to(repository):
        return owner(target.relative_to(repository).as_posix() + '/', modules)
    return None


def dependency_graph(repository, modules):
    identities = {}
    for module in modules:
        manifest = yaml.safe_load((repository / module / 'wippy.yaml').read_text())
        identities[manifest['organization'] + '/' + manifest['module']] = module
    consumers = {module: set() for module in modules}
    harness_consumers = {module: set() for module in modules}
    external = {module: set() for module in [*modules, None]}
    resolved = {module: set() for module in [*modules, None]}
    for path in git_paths(repository, 'ls-files', '-z'):
        source = repository / path
        module = owner(path, modules)
        # A harness dependency feeds that module's own tests, not the modules built on it.
        harness = module and test_source(path[len(module) + 1:])
        dependencies = set()
        if source.is_symlink():
            dependency = target_owner(source, repository, modules)
            if dependency:
                dependencies.add(dependency)
        if source.name == 'wippy.lock':
            lock = yaml.safe_load(source.read_text())
            for entry in lock.get('modules', []):
                resolved[module].add(entry['name'])
                dependency = identities.get(entry['name'])
                if dependency:
                    dependencies.add(dependency)
        if source.suffix in ('.yaml', '.yml'):
            text = source.read_text()
            if 'ns.dependency' in text or source.name == '.wippy.yaml':
                for document in yaml.safe_load_all(text):
                    if isinstance(document, dict):
                        for component, reference in document.get('workspace', {}).get('replacements', {}).items():
                            dependency = target_owner(source.parent / reference, repository, modules)
                            if dependency:
                                dependencies.add(dependency)
                                resolved[module].add(component)
                        for entry in document.get('entries', []):
                            if entry.get('kind') == 'ns.dependency':
                                dependency = identities.get(entry['component'])
                                if dependency:
                                    dependencies.add(dependency)
                                else:
                                    external[module].add(entry['component'])
        # Frontend aliases and relative imports also consume sibling source.
        if module and source.suffix in ('.json', '.ts', '.tsx', '.js', '.mjs', '.vue'):
            for reference in re.findall(r'''["'](\.{1,2}/[^"'\n]+)["']''', source.read_text()):
                dependency = target_owner(source.parent / reference, repository, modules)
                if dependency:
                    dependencies.add(dependency)
        for dependency in dependencies:
            # A declaration outside a module belongs to shared infrastructure.
            (harness_consumers if harness else consumers)[dependency].add(module)
    for module in external:
        if external[module] - resolved[module]:
            # Without a resolved closure, any local module can feed the external chain.
            for dependency in modules:
                consumers[dependency].add(module)
    return consumers, harness_consumers


def select_matrix(repository, event_name, event):
    repository = repository.resolve()
    matrix = json.loads((repository / '.github/module-matrix.json').read_text())
    if event_name != 'pull_request' or event['pull_request']['head']['ref'].startswith('release-please--'):
        return with_ui_specs(repository, matrix)
    pull_request = event['pull_request']
    changed = git_paths(repository, 'diff', '--name-only', '-z', '--no-renames',
                        pull_request['base']['sha'] + '...' + pull_request['head']['sha'], '--')
    modules = sorted({row['module'] for row in matrix['include']})
    # A matrix row only runs the commands of its own module, so a row change selects that module and no consumer.
    rows = MATRIX in changed
    changed = [path for path in changed if path != MATRIX]
    selected = {owner(path, modules) for path in changed}
    if None in selected:
        return with_ui_specs(repository, matrix)
    matrix_modules = set()
    if rows:
        base = subprocess.check_output(['git', 'merge-base', pull_request['base']['sha'],
                                        pull_request['head']['sha']], cwd=repository, text=True).strip()
        matrix_modules = changed_matrix_modules(repository, base, pull_request['head']['sha'])
        if matrix_modules is None:
            return with_ui_specs(repository, matrix)
    consumers, harness_consumers = dependency_graph(repository, modules)
    pending = list(selected)
    while pending:
        for consumer in consumers[pending.pop()]:
            if consumer is None:
                return with_ui_specs(repository, matrix)
            if consumer not in selected:
                selected.add(consumer)
                pending.append(consumer)
    for module in list(selected):
        selected.update(harness_consumers[module])
    selected.update(matrix_modules)
    return with_ui_specs(repository, {'include': [row for row in matrix['include'] if row['module'] in selected]})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repository', type=Path, default=Path.cwd())
    arguments = parser.parse_args()
    event = json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
    matrix = select_matrix(arguments.repository, os.environ['GITHUB_EVENT_NAME'], event)
    modules = sorted({row['module'] for row in matrix['include']})
    with open(os.environ['GITHUB_OUTPUT'], 'a') as output:
        output.write('matrix=' + json.dumps(matrix, separators=(',', ':')) + '\n')
        output.write('modules=' + json.dumps(modules, separators=(',', ':')) + '\n')
    print(f'Select {len(modules)} modules / {len(matrix["include"])} module-engine jobs')
    print('\n'.join(modules))


if __name__ == '__main__':
    main()
