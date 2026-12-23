#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Which self-hosted runner set a CI job gets."""
import re
import unittest
from pathlib import Path
import yaml

WORKFLOW = Path(__file__).resolve().parents[1] / '.github/workflows/ci.yml'
OURS = 'kicksideai/kickside'


def evaluate(expression, context):
    """The GitHub expression operators that runs-on and if use; `and` and `or` return operands as `&&` and `||` do."""
    python = expression.replace('&&', ' and ').replace('||', ' or ')
    python = re.sub(r'!(?!=)', ' not ', python)
    python = re.sub(r'\b(?:github|matrix)\.[\w.*-]+', lambda name: f'context({name.group()!r})', python)
    return eval(python, {
        'context': context.get,
        'startsWith': lambda value, prefix: (value or '').startswith(prefix),
        'contains': lambda values, item: item in (values or []),
    })


def pull_request(labels=(), head=OURS, ref='7/merge', event='pull_request'):
    return {
        'github.event_name': event,
        'github.repository': OURS,
        'github.ref_name': ref,
        'github.event.pull_request.labels.*.name': list(labels),
        'github.event.pull_request.head.repo.full_name': head,
    }


class ReleaseRunners(unittest.TestCase):
    def setUp(self):
        self.workflow = yaml.safe_load(WORKFLOW.read_text())
        self.choices = re.findall(r"^\s*runs-on: \$\{\{ (.*'kickside-k3s'.*) \}\}$", WORKFLOW.read_text(), re.M)
        self.assertTrue(self.choices)

    def chosen(self, context):
        return {evaluate(choice, context) for choice in self.choices}

    def test_the_release_branch_takes_the_release_set(self):
        push = {'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'release-please--branches--main'}
        self.assertEqual(self.chosen(push), {'kickside-k3s-release'})

    def test_a_pull_request_of_ours_labelled_release_takes_the_release_set(self):
        self.assertEqual(self.chosen(pull_request(['module:app', 'release'])), {'kickside-k3s-release'})

    def test_other_pull_requests_and_pushes_take_the_common_set(self):
        for context in (pull_request(), pull_request(['autorelease: pending']),
                        {'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'main'}):
            self.assertEqual(self.chosen(context), {'kickside-k3s'})

    def test_a_pull_request_from_outside_takes_the_common_set_whatever_its_label(self):
        self.assertEqual(self.chosen(pull_request(['release'], head='someone/kickside')), {'kickside-k3s'})

    def test_load_rows_keep_their_own_set(self):
        context = pull_request(['release']) | {'matrix.runner': 'large'}
        self.assertIn('kickside-k3s-large', self.chosen(context))

    def test_external_fork_pull_requests_never_run_on_self_hosted_k3s_runners(self):
        fork_pr = pull_request(['release'], head='someone/kickside')
        same_pr = pull_request(['release'], head=OURS)
        push = {'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'main'}
        for name, job in self.workflow['jobs'].items():
            runs_on = str(job.get('runs-on', ''))
            if 'kickside-k3s' not in runs_on:
                continue
            guard = job.get('if', '')
            self.assertIn("github.event.pull_request.head.repo.full_name == github.repository", guard, name)
            clause = "!startsWith(github.event_name, 'pull_request') || github.event.pull_request.head.repo.full_name == github.repository"
            self.assertIn(clause, guard, name)
            self.assertFalse(evaluate(clause, fork_pr), name)
            self.assertTrue(evaluate(clause, same_pr), name)
            self.assertTrue(evaluate(clause, push), name)
            fork_job = self.workflow['jobs'].get(f'{name}-fork')
            self.assertIsNotNone(fork_job, f'missing hosted fork job for {name}')
            self.assertEqual(fork_job['runs-on'], 'ubuntu-24.04', f'{name}-fork')
            self.assertNotIn('container', fork_job, f'{name}-fork')
            fork_clause = "startsWith(github.event_name, 'pull_request') && github.event.pull_request.head.repo.full_name != github.repository"
            self.assertIn(fork_clause, fork_job.get('if', ''), f'{name}-fork')
            self.assertTrue(evaluate(fork_clause, fork_pr), f'{name}-fork')
            self.assertFalse(evaluate(fork_clause, same_pr), f'{name}-fork')
            self.assertFalse(evaluate(fork_clause, push), f'{name}-fork')
            postgres = (fork_job.get('services') or {}).get('postgres')
            if postgres:
                self.assertIn('5433:5433', postgres.get('ports', []), f'{name}-fork postgres must publish port 5433')


if __name__ == '__main__':
    unittest.main()
