# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""PR matrices follow source ownership and transitive dependencies."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from ci_matrix import dependency_graph, select_matrix


class MatrixTests(unittest.TestCase):
    def setUp(self):
        self.scratch = tempfile.TemporaryDirectory()
        self.addCleanup(self.scratch.cleanup)
        self.root = Path(self.scratch.name)
        self.git('init', '-q')
        self.git('config', 'user.name', 'Test')
        self.git('config', 'user.email', 'test@example.invalid')
        self.paths = ['core/base', 'platform/middle', 'platform/leaf', 'platform/other']
        self.matrix = {'include': [
            {'module': module, 'engine': engine, 'commands': 'test ' + module}
            for module in self.paths for engine in ('sqlite', 'postgres')]}
        self.write('.github/module-matrix.json', json.dumps(self.matrix))
        for module in self.paths:
            self.write(module + '/wippy.yaml',
                       'organization: example\nmodule: ' + module.split('/')[-1] + '\n')
        self.dependency('platform/middle', 'base')
        self.dependency('platform/leaf', 'middle', directory='test')
        self.base = self.commit()

    def git(self, *args):
        return subprocess.check_output(['git', *args], cwd=self.root, text=True).strip()

    def write(self, path, content):
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content)

    def dependency(self, module, dependency, directory='src'):
        self.write(f'{module}/{directory}/_index.yaml', yaml.safe_dump({
            'entries': [{'kind': 'ns.dependency', 'component': 'example/' + dependency}]}))

    def commit(self):
        self.git('add', '.')
        self.git('commit', '-qm', 'test fixture')
        return self.git('rev-parse', 'HEAD')

    def select(self, event_name='pull_request', branch='feature'):
        return select_matrix(self.root, event_name, {'pull_request': {
            'base': {'sha': self.base}, 'head': {'sha': self.git('rev-parse', 'HEAD'), 'ref': branch}}})

    def assert_modules(self, expected, **kwargs):
        result = self.select(**kwargs)
        self.assertEqual(result, {'include': [row for row in self.matrix['include']
                                             if row['module'] in expected]})

    def test_one_module_keeps_its_engines_and_commands(self):
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(['platform/other'])

    def test_core_change_selects_transitive_source_and_harness_dependents(self):
        self.write('core/base/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths[:3])

    def test_dependencies_use_manifest_identity_and_terminate_on_cycles(self):
        self.write('platform/other/wippy.yaml', 'organization: example\nmodule: renamed\n')
        self.dependency('platform/middle', 'renamed')
        self.dependency('platform/other', 'middle')
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths[1:])

    def test_external_dependencies_and_non_dependency_entries_add_no_edges(self):
        self.write('platform/leaf/src/_index.yaml', '''entries:
  - kind: ns.dependency
    component: elsewhere/other
  - kind: registry.entry
    component: example/other
''')
        self.write('platform/leaf/test/wippy.lock', yaml.safe_dump({
            'modules': [{'name': 'elsewhere/other'}]}))
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(['platform/other'])

    def test_symlinked_harness_inputs_select_transitive_consumers(self):
        self.write('platform/other/src/maintenance_actors/_index.yaml', 'entries: []\n')
        link = self.root / 'platform/middle/test/maintenance_actor_declarations/core/_index.yaml'
        link.parent.mkdir(parents=True)
        link.symlink_to('../../../../other/src/maintenance_actors/_index.yaml')
        self.base = self.commit()
        self.write('platform/other/src/maintenance_actors/_index.yaml', 'entries: []\nversion: "1.0"\n')
        self.commit()
        self.assert_modules(['platform/other', 'platform/middle'])

    def test_symlinked_directories_select_consumers(self):
        self.write('platform/other/src/policies/policy.lua', 'return {}')
        link = self.root / 'platform/leaf/test/policies'
        link.parent.mkdir(parents=True, exist_ok=True)
        link.symlink_to('../../other/src/policies', target_is_directory=True)
        self.base = self.commit()
        self.write('platform/other/src/policies/policy.lua', 'return {changed = true}')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf'])

    def test_harness_workspace_replacements_select_local_consumers(self):
        self.dependency('platform/leaf', 'external', directory='test')
        self.write('platform/leaf/test/.wippy.yaml', yaml.safe_dump({
            'workspace': {'replacements': {'example/other': '../../other'}}}))
        self.write('platform/leaf/test/wippy.lock', yaml.safe_dump({
            'modules': [{'name': 'example/external'}]}))
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf'])

    def test_harness_dependencies_select_the_harness_owner_only(self):
        self.dependency('platform/middle', 'other', directory='test')
        self.write('platform/leaf/test/wippy.lock', yaml.safe_dump({
            'modules': [{'name': 'example/middle'}]}))
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(['platform/other', 'platform/middle'])

    def test_source_dependencies_of_a_harness_dependent_stay_transitive(self):
        self.dependency('platform/middle', 'other', directory='test')
        self.base = self.commit()
        self.write('core/base/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths[:3])

    def test_lockfile_local_modules_select_consumers_through_external_dependencies(self):
        self.dependency('platform/middle', 'external')
        self.write('platform/middle/test/wippy.lock', yaml.safe_dump({
            'modules': [{'name': 'example/external'}, {'name': 'example/other'}]}))
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(['platform/middle', 'platform/other'])

    def test_unresolved_external_chain_selects_consumer_and_its_dependents(self):
        for index, locked_modules in enumerate((None, [{'name': 'example/base'}])):
            with self.subTest(locked_modules=locked_modules):
                self.dependency('platform/middle', 'external')
                if locked_modules is not None:
                    self.write('platform/middle/test/wippy.lock', yaml.safe_dump({
                        'modules': locked_modules}))
                self.base = self.commit()
                self.write('platform/other/source.lua', f'return {{value = {index}}}')
                self.commit()
                self.assert_modules(self.paths[1:])

    def test_unresolved_external_chain_does_not_add_jobs_for_empty_diff(self):
        self.dependency('platform/middle', 'external')
        self.base = self.commit()
        self.assert_modules([])

    def test_unresolved_shared_external_chain_selects_every_module(self):
        self.dependency('build-inputs', 'external')
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths)

    def test_local_frontend_source_imports_select_their_consumers(self):
        self.write('platform/leaf/ui/vite.config.ts',
                   "export default {alias: {shared: resolve(__dirname, '../../other/ui/src')}}\n")
        self.base = self.commit()
        self.write('platform/other/ui/src/control.ts', 'export const value = 1')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf'])

    def test_shared_build_dependencies_select_every_module(self):
        self.dependency('build-inputs', 'other')
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths)

    def test_renames_select_both_source_and_destination_owners(self):
        self.write('platform/other/move.lua', 'return {}')
        self.base = self.commit()
        self.git('mv', 'platform/other/move.lua', 'platform/leaf/move.lua')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf'])

    def test_deletions_select_the_owner_and_dependents(self):
        self.git('rm', 'platform/middle/src/_index.yaml')
        self.commit()
        self.assert_modules(['platform/middle', 'platform/leaf'])

    def test_diff_uses_the_merge_base(self):
        self.write('platform/other/source.lua', 'return {}')
        head = self.commit()
        self.git('reset', '--hard', self.base)
        self.write('core/base/unrelated.lua', 'return {}')
        base = self.commit()
        result = select_matrix(self.root, 'pull_request', {'pull_request': {
            'base': {'sha': base}, 'head': {'sha': head, 'ref': 'feature'}}})
        self.assertEqual({row['module'] for row in result['include']}, {'platform/other'})

    def write_matrix(self, rows):
        self.write('.github/module-matrix.json', json.dumps({'include': rows}))

    def test_matrix_row_change_selects_only_the_module_of_that_row(self):
        rows = [dict(row, commands=row['commands'] + ' --changed') if row['module'] == 'platform/other'
                else row for row in self.matrix['include']]
        self.write_matrix(rows)
        self.commit()
        self.matrix = {'include': rows}
        self.assert_modules(['platform/other'])

    def test_matrix_row_added_or_removed_selects_only_that_module(self):
        rows = [row for row in self.matrix['include']
                if (row['module'], row['engine']) != ('platform/leaf', 'postgres')]
        self.write_matrix(rows)
        self.commit()
        self.matrix = {'include': rows}
        self.assert_modules(['platform/leaf'])
        self.base = self.git('rev-parse', 'HEAD')
        rows = rows + [{'module': 'platform/other', 'engine': 'extra', 'commands': 'test extra'}]
        self.write_matrix(rows)
        self.commit()
        self.matrix = {'include': rows}
        self.assert_modules(['platform/other'])

    def test_matrix_reordering_and_whitespace_select_nothing(self):
        self.write('.github/module-matrix.json',
                   json.dumps({'include': list(reversed(self.matrix['include']))}, indent=2))
        self.commit()
        self.matrix = json.loads((self.root / '.github/module-matrix.json').read_text())
        self.assert_modules([])

    def test_matrix_change_with_a_source_change_adds_the_modules_of_both(self):
        rows = [dict(row, commands=row['commands'] + ' --changed') if row['module'] == 'platform/other'
                else row for row in self.matrix['include']]
        self.write_matrix(rows)
        self.write('core/base/source.lua', 'return {}')
        self.commit()
        self.matrix = {'include': rows}
        self.assert_modules(self.paths)

    def test_matrix_changes_beyond_rows_select_the_full_matrix(self):
        self.write('.github/module-matrix.json', json.dumps({**self.matrix, 'fail-fast': False}))
        self.commit()
        self.assertEqual(self.select(), json.loads((self.root / '.github/module-matrix.json').read_text()))

    def test_test_sources_that_read_other_modules_select_only_their_owner(self):
        self.dependency('platform/middle', 'leaf')
        self.write('platform/leaf/ui/tests/read.test.ts',
                   "import {value} from '../../../other/ui/src/value'\n")
        self.write('platform/leaf/ui/vitest.config.ts',
                   "export default {root: '../../other/ui/'}\n")
        self.base = self.commit()
        self.write('platform/other/ui/src/value.ts', 'export const value = 1')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf'])

    def test_build_sources_that_read_other_modules_keep_transitive_consumers(self):
        self.dependency('platform/middle', 'leaf')
        self.write('platform/leaf/ui/src/read.ts',
                   "import {value} from '../../../other/ui/src/value'\n")
        self.base = self.commit()
        self.write('platform/other/ui/src/value.ts', 'export const value = 1')
        self.commit()
        self.assert_modules(['platform/other', 'platform/leaf', 'platform/middle'])

    def test_shared_paths_select_the_full_matrix(self):
        for path in ('.github/workflows/ci.yml', 'Makefile', 'scripts/build.py',
                     'build-inputs/source.lua', 'root-config.yaml', 'core/shared.lua'):
            with self.subTest(path=path):
                self.write(path, 'shared input')
                self.commit()
                self.assert_modules(self.paths)
                self.git('reset', '--hard', self.base)

    def test_main_push_dispatch_and_reusable_workflow_keep_the_full_matrix(self):
        for event_name in ('push', 'workflow_dispatch', 'workflow_call'):
            with self.subTest(event=event_name):
                self.assertEqual(select_matrix(self.root, event_name, {}), self.matrix)

    def test_release_please_pr_keeps_the_full_matrix(self):
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        self.assert_modules(self.paths, branch='release-please--branches--main')

    def test_empty_diff_emits_no_jobs(self):
        self.assert_modules([])

    def test_missing_diff_commit_fails(self):
        self.base = 'f' * 40
        with self.assertRaises(subprocess.CalledProcessError):
            self.select()

    def test_invalid_dependency_yaml_fails(self):
        self.write('platform/other/src/_index.yaml', 'entries: [ns.dependency')
        self.commit()
        with self.assertRaises(yaml.YAMLError):
            self.select()

    def test_module_with_ui_specs_runs_them_on_sqlite_when_row_omits_them(self):
        rows = [
            {'module': module, 'engine': engine,
             'commands': f'set -euo pipefail\nmake install MOD={module.split("/")[-1]}\nmake build MOD={module.split("/")[-1]}\nwippy test\n'}
            for module in self.paths for engine in ('sqlite', 'postgres')
        ]
        self.write_matrix(rows)
        self.write('platform/other/ui/package.json', json.dumps({'scripts': {'test': 'vitest run'}}))
        self.write('platform/other/ui/src/app/other.spec.ts', 'export {}\n')
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        expected_ui = '( cd platform/other/ui && npm test -- --maxWorkers=2 )'
        for event_name in ('pull_request', 'push'):
            with self.subTest(event=event_name):
                result = self.select(event_name=event_name)
                sqlite_row = next(r for r in result['include'] if r['module'] == 'platform/other' and r['engine'] == 'sqlite')
                postgres_row = next(r for r in result['include'] if r['module'] == 'platform/other' and r['engine'] == 'postgres')
                lines = sqlite_row['commands'].splitlines()
                self.assertIn(expected_ui, lines)
                self.assertGreater(lines.index(expected_ui), lines.index('make build MOD=other'))
                self.assertLess(lines.index(expected_ui), lines.index('wippy test'))
                self.assertNotIn(expected_ui, postgres_row['commands'])

    def test_module_with_ui_specs_and_no_test_script_runs_vitest(self):
        self.write('platform/other/ui/package.json', json.dumps({'devDependencies': {'vitest': '^4.0.0'}}))
        self.write('platform/other/ui/src/app/other.test.ts', 'export {}\n')
        self.base = self.commit()
        self.write('platform/other/source.lua', 'return {}')
        self.commit()
        result = self.select()
        sqlite_row = next(r for r in result['include'] if r['module'] == 'platform/other' and r['engine'] == 'sqlite')
        postgres_row = next(r for r in result['include'] if r['module'] == 'platform/other' and r['engine'] == 'postgres')
        expected_ui = '( cd platform/other/ui && npx --no-install vitest run --maxWorkers=2 )'
        self.assertIn(expected_ui, sqlite_row['commands'].splitlines())
        self.assertNotIn(expected_ui, postgres_row['commands'])

    def test_module_already_running_ui_specs_or_without_specs_is_unchanged(self):
        rows = [
            dict(row, commands='set -euo pipefail\nmake -C platform/other test-ui\n')
            if row['module'] == 'platform/other' and row['engine'] == 'sqlite' else row
            for row in self.matrix['include']
        ]
        self.write_matrix(rows)
        self.write('platform/other/ui/package.json', json.dumps({'scripts': {'test': 'vitest run'}}))
        self.write('platform/other/ui/src/app/other.spec.ts', 'export {}\n')
        self.write('platform/leaf/ui/package.json', json.dumps({'devDependencies': {'vitest': '^4.0.0'}}))
        self.write('platform/middle/ui/package.json', json.dumps({'scripts': {'test': 'node --test'}}))
        self.write('platform/middle/ui/test/layout.browser.mjs', 'export {}\n')
        self.base = self.commit()
        self.assertEqual(select_matrix(self.root, 'push', {}), {'include': rows})

    def test_cli_writes_matrix_and_module_outputs(self):
        self.write('platform/other/source.lua', 'return {}')
        head = self.commit()
        event = self.root / 'event.json'
        event.write_text(json.dumps({'pull_request': {
            'base': {'sha': self.base}, 'head': {'sha': head, 'ref': 'feature'}}}))
        output = self.root / 'output'
        subprocess.run([sys.executable, str(ROOT / 'scripts/ci_matrix.py'),
                        '--repository', str(self.root)], check=True, capture_output=True,
                       text=True, timeout=30, env={**os.environ, 'GITHUB_EVENT_NAME': 'pull_request',
                       'GITHUB_EVENT_PATH': str(event), 'GITHUB_OUTPUT': str(output)})
        values = dict(line.split('=', 1) for line in output.read_text().splitlines())
        self.assertEqual(json.loads(values['modules']), ['platform/other'])
        self.assertEqual(json.loads(values['matrix']), {'include': self.matrix['include'][-2:]})


class WorkflowTests(unittest.TestCase):
    def test_repository_harness_inputs_have_dependency_edges(self):
        modules = sorted({row['module'] for row in json.loads(
            (ROOT / '.github/module-matrix.json').read_text())['include']})
        source, harness = dependency_graph(ROOT, modules)
        graph = {module: source[module] | harness[module] for module in modules}
        for dependency, consumer in (('core/core', 'core/execution'),
                                     ('platform/workflows', 'core/component'),
                                     ('platform/oauth', 'platform/sync')):
            with self.subTest(dependency=dependency, consumer=consumer):
                self.assertIn(consumer, graph[dependency])

    def test_harness_only_dependencies_do_not_widen_consumers(self):
        modules = sorted({row['module'] for row in json.loads(
            (ROOT / '.github/module-matrix.json').read_text())['include']})
        source, harness = dependency_graph(ROOT, modules)
        self.assertNotIn('platform/identity', source['platform/automation'])
        self.assertIn('platform/identity', harness['platform/automation'])

    def test_workflow_consumes_selection_and_keeps_check_names(self):
        jobs = yaml.safe_load((ROOT / '.github/workflows/ci.yml').read_text())['jobs']
        modules = jobs['modules']
        self.assertEqual(modules['name'], '${{ matrix.module }} / ${{ matrix.engine }}')
        self.assertEqual(modules['needs'], 'select-modules')
        self.assertEqual(modules['strategy']['matrix'],
                         '${{ fromJSON(needs.select-modules.outputs.matrix) }}')
        self.assertIn("needs.select-modules.outputs.modules != '[]'", modules['if'])
        self.assertIn('fromJSON(needs.select-modules.outputs.modules)', jobs['app-release-assets']['if'])
        selector = jobs['select-modules']
        checkout = next(step for step in selector['steps'] if 'uses' in step)
        self.assertEqual(checkout['with']['fetch-depth'], 0)
        commands = '\n'.join(step.get('run', '') for step in selector['steps'])
        self.assertIn('test_ci_matrix.py', commands)
        self.assertIn('scripts/ci_matrix.py', commands)

    def test_full_matrix_matches_the_module_catalog_and_engine_profiles(self):
        matrix = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        catalog = json.loads((ROOT / '.github/modules.json').read_text())['modules']
        expected = {(module, engine) for module, spec in catalog.items()
                    for engine in ['sqlite', *spec['profiles']]}
        self.assertEqual({(row['module'], row['engine']) for row in matrix}, expected)
        self.assertEqual(len(matrix), len(expected))
        self.assertTrue(all(row['commands'].startswith('set -euo pipefail\n') for row in matrix))

    def test_every_module_with_vitest_specs_is_covered_by_selected_matrix(self):
        import re
        selected = select_matrix(ROOT, 'push', {})['include']
        sqlite_commands = {row['module']: row['commands'] for row in selected if row['engine'] == 'sqlite'}
        checked = []
        for package_file in sorted(ROOT.glob('platform/*/ui/package.json')):
            ui_dir = package_file.parent
            specs = [
                f for f in ui_dir.rglob('*')
                if f.is_file() and not any(part in ('node_modules', 'dist', '.wippy', '.git') for part in f.parts)
                and not f.name.endswith('.browser.mjs')
                and re.search(r'\.(test|spec)\.(ts|tsx|js|jsx|mjs|cjs)$', f.name)
            ]
            if not specs:
                continue
            module = f'platform/{ui_dir.parent.name}'
            checked.append(module)
            commands = sqlite_commands[module]
            with self.subTest(module=module):
                self.assertRegex(commands, r'\btest-ui\b|\bvitest\b|\bnpm test\b')
        self.assertIn('platform/uploads', checked)
        self.assertIn('platform/ui-kit', sqlite_commands)
        self.assertRegex(sqlite_commands['platform/ui-kit'], r'(?m)^make test\b')


if __name__ == '__main__':
    unittest.main()
