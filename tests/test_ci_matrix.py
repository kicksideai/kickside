# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""PR matrices follow source ownership and transitive dependencies."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from ci_matrix import PRECHECK, PRECHECK_APP, dependency_graph, passed_rows, remaining_rows, select_matrix


class RepositoryFixture(unittest.TestCase):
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


class MatrixTests(RepositoryFixture):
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


HEAD = 'a' * 40
COMMITTED = 1797825600  # 2026-12-21T04:00:00Z


def precheck(**changes):
    """The check run of a pre-check that passed core/base on both databases."""
    return {'id': 7, 'name': PRECHECK, 'head_sha': HEAD, 'status': 'completed', 'conclusion': 'success',
            'completed_at': '2026-12-21T04:20:00Z', 'app': {'id': PRECHECK_APP, 'slug': 'kickside-ci'},
            'output': {'text': json.dumps({'base': 'b' * 40, 'rows': [['core/base', 'sqlite'], ['core/base', 'postgres']]})},
            **changes}


class ExactSelectionTests(RepositoryFixture):
    select = MatrixTests.select
    assert_modules = MatrixTests.assert_modules

    def change(self, path, content='changed'):
        self.base = self.commit_if_dirty()
        self.write(path, content)
        self.commit()

    def commit_if_dirty(self):
        return self.commit() if self.git('status', '--porcelain') else self.git('rev-parse', 'HEAD')

    def test_a_changed_test_file_runs_its_own_module_only(self):
        for path in ('core/base/test/a_test.lua', 'core/base/test/src/_index.yaml',
                     'core/base/ui/src/app/Picker.spec.ts', 'core/base/ui/vitest.config.ts',
                     'core/base/ui/vitest.control.config.ts'):
            with self.subTest(path=path):
                self.change(path, 'entries: []')
                self.assert_modules(['core/base'])

    def test_a_test_folder_another_module_reads_keeps_that_module_and_its_dependents(self):
        self.write('core/base/test/fixtures/reply.json', '{}')
        self.write('platform/other/ui/src/reply.test.ts', "import r from '../../../../core/base/test/fixtures/reply.json'")
        self.dependency('platform/leaf', 'other')
        self.change('core/base/test/fixtures/reply.json', '{"a": 1}')
        self.assert_modules(['core/base', 'platform/other', 'platform/leaf'])

    def test_a_read_of_the_whole_test_folder_counts(self):
        self.write('platform/other/test/run.sh', 'cp -r ../../../core/base/test/fixtures .')
        self.change('core/base/test/fixtures/new.json', '{}')
        self.assert_modules(['core/base', 'platform/other'])

    def test_a_row_command_that_runs_another_modules_test_counts(self):
        for row in self.matrix['include']:
            if row['module'] == 'platform/other':
                row['commands'] = 'node core/base/test/check.mjs'
        self.write('.github/module-matrix.json', json.dumps(self.matrix))
        self.change('core/base/test/check.mjs')
        self.assert_modules(['core/base', 'platform/other'])

    def test_a_source_import_of_a_folder_does_not_read_the_specs_beside_the_source(self):
        self.write('platform/other/ui/tsconfig.json', '{"paths": ["../../../core/base/ui/src"]}')
        self.change('core/base/ui/src/app/Picker.spec.ts')
        self.assert_modules(['core/base'])

    def test_unresolved_platform_packages_add_no_consumer(self):
        self.write('platform/other/src/_index.yaml', yaml.safe_dump({
            'entries': [{'kind': 'ns.dependency', 'component': 'wippy/bootloader'}]}))
        self.change('core/base/source.lua')
        self.assert_modules(self.paths[:3])

    def kit(self, section='dependencies'):
        self.write('core/base/package/package.json', json.dumps({'name': '@example/kit'}))
        self.write('platform/other/ui/package.json',
                   json.dumps({'name': '@example/other-ui', section: {'@example/kit': '1.0.0'}}))
        self.write('build-inputs/wippy.lock', yaml.safe_dump({'modules': [{'name': 'example/base'}]}))

    def test_a_package_selects_the_modules_whose_package_json_takes_it(self):
        for section in ('dependencies', 'devDependencies', 'peerDependencies'):
            with self.subTest(section=section):
                self.kit(section)
                self.change('core/base/source.lua', section)
                self.assert_modules(self.paths)

    def test_a_declaration_outside_the_modules_does_not_widen_a_taken_package(self):
        self.kit()
        self.write('platform/middle/src/_index.yaml', 'entries: []')
        self.change('core/base/package/kit.css')
        self.assert_modules(['core/base', 'platform/other'])

    def test_a_declaration_outside_the_modules_selects_everything_without_a_taker(self):
        self.write('build-inputs/wippy.lock', yaml.safe_dump({'modules': [{'name': 'example/other'}]}))
        self.change('platform/other/source.lua')
        self.assert_modules(self.paths)

    def test_the_lock_of_the_build_inputs_itself_selects_everything(self):
        self.kit()
        self.change('build-inputs/wippy.lock', 'modules: []')
        self.assert_modules(self.paths)

    def draft(self):
        return select_matrix(self.root, 'pull_request', {'pull_request': {
            'draft': True, 'base': {'sha': self.base}, 'head': {'sha': self.git('rev-parse', 'HEAD'), 'ref': 'f'}}})

    def test_a_draft_runs_the_changed_modules_only(self):
        self.change('core/base/source.lua')
        self.assertEqual({row['module'] for row in self.draft()['include']}, {'core/base'})
        self.assert_modules(self.paths[:3])

    def test_a_draft_leaves_the_full_matrix_of_a_shared_path_to_the_ready_run(self):
        self.change('.github/workflows/ci.yml', 'name: CI')
        self.assertEqual(self.draft(), {'include': []})
        self.assert_modules(self.paths)

    def test_a_draft_runs_a_module_whose_matrix_row_changed(self):
        self.matrix['include'][0]['commands'] = 'test core/base again'
        self.change('.github/module-matrix.json', json.dumps(self.matrix))
        self.assertEqual({row['module'] for row in self.draft()['include']}, {'core/base'})

    def test_marking_a_pull_request_ready_starts_a_run(self):
        workflow = yaml.safe_load((ROOT / '.github/workflows/ci.yml').read_text())
        self.assertEqual(set(workflow['on']['pull_request']['types']),
                         {'opened', 'synchronize', 'reopened', 'ready_for_review'})


class FullModuleSetTests(unittest.TestCase):
    def test_only_a_run_of_a_pull_request_that_is_ready_passes_the_full_module_set_job(self):
        workflow = yaml.safe_load((ROOT / '.github/workflows/ci.yml').read_text())
        job = workflow['jobs']['full-module-set']
        self.assertEqual(job['name'], 'Full module set')
        self.assertEqual(job['if'], "github.event_name != 'pull_request' || !github.event.pull_request.draft")


class PrecheckTests(unittest.TestCase):
    """Rows leave the matrix only on the word of our own app about this very commit."""
    def passed(self, *runs):
        return passed_rows({'check_runs': list(runs)}, HEAD, COMMITTED)

    def assert_nothing_passed(self, reason, *runs):
        rows, _, message = self.passed(*runs)
        self.assertEqual(rows, set())
        self.assertIn(reason, message)

    def test_success_of_our_app_names_the_rows_that_passed(self):
        rows, base, message = self.passed(precheck())
        self.assertEqual(rows, {('core/base', 'sqlite'), ('core/base', 'postgres')})
        self.assertEqual(base, 'b' * 40)
        self.assertIn('2 rows', message)

    def test_missing_check_keeps_the_matrix(self):
        self.assert_nothing_passed('no pre-check')

    def test_pending_check_keeps_the_matrix(self):
        self.assert_nothing_passed('in_progress', precheck(status='in_progress', conclusion=None, completed_at=None))

    def test_red_check_keeps_the_matrix(self):
        for conclusion in ('failure', 'cancelled', 'neutral', 'skipped', 'timed_out', 'action_required'):
            with self.subTest(conclusion=conclusion):
                self.assert_nothing_passed(conclusion, precheck(conclusion=conclusion))

    def test_check_from_anybody_else_keeps_the_matrix(self):
        self.assert_nothing_passed('no pre-check', precheck(app={'id': 15368, 'slug': 'github-actions'}))
        self.assert_nothing_passed('no pre-check', precheck(app={'id': 15368, 'slug': 'kickside-ci'}))
        self.assert_nothing_passed('no pre-check', precheck(app=None))

    def test_check_older_than_the_head_keeps_the_matrix(self):
        self.assert_nothing_passed('older', precheck(completed_at='2026-12-21T03:59:59Z'))

    def test_check_of_another_commit_keeps_the_matrix(self):
        self.assert_nothing_passed('another commit', precheck(head_sha='c' * 40))

    def test_the_newest_check_counts(self):
        self.assert_nothing_passed('failure', precheck(), precheck(id=8, conclusion='failure'))
        self.assertEqual(len(self.passed(precheck(id=8), precheck(conclusion='failure'))[0]), 2)

    def test_success_without_readable_rows_keeps_the_matrix(self):
        rows = '"rows": [["core/base", "sqlite"]]'
        for text in (None, '', 'Passed', '{}', '[]', '{"base": "b", "rows": "core/base"}', '{"base": "b", "rows": [["core/base"]]}',
                     '{"base": "b", "rows": [[1, 2]]}', '{%s}' % rows, '{"base": null, %s}' % rows):
            with self.subTest(text=text):
                self.assert_nothing_passed('rows', precheck(output={'text': text}))

    def test_rows_the_precheck_did_not_run_stay(self):
        matrix = {'include': [{'module': module, 'engine': 'sqlite', 'commands': 'test'}
                              for module in ('core/base', 'platform/middle')]}
        self.assertEqual(remaining_rows(matrix, {('core/base', 'sqlite')}), {'include': matrix['include'][1:]})
        self.assertEqual(remaining_rows(matrix, set()), matrix)


class PrecheckCommandTests(RepositoryFixture):
    """The command asks the API and falls back to every selected row."""
    def run_command(self, answer, event_name='pull_request', branch='feature', status=200, path='core/base/source.lua', main_changes=None):
        """The outputs for a pull request that changes `path`, merged into a main that changed `main_changes` since the pre-check."""
        main = self.git('rev-parse', '--abbrev-ref', 'HEAD')
        self.changes = getattr(self, 'changes', 0) + 1
        self.base = self.git('rev-parse', 'HEAD')
        self.checked = self.base
        self.git('checkout', '-qb', f'feature-{self.changes}')
        self.write(path, f'-- {self.changes}')
        head = self.commit()
        self.git('checkout', '-q', main)
        for changed in main_changes or ():
            self.write(changed, f'-- main {self.changes}')
            self.base = self.commit()
        self.git('merge', '-q', '--no-ff', '-m', 'merge', head)
        requests = []

        self_test = self

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                requests.append(self.path)
                body = answer(head, self_test.checked) if callable(answer) else answer
                self.send_response(status)
                self.end_headers()
                self.wfile.write(body if isinstance(body, bytes) else json.dumps(body).encode())

            def log_message(self, *arguments):
                pass

        server = HTTPServer(('127.0.0.1', 0), Handler)
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        event = Path(scratch.name) / 'event.json'
        event.write_text(json.dumps({'pull_request': {
            'base': {'sha': self.base}, 'head': {'sha': head, 'ref': branch}}}))
        output = Path(scratch.name) / 'output'
        result = subprocess.run([sys.executable, str(ROOT / 'scripts/ci_matrix.py'), '--repository', str(self.root)],
                                check=True, capture_output=True, text=True, timeout=30,
                                env={**os.environ, 'GITHUB_EVENT_NAME': event_name, 'GITHUB_EVENT_PATH': str(event),
                                     'GITHUB_OUTPUT': str(output), 'GITHUB_TOKEN': 'token', 'GITHUB_REPOSITORY': 'example/app',
                                     'GITHUB_API_URL': f'http://127.0.0.1:{server.server_port}'})
        values = dict(line.split('=', 1) for line in output.read_text().splitlines())
        rows = [(row['module'], row['engine']) for row in json.loads(values['matrix'])['include']]
        return rows, json.loads(values['modules']), result.stdout, requests

    @staticmethod
    def passing(*modules, base=None):
        return lambda head, checked: {'check_runs': [precheck(
            head_sha=head, completed_at='2999-01-01T00:00:00Z',
            output={'text': json.dumps({'base': base or checked, 'rows': [[module, engine] for module in modules for engine in ('sqlite', 'postgres')]})})]}

    def test_prechecked_rows_leave_and_dependents_stay(self):
        rows, modules, log, requests = self.run_command(self.passing('core/base'))
        self.assertEqual({module for module, _ in rows}, {'platform/middle', 'platform/leaf'})
        self.assertEqual(modules, sorted(self.paths[:3]), 'the jobs beside the matrix follow the whole selection')
        self.assertIn('core/base / sqlite', log)
        self.assertEqual(len(requests), 1)

    def test_matrix_is_empty_when_every_selected_row_passed(self):
        rows, modules, _, _ = self.run_command(self.passing(*self.paths[:3]))
        self.assertEqual(rows, [])
        self.assertEqual(modules, sorted(self.paths[:3]))

    def modules_left(self, main_changes=(), base=None):
        """Modules CI still runs for a change of core/base whose whole selection the pre-check passed on an earlier main."""
        rows, _, log, _ = self.run_command(self.passing(*self.paths[:3], base=base), main_changes=main_changes)
        return sorted({module for module, _ in rows}), log

    def test_main_that_did_not_move_keeps_the_passed_rows(self):
        self.assertEqual(self.modules_left()[0], [])

    def test_main_that_changed_an_unrelated_module_keeps_the_passed_rows(self):
        self.assertEqual(self.modules_left(['platform/other/source.lua'])[0], [])

    def test_a_module_main_changed_since_runs_again(self):
        modules, log = self.modules_left(['platform/leaf/source.lua'])
        self.assertEqual(modules, ['platform/leaf'])
        self.assertIn('main changed since the pre-check', log)

    def test_modules_that_depend_on_what_main_changed_run_again(self):
        self.assertEqual(self.modules_left(['platform/middle/source.lua'])[0], ['platform/leaf', 'platform/middle'])

    def test_a_shared_path_main_changed_runs_every_row_again(self):
        self.assertEqual(self.modules_left(['scripts/shared.py'])[0], sorted(self.paths[:3]))

    def test_every_commit_main_gained_counts(self):
        self.assertEqual(self.modules_left(['platform/leaf/source.lua', 'platform/other/source.lua'])[0], ['platform/leaf'])

    def test_an_unknown_or_unrelated_base_runs_every_row_again(self):
        self.git('checkout', '-q', '--orphan', 'elsewhere')
        elsewhere = self.commit()
        self.git('checkout', '-q', self.base)
        self.git('checkout', '-qb', 'trunk')
        for base in ('f' * 40, elsewhere, 'main', '--help'):
            with self.subTest(base=base):
                modules, log = self.modules_left(base=base)
                self.assertEqual(modules, sorted(self.paths[:3]))
                self.assertIn('every selected row runs', log)

    def test_unanswered_or_unreadable_api_keeps_the_matrix(self):
        for answer, status in (({'message': 'Server Error'}, 502), (b'<html>', 200), ({}, 200), ([], 200)):
            with self.subTest(answer=answer, status=status):
                rows, _, log, _ = self.run_command(answer, status=status)
                self.assertEqual(len(rows), 6)
                self.assertIn('every selected row runs', log)

    def test_the_full_matrix_always_runs(self):
        source = 'core/base/source.lua'
        for event_name, branch, path in (('push', 'main', source), ('workflow_dispatch', 'main', source),
                                         ('pull_request', 'release-please--branches--main', source),
                                         ('pull_request', 'feature', '.github/workflows/ci.yml')):
            with self.subTest(event=event_name, branch=branch, path=path):
                rows, _, _, requests = self.run_command(self.passing(*self.paths), event_name=event_name, branch=branch, path=path)
                self.assertEqual(len(rows), 8)
                self.assertEqual(requests, [])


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
        self.assertEqual(modules['if'], 'fromJSON(needs.select-modules.outputs.matrix).include[0] != null')
        self.assertIn('fromJSON(needs.select-modules.outputs.modules)', jobs['app-release-assets']['if'])
        selector = jobs['select-modules']
        checkout = next(step for step in selector['steps'] if 'uses' in step)
        self.assertEqual(checkout['with']['fetch-depth'], 0)
        commands = '\n'.join(step.get('run', '') for step in selector['steps'])
        self.assertIn('test_ci_matrix.py', commands)
        self.assertIn('scripts/ci_matrix.py', commands)
        self.assertEqual(selector['permissions'], {'contents': 'read', 'checks': 'read'})
        select = next(step for step in selector['steps'] if step.get('id') == 'select')
        self.assertEqual(select['env'], {'GITHUB_TOKEN': '${{ github.token }}'})

    def test_full_matrix_matches_the_module_catalog_and_engine_profiles(self):
        matrix = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        catalog = json.loads((ROOT / '.github/modules.json').read_text())['modules']
        expected = {(module, engine) for module, spec in catalog.items()
                    for engine in ['sqlite', *spec['profiles']]}
        expected |= {(module, engine + '-load') for module, spec in catalog.items() if spec.get('load_tests')
                     for engine in ['sqlite', *spec['profiles']]}
        # Scaffold templates run matrix verification without entering the published release catalog.
        expected |= {('app/templates/plugin', 'sqlite'), ('app/templates/plugin', 'postgres')}
        self.assertEqual({(row['module'], row['engine']) for row in matrix}, expected)
        self.assertEqual(len(matrix), len(expected))
        self.assertTrue(all(row['commands'].startswith('set -euo pipefail\n') for row in matrix))

    def test_nested_template_paths_match_their_own_matrix_owner(self):
        from ci_matrix import owner
        self.assertEqual(owner('app/templates/plugin/src/log.lua', ['app', 'app/templates/plugin']),
                         'app/templates/plugin')
        self.assertEqual(owner('app/src/app/_index.yaml', ['app', 'app/templates/plugin']), 'app')

    def test_the_release_publishes_each_module_with_the_type_of_its_manifest(self):
        for module, spec in json.loads((ROOT / '.github/modules.json').read_text())['modules'].items():
            with self.subTest(module=module):
                manifest = yaml.safe_load((ROOT / spec['path'] / 'wippy.yaml').read_text())
                self.assertEqual(spec['type'], manifest['type'])


class LoadRowTests(unittest.TestCase):
    """A load test measures against fixed time limits, so it runs in a row of its own on a runner with the cores it needs."""
    def setUp(self):
        rows = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        self.rows = {(row['module'], row['engine']): row for row in rows}
        catalog = json.loads((ROOT / '.github/modules.json').read_text())['modules']
        self.load = {module: spec for module, spec in catalog.items() if spec.get('load_tests')}

    def test_core_freshness_load_has_its_own_rows(self):
        self.assertEqual(self.load['core/core']['load_tests'], ['event.read.test:freshness_load_test'])

    def test_every_load_test_left_out_of_a_module_row_runs_in_the_load_row_of_that_engine(self):
        left_out = '--set vars.load_suite_type=load'
        for (module, engine), row in self.rows.items():
            with self.subTest(module=module, engine=engine):
                load_row = engine.endswith('-load')
                self.assertEqual(left_out in row['commands'], module in self.load and not load_row)
                self.assertEqual(row.get('runner'), 'large' if load_row else None)
                if load_row:
                    command = next(line for line in row['commands'].splitlines() if line.startswith('wippy test '))
                    self.assertTrue(command.startswith('wippy test ' + ' '.join(self.load[module]['load_tests']) + ' '))
                    self.assertIn('/No tests found/ { empty=1 }', row['commands'])

    def test_a_plain_test_run_includes_the_load_tests(self):
        for module, spec in self.load.items():
            harness = yaml.safe_load((ROOT / module / spec['harness'] / '.wippy.yaml').read_text())
            self.assertEqual(harness['vars']['load_suite_type'], 'test')
            for name in spec['load_tests']:
                self.assertEqual(harness['override'][name + ':meta.type'], '${load_suite_type}')

    def test_the_workflow_gives_load_rows_the_large_runner(self):
        runs_on = yaml.safe_load((ROOT / '.github/workflows/ci.yml').read_text())['jobs']['modules']['runs-on']
        self.assertTrue(runs_on.startswith("${{ matrix.runner == 'large' && 'kickside-k3s-large' || "), runs_on)


class BuildInputLockTest(unittest.TestCase):
    def test_the_application_frontend_locks_the_ui_kit_its_release_build_installs(self):
        modules = yaml.safe_load((ROOT / 'build-inputs/wippy.lock').read_text())['modules']
        installed = {module['name']: module['version'] for module in modules}['kickside/ui-kit']
        packages = json.loads((ROOT / 'app/frontend/applications/main/package-lock.json').read_text())['packages']
        self.assertEqual(packages['.wippy/npm/@kickside/ui-kit']['version'], installed)


def ui_test_files(directory):
    skip = {'node_modules', '.wippy', 'dist'}
    return sorted(
        path.relative_to(directory).as_posix()
        for path in directory.rglob('*')
        if path.is_file()
        and not (skip & set(path.parts))
        and path.name.endswith(('.test.ts', '.spec.ts', '.test.mjs'))
    )


def row_runs_ui_tests(module, commands, files):
    name = module.split('/')[-1]
    lines = commands.splitlines()
    if any(re.match(rf'^make -C {re.escape(module)} test-ui(?:\s|$)', line) for line in lines):
        makefile = ROOT / module / 'Makefile'
        return makefile.is_file() and bool(re.search(r'(?m)^test-ui:', makefile.read_text()))
    if any(re.match(rf'^make test MOD={re.escape(name)}(?:\s|$)', line) for line in lines):
        return True
    vitest_line = re.compile(
        rf'^\(\s*cd {re.escape(module)}/ui && npx --no-install vitest run(?:\s+--config\s+(\S+))?(?:\s|$)'
    )
    for line in lines:
        match = vitest_line.match(line)
        if not match:
            continue
        config_name = match.group(1)
        if not config_name:
            return True
        config = (ROOT / module / 'ui' / config_name).read_text()
        if all(test_file in config for test_file in files):
            return True
    return False


class InterfaceTestsGuard(unittest.TestCase):
    def test_every_module_with_ui_tests_runs_them_in_ci(self):
        rows = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        by_module = {}
        for row in rows:
            by_module.setdefault(row['module'], []).append(row['commands'])
        missing = []
        for group in ('core', 'platform'):
            for ui_dir in sorted((ROOT / group).glob('*/ui')):
                if not ui_dir.is_dir():
                    continue
                files = ui_test_files(ui_dir)
                if not files:
                    continue
                module = f'{group}/{ui_dir.parent.name}'
                if not any(row_runs_ui_tests(module, commands, files)
                           for commands in by_module.get(module, ())):
                    missing.append(module)
        self.assertEqual(missing, [], f'modules with UI tests not run in .github/module-matrix.json: {missing}')

    def test_other_package_test_suites_run_in_ci(self):
        rows = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        ui_kit_rows = [row['commands'] for row in rows if row['module'] == 'platform/ui-kit']
        self.assertTrue(any('cd platform/ui-kit\nmake test\n' in cmd for cmd in ui_kit_rows))
        ui_kit_makefile = (ROOT / 'platform/ui-kit/Makefile').read_text()
        self.assertIn('node --test test/*.test.mjs', ui_kit_makefile)
        self.assertIn('npx --no-install vitest run', ui_kit_makefile)
        workflow = (ROOT / '.github/workflows/ci.yml').read_text()
        self.assertIn('npm test --prefix app/frontend/applications/main', workflow)
        self.assertIn('node --test app/scripts/check-app-bundle.test.mjs', workflow)


if __name__ == '__main__':
    unittest.main()
