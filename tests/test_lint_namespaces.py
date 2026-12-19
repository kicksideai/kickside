# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""A module job lints every namespace its own tree declares, tests included, and no dependency."""
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'scripts/lint_namespaces.py'


def namespaces(module):
    output = subprocess.check_output([sys.executable, str(SCRIPT), str(module)], text=True)
    words = output.split()
    assert words[::2] == ['--ns'] * (len(words) // 2), output
    return words[1::2]


class LintNamespaceTests(unittest.TestCase):
    def test_declared_namespaces_of_source_and_harness_are_listed_once_and_sorted(self):
        with tempfile.TemporaryDirectory() as scratch:
            module = Path(scratch)
            for path, namespace in (('src/_index.yaml', 'kickside.example'), ('src/api/_index.yaml', 'kickside.example.api'),
                                    ('test/src/_index.yaml', 'app'), ('test/src/more/_index.yaml', 'app'),
                                    ('test/stubs/_index.yaml', 'kickside.channel')):
                (module / path).parent.mkdir(parents=True, exist_ok=True)
                (module / path).write_text(f'version: "1.0"\nnamespace: {namespace}\nentries: []\n')
            self.assertEqual(namespaces(module), ['app', 'kickside.channel', 'kickside.example', 'kickside.example.api'])

    def test_frontend_dependency_and_build_output_trees_are_not_namespaces_of_the_module(self):
        with tempfile.TemporaryDirectory() as scratch:
            module = Path(scratch)
            for path, namespace in (('src/_index.yaml', 'kickside.example'), ('ui/node_modules/x/_index.yaml', 'vendor.pkg'),
                                    ('test/.wippy/modules/x/_index.yaml', 'wippy.dependency'), ('ui/src/_index.yaml', 'ui.thing')):
                (module / path).parent.mkdir(parents=True, exist_ok=True)
                (module / path).write_text(f'namespace: {namespace}\nentries: []\n')
            self.assertEqual(namespaces(module), ['kickside.example'])

    def test_files_without_a_namespace_or_entries_are_ignored(self):
        with tempfile.TemporaryDirectory() as scratch:
            module = Path(scratch)
            (module / 'wippy.yaml').write_text('organization: kickside\nmodule: example\n')
            (module / 'src').mkdir()
            (module / 'src/_index.yaml').write_text('namespace: kickside.example\nentries: []\n')
            self.assertEqual(namespaces(module), ['kickside.example'])

    def test_harness_namespace_of_a_repository_module_is_linted(self):
        # core/jobs keeps its test suites in the namespace app; a type error there must reach the module job
        self.assertIn('app', namespaces(ROOT / 'core/jobs'))
        self.assertIn('kickside.core.jobs', namespaces(ROOT / 'core/jobs'))

    def test_every_module_lint_target_lints_the_namespaces_of_its_own_tree(self):
        jobs = json.loads((ROOT / '.github/module-matrix.json').read_text())['include']
        for module in sorted({row['module'] for row in jobs} - {'app', 'platform/ui-kit'}):
            with self.subTest(module=module):
                makefile = (ROOT / module / 'Makefile').read_text()
                self.assertRegex(makefile, r'(?m)^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) \$\$\(python3 \.\./\.\./\.\./scripts/lint_namespaces\.py \.\.\)$')
                self.assertNotRegex(makefile, r'(?m)^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) .*--ns ')


if __name__ == '__main__':
    unittest.main()
