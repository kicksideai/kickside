#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Which self-hosted runner set a CI job gets."""
import re
import unittest
from pathlib import Path

WORKFLOW = Path(__file__).resolve().parents[1] / '.github/workflows/ci.yml'
OURS = 'kicksideai/kickside'


def evaluate(expression, context):
    """The GitHub expression operators that runs-on uses; `and` and `or` return operands as `&&` and `||` do."""
    python = expression.replace('&&', ' and ').replace('||', ' or ')
    python = re.sub(r'\b(?:github|matrix)\.[\w.*-]+', lambda name: f'context({name.group()!r})', python)
    return eval(python, {
        'context': context.get,
        'startsWith': lambda value, prefix: (value or '').startswith(prefix),
        'contains': lambda values, item: item in (values or []),
    })


def pull_request(labels=(), head=OURS, ref='7/merge'):
    return {
        'github.repository': OURS,
        'github.ref_name': ref,
        'github.event.pull_request.labels.*.name': list(labels),
        'github.event.pull_request.head.repo.full_name': head,
    }


class ReleaseRunners(unittest.TestCase):
    def setUp(self):
        self.choices = re.findall(r"^\s*runs-on: \$\{\{ (.*'kickside-k3s'.*) \}\}$", WORKFLOW.read_text(), re.M)
        self.assertTrue(self.choices)

    def chosen(self, context):
        return {evaluate(choice, context) for choice in self.choices}

    def test_the_release_branch_takes_the_release_set(self):
        push = {'github.repository': OURS, 'github.ref_name': 'release-please--branches--main'}
        self.assertEqual(self.chosen(push), {'kickside-k3s-release'})

    def test_a_pull_request_of_ours_labelled_release_takes_the_release_set(self):
        self.assertEqual(self.chosen(pull_request(['module:app', 'release'])), {'kickside-k3s-release'})

    def test_other_pull_requests_and_pushes_take_the_common_set(self):
        for context in (pull_request(), pull_request(['autorelease: pending']),
                        {'github.repository': OURS, 'github.ref_name': 'main'}):
            self.assertEqual(self.chosen(context), {'kickside-k3s'})

    def test_a_pull_request_from_outside_takes_the_common_set_whatever_its_label(self):
        self.assertEqual(self.chosen(pull_request(['release'], head='someone/kickside')), {'kickside-k3s'})

    def test_load_rows_keep_their_own_set(self):
        context = pull_request(['release']) | {'matrix.runner': 'large'}
        self.assertIn('kickside-k3s-large', self.chosen(context))


if __name__ == '__main__':
    unittest.main()
