#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Exercise first-run through the App's HTTP surface and Keeper's live inventory.

Run `fresh` or `provisioned` in an empty app deployment, with `--launch` set
to its Wippy command (including a loopback quickstart profile and the desired
database profile). Use a separate deployment and empty database for each case.
Run `stuck` against a running 0.2.91 deployment that completed browser setup
and removed first-run, with the Keeper planner fix already active there.
"""

import argparse
from contextlib import contextmanager
import json
import os
import shlex
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


FIRST_RUN = 'kickside/first-run'
APP = 'kickside/kickside'
LEGACY_ROOT = 'app.deps:kickside_first_run'
DEPENDENCIES = '/api/v1/keeper/hub/dependencies'


class Deployment:
    def __init__(self, args):
        self.args = args
        self.token = None

    def request(self, path, payload=None, *, expected=200, timeout=30):
        headers = {'Accept': 'application/json', 'Origin': self.args.base_url}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        data = None
        if payload is not None:
            headers['Content-Type'] = 'application/json'
            data = json.dumps(payload).encode()
        request = Request(self.args.base_url + path, data, headers)
        try:
            response = urlopen(request, timeout=timeout)
        except HTTPError as exc:
            response = exc
        with response:
            body = (json.load(response) if response.headers.get_content_type() == 'application/json'
                    else response.read().decode())
            assert response.code == expected, f'{path}: expected {expected}, got {response.code}: {body}'
            return body

    def ready(self, process):
        deadline = time.monotonic() + 180
        last = None
        while time.monotonic() < deadline and (process is None or process.poll() is None):
            try:
                status = self.request('/api/public/readiness', timeout=2)
                if isinstance(status, dict) and status.get('ready') is True:
                    return
            except (AssertionError, OSError, URLError) as exc:
                last = exc
            time.sleep(1)
        raise AssertionError(f'App did not become ready: {last}')

    @contextmanager
    def boot(self, provisioned=False):
        command = shlex.split(self.args.launch)
        if provisioned:
            command += ['--set', f'vars.quickstart_admin_email={self.args.email}',
                        '--set', f'vars.quickstart_admin_password={self.args.password}']
        with subprocess.Popen(command) as process:
            try:
                self.ready(process)
                yield
            finally:
                process.terminate()
                try:
                    process.wait(timeout=20)
                except subprocess.TimeoutExpired:
                    process.kill()

    def login(self, create=False):
        payload = {'email': self.args.email, 'password': self.args.password}
        route = '/api/public/user/token'
        self.token = None
        if create:
            payload['full_name'] = 'First Run Harness'
            route = '/api/public/user/setup/account'
        response = self.request(route, payload)
        assert response['security']['is_admin']
        self.token = response['token']

    def inventory(self):
        return self.request(DEPENDENCIES + '?entries=0&migrations=0')

    def setup_root(self):
        inventory = self.inventory()
        roots = [row for row in inventory['dependencies'] if row['component'] == FIRST_RUN]
        assert len(roots) == 1, roots
        assert roots[0]['id'] != LEGACY_ROOT, roots[0]
        module = next(row for row in inventory['modules'] if row['name'] == FIRST_RUN)
        assert module['is_root'] and not module.get('used_by'), module
        return roots[0]['id'], module['version']

    def assert_first_run_absent(self):
        inventory = self.inventory()
        assert not any(row['component'] == FIRST_RUN or row['id'] == LEGACY_ROOT
                       for row in inventory['dependencies'])
        assert not any(row['name'] == FIRST_RUN for row in inventory['modules'])

    def fresh(self):
        with self.boot():
            bootstrap = self.request('/api/public/user/bootstrap')
            assert bootstrap['state'] == 'pending' and bootstrap['local_setup'], bootstrap
            assert 'id="setup-app"' in self.request('/setup')
            self.login(create=True)
            root = self.setup_root()
            assert self.request('/api/v1/first-run/setup')['open']

        with self.boot():
            self.login()
            assert self.setup_root() == root
            assert self.request('/api/v1/first-run/setup')['open']
            finish = self.request('/api/v1/first-run/finish', {})
            assert finish['outcome'] == 'completed', finish
            assert not self.request('/api/v1/first-run/setup')['open']
            removed = self.request(DEPENDENCIES + '/uninstall', {'component': FIRST_RUN}, timeout=180)
            assert removed['success'], removed
            self.assert_first_run_absent()

        with self.boot():
            self.login()
            self.assert_first_run_absent()

    def provisioned(self):
        with self.boot(provisioned=True):
            assert self.request('/api/public/user/bootstrap')['state'] == 'sealed'
            self.login()
            self.assert_first_run_absent()

    def stuck(self):
        self.ready(None)
        assert self.request('/api/public/user/bootstrap')['state'] == 'sealed'
        self.login()
        self.assert_first_run_absent()
        before = next(row for row in self.inventory()['modules'] if row['name'] == APP)
        assert before['version'] == '0.2.91', before
        # This is the regular Hub Update all request and the exact payload it applies.
        plan = self.request(DEPENDENCIES + '/plan', {
            'dependencies': [{'component': APP, 'version': '=' + self.args.target}],
            'run_migrations': True, 'migration_policy': 'up',
        }, timeout=90)
        assert plan['applicable'], plan
        installed = self.request(DEPENDENCIES + '/install', plan['install_payload'], timeout=180)
        assert installed['success'], installed
        after = next(row for row in self.inventory()['modules'] if row['name'] == APP)
        assert after['version'] == self.args.target, after
        self.assert_first_run_absent()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('case', choices=['fresh', 'provisioned', 'stuck'])
    parser.add_argument('--base-url', required=True)
    parser.add_argument('--launch', help='Command to start the candidate app from this directory')
    parser.add_argument('--target', help='Published successor version to apply for the stuck case')
    parser.add_argument('--email', default='first-run-harness@example.test')
    parser.add_argument('--password', default=os.getenv('FIRST_RUN_TEST_PASSWORD', 'first-run-harness-password'))
    args = parser.parse_args()
    if args.case == 'stuck' and not args.target:
        parser.error('stuck requires --target')
    if args.case != 'stuck' and not args.launch:
        parser.error(f'{args.case} requires --launch')
    getattr(Deployment(args), args.case)()
    print(f'{args.case}: PASS', flush=True)


if __name__ == '__main__':
    main()
