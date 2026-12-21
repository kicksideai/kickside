# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""The install scripts create the encryption key before the first start and are safe to run again.

Each script runs against a stub `wippy` and a stub Wippy installer, under every shell that is
installed here: sh and bash for install.sh, pwsh and Windows PowerShell for install.ps1.
INSTALL_TEST_REQUIRE lists runners (comma separated) that must be installed; a missing one fails.
"""
import os
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WINDOWS = os.name == 'nt'
KEY_LINE = re.compile(r'^ENCRYPTION_KEY=[0-9a-f]{64}$')
PRESET_HEX = os.urandom(32).hex()
PRESET_LINE = 'ENCRYPTION_KEY=' + PRESET_HEX
ARGS = ['--set', 'vars.local_port=9090']
DEFAULT_ARGS = ['run', 'kickside/kickside', '-c', '--profile', 'quickstart']

STUB_PY = 'import os, sys\nout = os.environ["STUB_OUT"]\nopen(os.path.join(out, "cwd"), "w").write(os.getcwd())\n' \
          'open(os.path.join(out, "args"), "w").write("\\n".join(sys.argv[1:]))\n'
STUB_SH = '#!/bin/sh\npwd -P > "$STUB_OUT/cwd"\nprintf "%s\\n" "$@" > "$STUB_OUT/args"\n'


def write_stub(directory):
    """A `wippy` that records its working directory and arguments."""
    directory.mkdir(parents=True, exist_ok=True)
    if WINDOWS:
        (directory / 'stub.py').write_text(STUB_PY)
        (directory / 'wippy.cmd').write_text('@"%s" "%%~dp0stub.py" %%*\r\n' % sys.executable)
    else:
        stub = directory / 'wippy'
        stub.write_text(STUB_SH)
        stub.chmod(0o755)


class Runner:
    def __init__(self, ident, executable, script):
        self.ident, self.executable, self.script = ident, executable, script

    def command(self, args):
        raise NotImplementedError

    def installer(self, payload, kind):
        """Text of a stub Wippy installer: 'ok' copies the payload into WIPPY_HOME/bin, 'fail' stops with exit 3."""
        raise NotImplementedError


class ShellRunner(Runner):
    def command(self, args):
        return [self.executable, str(ROOT / 'install.sh')] + args

    def installer(self, payload, kind):
        if kind == 'fail':
            return '#!/bin/sh\necho "installer says no" >&2\nexit 3\n'
        return '#!/bin/sh\nmkdir -p "$WIPPY_HOME/bin"\ncp -p "$STUB_PAYLOAD"/* "$WIPPY_HOME/bin/"\n'


class PowerShellRunner(Runner):
    def command(self, args):
        return [self.executable, '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
                '-File', str(ROOT / 'install.ps1')] + args

    def installer(self, payload, kind):
        if kind == 'fail':
            return 'throw "installer says no"\n'
        return ('$bin = Join-Path $env:WIPPY_HOME "bin"\n'
                'New-Item -ItemType Directory -Path $bin -Force | Out-Null\n'
                'Copy-Item -Path (Join-Path $env:STUB_PAYLOAD "*") -Destination $bin -Force\n')


def find_runners():
    found = {}
    if not WINDOWS:
        for name in ('sh', 'bash'):
            if shutil.which(name):
                found[name] = ShellRunner(name, shutil.which(name), 'install.sh')
    for name in ('pwsh', 'powershell'):
        if shutil.which(name):
            found[name] = PowerShellRunner(name, shutil.which(name), 'install.ps1')
    return found


RUNNERS = find_runners()
REQUIRED = [name for name in os.environ.get('INSTALL_TEST_REQUIRE', '').split(',') if name]
ALL_RUNNERS = ['sh', 'bash', 'pwsh', 'powershell']


def scratch_dir(case):
    path = Path(tempfile.mkdtemp())
    case.addCleanup(shutil.rmtree, path, True)
    return path


def key_lines(path):
    return [line for line in path.read_text().splitlines() if line.startswith('ENCRYPTION_KEY=')]


class InstallCases:
    runner = None

    def setUp(self):
        self.base = scratch_dir(self)
        self.work, self.out, self.binary, self.payload = (self.base / n for n in ('work', 'out', 'bin', 'payload'))
        for path in (self.work, self.out):
            path.mkdir()
        write_stub(self.binary)
        write_stub(self.payload)

    def env(self, with_stub=True, extra=None):
        env = dict(os.environ, STUB_OUT=str(self.out), STUB_PAYLOAD=str(self.payload), HOME=str(self.base),
                   USERPROFILE=str(self.base), WIPPY_HOME=str(self.base / 'wippy-home'))
        dirs = [d for d in env['PATH'].split(os.pathsep) if d and not shutil.which('wippy', path=d)]
        env['PATH'] = os.pathsep.join(([str(self.binary)] if with_stub else []) + dirs)
        env.update(extra or {})
        return env

    def run_script(self, cwd=None, args=(), with_stub=True, extra=None):
        return subprocess.run(self.runner.command(list(args)), cwd=cwd or self.work,
                              env=self.env(with_stub, extra), capture_output=True, text=True, timeout=120)

    def installer_url(self, kind):
        path = self.base / ('installer' + ('.ps1' if self.runner.script.endswith('.ps1') else '.sh'))
        path.write_text(self.runner.installer(self.payload, kind))
        return path.as_uri()

    def env_file(self, folder=None):
        return (folder or self.work / 'kickside') / '.wippy' / '.env'

    def stub_args(self):
        return (self.out / 'args').read_text().split()

    def assertSameFolder(self, recorded, expected):
        self.assertTrue(os.path.samefile(recorded.strip(), expected), (recorded, expected))

    def test_runner_is_installed_when_required(self):
        if self.runner is None:
            self.fail('runner is not installed')

    def test_new_folder_gets_key_and_start_with_default_arguments(self):
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        lines = self.env_file().read_text().splitlines()
        self.assertEqual(len(lines), 1)
        self.assertRegex(lines[0], KEY_LINE)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)
        self.assertSameFolder((self.out / 'cwd').read_text(), self.work / 'kickside')
        self.assertIn('kickside', result.stdout)
        self.assertNotIn(lines[0].split('=')[1], result.stdout + result.stderr)

    def test_extra_arguments_are_passed_to_wippy(self):
        result = self.run_script(args=ARGS)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS + ARGS)

    @unittest.skipIf(WINDOWS, 'POSIX modes')
    def test_file_and_folder_are_owner_only(self):
        self.run_script()
        env_file = self.env_file()
        self.assertEqual(stat.S_IMODE(env_file.stat().st_mode), 0o600)
        self.assertEqual(stat.S_IMODE(env_file.parent.stat().st_mode), 0o700)

    @unittest.skipUnless(WINDOWS, 'Windows ACLs')
    def test_file_and_folder_grant_the_current_user_only(self):
        self.run_script()
        script = self.base / 'acl.ps1'
        script.write_text('$me = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value\n'
                          'foreach ($p in $args) {\n'
                          '  $a = Get-Acl -LiteralPath $p\n'
                          '  if (-not $a.AreAccessRulesProtected) { "unprotected $p" }\n'
                          '  foreach ($r in $a.Access) {\n'
                          '    $sid = $r.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value\n'
                          '    if ($sid -ne $me) { "other $($r.IdentityReference) on $p" }\n'
                          '  }\n}\n"checked"\n')
        env_file = self.env_file()
        env = {k: v for k, v in os.environ.items() if k.upper() != 'PSMODULEPATH'}
        result = subprocess.run([self.runner.executable, '-NoProfile', '-File', str(script), str(env_file),
                                 str(env_file.parent)], env=env, capture_output=True, text=True)
        self.assertEqual(result.stdout.split(), ['checked'], result.stdout + result.stderr)

    def test_second_run_changes_nothing(self):
        self.run_script()
        env_file = self.env_file()
        before, mtime = env_file.read_bytes(), env_file.stat().st_mtime_ns
        again = self.run_script(cwd=self.work / 'kickside')
        self.assertEqual(again.returncode, 0, again.stderr)
        self.assertEqual(env_file.read_bytes(), before)
        self.assertEqual(env_file.stat().st_mtime_ns, mtime)
        self.assertFalse((self.work / 'kickside' / 'kickside').exists())
        self.assertIn('current folder', again.stdout)

    def test_rerun_from_parent_folder_reuses_the_folder(self):
        self.run_script()
        before = self.env_file().read_bytes()
        again = self.run_script()
        self.assertEqual(again.returncode, 0, again.stderr)
        self.assertEqual(self.env_file().read_bytes(), before)

    def test_existing_installation_folder_is_used_and_lines_are_kept(self):
        (self.work / '.wippy').mkdir()
        (self.work / '.wippy' / '.env').write_bytes(b'GOV_MANAGED_NAMESPACES=app.deps\nPUBLIC_API_URL=http://localhost:8085')
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((self.work / 'kickside').exists())
        lines = self.env_file(self.work).read_text().splitlines()
        self.assertEqual(lines[:2], ['GOV_MANAGED_NAMESPACES=app.deps', 'PUBLIC_API_URL=http://localhost:8085'])
        self.assertEqual(len(lines), 3)
        self.assertRegex(lines[2], KEY_LINE)
        self.assertSameFolder((self.out / 'cwd').read_text(), self.work)

    def test_existing_key_is_never_changed_or_printed(self):
        (self.work / '.wippy').mkdir()
        content = 'A=1\n' + PRESET_LINE + '\nB=2\n'
        (self.work / '.wippy' / '.env').write_bytes(content.encode())
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.env_file(self.work).read_bytes(), content.encode())
        self.assertNotIn(PRESET_HEX, result.stdout + result.stderr)

    def test_empty_key_line_is_replaced_and_other_lines_are_kept(self):
        (self.work / '.wippy').mkdir()
        (self.work / '.wippy' / '.env').write_bytes(b'A=1\nENCRYPTION_KEY=\nB=2\n')
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        lines = self.env_file(self.work).read_text().splitlines()
        self.assertEqual(lines[0], 'A=1')
        self.assertRegex(lines[1], KEY_LINE)
        self.assertEqual(lines[2], 'B=2')
        self.assertEqual(len(lines), 3)

    def test_existing_installation_without_env_file_gets_one(self):
        (self.work / '.wippy').mkdir()
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(key_lines(self.env_file(self.work))), 1)

    def test_key_is_random_per_installation(self):
        self.run_script()
        first = key_lines(self.env_file())
        other = self.base / 'other'
        other.mkdir()
        self.run_script(cwd=other)
        self.assertNotEqual(first, key_lines(self.env_file(other / 'kickside')))

    def test_wippy_home_is_not_an_installation(self):
        home = self.base / '.wippy'
        home.mkdir()
        result = self.run_script(cwd=self.base, extra={'WIPPY_HOME': str(home)})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((home / '.env').exists())
        self.assertEqual(len(key_lines(self.env_file(self.base / 'kickside'))), 1)

    def test_wippy_is_installed_only_when_missing(self):
        result = self.run_script(with_stub=False, extra={'WIPPY_INSTALL_URL': self.installer_url('ok')})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)
        self.assertEqual(len(key_lines(self.env_file())), 1)

    def test_installer_is_not_run_when_wippy_exists(self):
        result = self.run_script(extra={'WIPPY_INSTALL_URL': self.installer_url('fail')})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)

    def test_installer_failure_stops_before_any_file_is_made(self):
        result = self.run_script(with_stub=False, extra={'WIPPY_INSTALL_URL': self.installer_url('fail')})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('installer says no', result.stderr)
        self.assertEqual(list(self.work.iterdir()), [])
        self.assertFalse((self.out / 'args').exists())

    def test_unreachable_installer_stops_with_message(self):
        missing = (self.base / 'missing' / 'install').as_uri()
        result = self.run_script(with_stub=False, extra={'WIPPY_INSTALL_URL': missing})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('could not download', result.stderr)
        self.assertEqual(list(self.work.iterdir()), [])


class ShellCases(InstallCases):
    def test_piped_into_bash_with_arguments(self):
        if not shutil.which('bash'):
            self.skipTest('bash is not installed')
        script = (ROOT / 'install.sh').read_bytes()
        result = subprocess.run(['bash', '-s', '--'] + ARGS, input=script, cwd=self.work, env=self.env(),
                                capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS + ARGS)
        self.assertEqual(len(key_lines(self.env_file())), 1)

    def test_urandom_is_the_source_when_openssl_is_missing(self):
        tools = self.base / 'tools'
        tools.mkdir()
        for name in ('sh', 'od', 'tr', 'tail', 'grep', 'sed', 'mkdir', 'cat', 'dirname', 'rm'):
            (tools / name).symlink_to(shutil.which(name))
        write_stub(tools)
        result = subprocess.run([str(tools / 'sh'), str(ROOT / 'install.sh')], cwd=self.work,
                                env=self.env(with_stub=False, extra={'PATH': str(tools)}),
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertRegex(self.env_file().read_text().strip(), KEY_LINE)


class PowerShellCases(InstallCases):
    def powershell(self, command):
        return subprocess.run([self.runner.executable, '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
                               '-Command', command], cwd=self.work, env=self.env(), capture_output=True, text=True,
                              timeout=120)

    def test_documented_one_liner_runs_through_iex(self):
        result = self.powershell("Get-Content -Raw '%s' | iex" % (ROOT / 'install.ps1'))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)
        self.assertEqual(len(key_lines(self.env_file())), 1)

    def test_documented_scriptblock_form_passes_arguments(self):
        command = "& ([scriptblock]::Create((Get-Content -Raw '%s'))) --set vars.local_port=9090" % (ROOT / 'install.ps1')
        result = self.powershell(command)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS + ARGS)


def make_case(runner_name):
    base = ShellCases if runner_name in ('sh', 'bash') else PowerShellCases
    runner = RUNNERS.get(runner_name)
    attrs = {'runner': runner}
    if runner is None and runner_name not in REQUIRED:
        return type('Install_' + runner_name, (base, unittest.TestCase), dict(attrs, setUp=lambda self: self.skipTest(
            runner_name + ' is not installed')))
    return type('Install_' + runner_name, (base, unittest.TestCase), attrs)


for _name in ALL_RUNNERS:
    if WINDOWS and _name in ('sh', 'bash'):
        continue
    globals()['Install_' + _name] = make_case(_name)

if __name__ == '__main__':
    unittest.main()
