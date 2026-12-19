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
        return matrix
    pull_request = event['pull_request']
    changed = git_paths(repository, 'diff', '--name-only', '-z', '--no-renames',
                        pull_request['base']['sha'] + '...' + pull_request['head']['sha'], '--')
    modules = sorted({row['module'] for row in matrix['include']})
    # A matrix row only runs the commands of its own module, so a row change selects that module and no consumer.
    rows = MATRIX in changed
    changed = [path for path in changed if path != MATRIX]
    selected = {owner(path, modules) for path in changed}
    if None in selected:
        return matrix
    matrix_modules = set()
    if rows:
        base = subprocess.check_output(['git', 'merge-base', pull_request['base']['sha'],
                                        pull_request['head']['sha']], cwd=repository, text=True).strip()
        matrix_modules = changed_matrix_modules(repository, base, pull_request['head']['sha'])
        if matrix_modules is None:
            return matrix
    consumers, harness_consumers = dependency_graph(repository, modules)
    pending = list(selected)
    while pending:
        for consumer in consumers[pending.pop()]:
            if consumer is None:
                return matrix
            if consumer not in selected:
                selected.add(consumer)
                pending.append(consumer)
    for module in list(selected):
        selected.update(harness_consumers[module])
    selected.update(matrix_modules)
    return {'include': [row for row in matrix['include'] if row['module'] in selected]}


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
