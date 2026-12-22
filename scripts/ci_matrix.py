#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Select native gates for a PR and its transitive in-repository consumers."""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import subprocess
import urllib.parse
import urllib.request

import yaml


def git_paths(repository, *arguments):
    output = subprocess.check_output(['git', *arguments], cwd=repository)
    return output.decode().rstrip('\0').split('\0') if output else []


def owner(path, modules):
    return max((module for module in modules if path.startswith(module + '/')), key=len, default=None)


def test_source(path):
    """Whether a path inside a module only feeds that module's own test runs."""
    parts = path.split('/')
    return (parts[0].startswith('test') or parts[-1].startswith('vitest.config.')
            or any(part in ('test', 'tests', '__tests__') for part in parts[:-1]))


def test_file(path):
    """Whether a path inside a module is a test, wherever it lies."""
    return test_source(path) or re.search(r'(\.(spec|test)\.(ts|tsx|js|mjs)|(^|/)vitest(\.\w+)?\.config\.\w+)$', path) is not None


def readings(path, modules):
    """The names under which another module reads a test file: itself and, for one in a test folder, every folder down to that one."""
    module = owner(path, modules)
    parts = path[len(module) + 1:].split('/')
    folder = next((index for index, part in enumerate(parts) if part.startswith('test') and index == 0
                   or part in ('test', 'tests', '__tests__')), len(parts) - 1)
    names = {'/'.join([module, *parts[:end]]) for end in range(folder + 1, len(parts) + 1)}
    return names | {os.path.splitext(path)[0]}


def test_readers(repository, modules, matrix, paths):
    """The modules that read any of these test files of another module, by a relative path, a link or a row command."""
    wanted = {name: owner(path, modules) for path in paths for name in readings(path, modules)}
    readers = set()
    if not wanted:
        return readers
    for path in git_paths(repository, 'ls-files', '-z'):
        module = owner(path, modules)
        source = repository / path
        if not module or not source.exists():
            continue
        if source.is_symlink():
            references = [os.readlink(source)]
        elif source.is_file():
            try:
                references = re.findall(r'(?:\.\./)+[\w.@/-]*[\w@-]', source.read_text())
            except UnicodeDecodeError:
                continue
        else:
            continue
        for reference in references:
            target = Path(os.path.normpath(source.parent / reference))
            if target.is_relative_to(repository):
                name = target.relative_to(repository).as_posix()
                if wanted.get(name, module) != module:
                    readers.add(module)
    for row in matrix['include']:
        for name, module in wanted.items():
            if row['module'] != module and re.search(r'(?<![\w./-])' + re.escape(name) + r'(?![\w-])', row['commands']):
                readers.add(row['module'])
    return readers


def package_manifests(repository, modules):
    """The module of every package.json inside a module, with its content."""
    for path in git_paths(repository, 'ls-files', '-z'):
        module = owner(path, modules)
        if module and Path(path).name == 'package.json':
            yield module, path, json.loads((repository / path).read_text())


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
    manifests = list(package_manifests(repository, modules))
    packages = {manifest['name']: module for module, _, manifest in manifests if 'name' in manifest}
    # A module that takes another module's package builds from it.
    taken = set()
    for module, path, manifest in manifests:
        for section in ('dependencies', 'devDependencies', 'peerDependencies'):
            for name in manifest.get(section, {}):
                dependency = packages.get(name)
                if dependency and dependency != module:
                    taken.add(dependency)
                    (harness_consumers if test_source(path[len(module) + 1:]) else consumers)[dependency].add(module)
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
    # What a taken package is declared for outside the modules, its takers cover.
    for dependency in taken:
        consumers[dependency].discard(None)
    for module in external:
        # The wippy packages come from the Hub and take nothing from this repository.
        if any(not component.startswith('wippy/') for component in external[module] - resolved[module]):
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
    # A draft is checked in its own modules; the run that marking it ready starts is the full one.
    draft = pull_request.get('draft')
    changed = git_paths(repository, 'diff', '--name-only', '-z', '--no-renames',
                        pull_request['base']['sha'] + '...' + pull_request['head']['sha'], '--')
    modules = sorted({row['module'] for row in matrix['include']})
    # A matrix row only runs the commands of its own module, so a row change selects that module and no consumer.
    rows = MATRIX in changed
    changed = [path for path in changed if path != MATRIX]
    if not draft and None in {owner(path, modules) for path in changed}:
        return matrix
    changed = [path for path in changed if owner(path, modules)]
    matrix_modules = set()
    if rows:
        base = subprocess.check_output(['git', 'merge-base', pull_request['base']['sha'],
                                        pull_request['head']['sha']], cwd=repository, text=True).strip()
        matrix_modules = changed_matrix_modules(repository, base, pull_request['head']['sha'])
        if matrix_modules is None:
            if not draft:
                return matrix
            matrix_modules = set()
    if draft:
        selected = {owner(path, modules) for path in changed} | matrix_modules
        return {'include': [row for row in matrix['include'] if row['module'] in selected]}
    # A test file is read by its own module alone, unless another one reads it; that one counts as changed.
    tests = [path for path in changed if test_file(path[len(owner(path, modules)) + 1:])]
    selected = {owner(path, modules) for path in changed if path not in tests}
    selected |= test_readers(repository, modules, matrix, tests)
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
    selected.update(owner(path, modules) for path in tests)
    selected.update(matrix_modules)
    return {'include': [row for row in matrix['include'] if row['module'] in selected]}


# The pre-check runs matrix rows of a pull request on our cluster and reports them in a check run of the GitHub App kickside-ci. Only
# the app itself can create a check run under its id.
PRECHECK = 'kickside-ci/precheck'
PRECHECK_APP = 6318073


def passed_rows(answer, head, committed):
    """(module, engine) of the rows the pre-check passed on this head, committed at that Unix time, the main commit it merged the head
    into, and the result in words."""
    runs = [run for run in answer['check_runs']
            if run['name'] == PRECHECK and (run['app'] or {}).get('id') == PRECHECK_APP]
    if not runs:
        return set(), None, f'no pre-check of app {PRECHECK_APP} on {head}'
    run = max(runs, key=lambda run: run['id'])
    if run['head_sha'] != head:
        return set(), None, f'the pre-check is of another commit, {run["head_sha"]}'
    if run['status'] != 'completed' or run['conclusion'] != 'success':
        return set(), None, f'the pre-check is {run["conclusion"] or run["status"]}'
    completed = datetime.strptime(run['completed_at'], '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=timezone.utc)
    if completed.timestamp() < committed:
        return set(), None, 'the pre-check is older than the head'
    try:
        text = json.loads(run['output']['text'])
        base, rows = text['base'], {(module, engine) for module, engine in text['rows']}
    except (KeyError, TypeError, ValueError):
        return set(), None, 'the pre-check does not name its base and rows'
    if not all(isinstance(value, str) for value in (base, *(value for row in rows for value in row))):
        return set(), None, 'the pre-check does not name its base and rows'
    return rows, base, f'the pre-check passed {len(rows)} rows on {head} merged into {base}'


def still_passed(repository, rows, base, head):
    """The passed rows that main did not touch between the pre-check's base and the main commit this run merges the head into."""
    parents = git_text(repository, 'rev-list', '--parents', '-n1', 'HEAD').split()[1:]
    if len(parents) != 2 or parents[1] != head:
        return set(), f'the checkout is not a merge of {head}'
    if not re.fullmatch('[0-9a-f]{40}', base) or subprocess.run(
            ['git', 'merge-base', '--is-ancestor', base, parents[0]], cwd=repository, stderr=subprocess.DEVNULL).returncode:
        return set(), f'main at {parents[0]} does not contain the base of the pre-check, {base}'
    # What main gained is selected as a pull request with these changes would be: its modules and their dependents.
    changed = {(row['module'], row['engine']) for row in select_matrix(repository, 'pull_request', {'pull_request': {
        'base': {'sha': base}, 'head': {'sha': parents[0], 'ref': 'main'}}})['include']}
    again = rows & changed
    return rows - again, f'{len(again)} of them run again, main changed since the pre-check' if again else 'main did not change them since'


def git_text(repository, *arguments):
    return subprocess.check_output(['git', *arguments], cwd=repository, text=True).strip()


def precheck(repository, head):
    """The rows that need no second run as GitHub answers now, and why. Without a usable answer nothing counts as passed."""
    committed = int(git_text(repository, 'show', '-s', '--format=%ct', head))
    query = urllib.parse.urlencode({'check_name': PRECHECK, 'filter': 'latest', 'per_page': 100})
    try:
        request = urllib.request.Request(
            f'{os.environ["GITHUB_API_URL"]}/repos/{os.environ["GITHUB_REPOSITORY"]}/commits/{head}/check-runs?{query}',
            headers={'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + os.environ['GITHUB_TOKEN']})
        with urllib.request.urlopen(request, timeout=30) as response:
            rows, base, reason = passed_rows(json.load(response), head, committed)
    except (OSError, KeyError, TypeError, ValueError) as error:
        return set(), f'GitHub gave no usable answer about the pre-check ({error!r})'
    if not rows:
        return set(), reason
    rows, since = still_passed(repository, rows, base, head)
    return rows, f'{reason}; {since}'


def remaining_rows(matrix, passed):
    return {'include': [row for row in matrix['include'] if (row['module'], row['engine']) not in passed]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repository', type=Path, default=Path.cwd())
    arguments = parser.parse_args()
    event = json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
    event_name = os.environ['GITHUB_EVENT_NAME']
    selected = select_matrix(arguments.repository, event_name, event)
    modules = sorted({row['module'] for row in selected['include']})
    matrix = selected
    # The full matrix (main, releases, changes to the workflow or other shared paths) always runs.
    if selected != select_matrix(arguments.repository, 'push', event):
        passed, reason = precheck(arguments.repository, event['pull_request']['head']['sha'])
        matrix = remaining_rows(selected, passed)
        print(f'Pre-check: {reason}')
        skipped = [row for row in selected['include'] if row not in matrix['include']]
        print('Not run again, passed in the pre-check:' if skipped else 'Pre-check covers no selected row: every selected row runs')
        print(''.join(f'  {row["module"]} / {row["engine"]}\n' for row in skipped), end='')
    with open(os.environ['GITHUB_OUTPUT'], 'a') as output:
        output.write('matrix=' + json.dumps(matrix, separators=(',', ':')) + '\n')
        output.write('modules=' + json.dumps(modules, separators=(',', ':')) + '\n')
    print(f'Select {len(modules)} modules / {len(matrix["include"])} module-engine jobs')
    print('\n'.join(modules))


if __name__ == '__main__':
    main()
