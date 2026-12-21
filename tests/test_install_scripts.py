# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""The install scripts create the encryption key before the first start and are safe to run again.
A folder that a sync service manages is refused for a new installation, never for one that is there.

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

STUB_PY = 'import os, sys\n' \
          'if sys.argv[1:] == ["version"]:\n' \
          '    ver = os.environ.get("STUB_VERSION", "0.3.77a")\n' \
          '    if ver: print("v" + ver + " 2026-12-19")\n' \
          '    sys.exit(int(os.environ.get("STUB_VERSION_EXIT", "0")))\n' \
          'out = os.environ["STUB_OUT"]\nopen(os.path.join(out, "cwd"), "w").write(os.getcwd())\n' \
          'open(os.path.join(out, "args"), "w").write("\\n".join(sys.argv[1:]))\n' \
          'open(os.path.join(out, "bin"), "w").write(os.path.abspath(__file__))\n' \
          'sys.exit(int(os.environ.get("STUB_EXIT", "0")))\n'
STUB_SH = '#!/bin/sh\n' \
          'if [ "$1" = "version" ]; then\n' \
          '  ver="${STUB_VERSION-0.3.77a}"\n' \
          '  [ -z "$ver" ] || printf "v%s 2026-12-19\\n" "$ver"\n' \
          '  exit "${STUB_VERSION_EXIT:-0}"\n' \
          'fi\n' \
          'pwd -P > "$STUB_OUT/cwd"\n' \
          'printf "%s\\n" "$@" > "$STUB_OUT/args"\n' \
          'printf "%s\\n" "$0" > "$STUB_OUT/bin"\n' \
          'exit "${STUB_EXIT:-0}"\n'


KICKSIDE_LOCK = 'directories:\n  modules: .wippy\nmodules:\n  - name: kickside/kickside\n    version: 0.2.102\n    root: true\n'
OTHER_LOCK = 'directories:\n  modules: .wippy\nmodules:\n  - name: other/app\n    version: 1.0.0\n    root: true\n'


def write_kickside_marker(folder, lock=KICKSIDE_LOCK):
    (folder / '.wippy').mkdir(exist_ok=True)
    (folder / 'wippy.lock').write_text(lock)


def write_stub(directory, version=None):
    """A `wippy` that records its working directory, arguments and path."""
    directory.mkdir(parents=True, exist_ok=True)
    if WINDOWS:
        if version is None:
            (directory / 'stub.py').write_text(STUB_PY)
        else:
            (directory / 'stub.py').write_text(STUB_PY.replace('os.environ.get("STUB_VERSION", "0.3.77a")', repr(version)))
        (directory / 'wippy.cmd').write_text('@"%s" "%%~dp0stub.py" %%*\r\n' % sys.executable)
    else:
        stub = directory / 'wippy'
        text = STUB_SH if version is None else STUB_SH.replace('ver="${STUB_VERSION-0.3.77a}"', 'ver=%r' % version)
        stub.write_text(text)
        stub.chmod(0o755)


PAGE = 'https://github.com/kicksideai/kickside/raw/main/'


class Runner:
    def __init__(self, ident, executable, script):
        self.ident, self.executable, self.script = ident, executable, script

    def command(self, args):
        raise NotImplementedError

    def installer(self, payload, kind):
        """Text of a stub Wippy installer: 'ok' copies the payload into WIPPY_HOME/bin, 'fail' stops with exit 3."""
        raise NotImplementedError


class ShellRunner(Runner):
    download = 'curl -fsSL ' + PAGE + 'install.sh'
    new_install = 'cd ~ && ' + download + ' | bash'
    new_install_with_args = new_install + ' -s -- --set vars.local_port=9090'
    copy = 'cp -R'

    def inline(self, command):
        return [self.executable, '-c', command]

    def command(self, args):
        return [self.executable, str(ROOT / 'install.sh')] + args

    def installer(self, payload, kind):
        if kind == 'fail':
            return '#!/bin/sh\necho "installer says no" >&2\nexit 3\n'
        return '#!/bin/sh\nmkdir -p "$WIPPY_HOME/bin"\ncp -p "$STUB_PAYLOAD"/* "$WIPPY_HOME/bin/"\n'


class PowerShellRunner(Runner):
    download = 'irm ' + PAGE + 'install.ps1'
    new_install = 'cd $env:USERPROFILE; ' + download + ' | iex'
    new_install_with_args = 'cd $env:USERPROFILE; & ([scriptblock]::Create((' + download + '))) --set vars.local_port=9090'
    copy = 'Copy-Item'

    def inline(self, command):
        return [self.executable, '-NoProfile', '-NonInteractive', '-Command', command]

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
    if WINDOWS:
        path = path.resolve()  # the long form of a short name such as RUNNER~1, as a person's folder has it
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
        for name in ('OneDrive', 'OneDriveConsumer', 'OneDriveCommercial'):
            env.pop(name, None)
        env.update(extra or {})
        return env

    def run_script(self, cwd=None, args=(), with_stub=True, extra=None):
        return subprocess.run(self.runner.command(list(args)), cwd=cwd or self.work,
                              env=self.env(with_stub, extra), capture_output=True, text=True, timeout=120)

    def installer_url(self, kind):
        path = self.base / ('installer' + ('.ps1' if self.runner.script.endswith('.ps1') else '.sh'))
        path.write_text(self.runner.installer(self.payload, kind))
        return path.as_uri()

    def pasted_line(self, output, start):
        """The command a message tells the reader to paste."""
        lines = [line.strip() for line in output.splitlines() if line.strip().startswith(start)]
        self.assertEqual(len(lines), 1, output)
        return lines[0]

    def assertStopped(self, result, service):
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(result.stdout.splitlines()[0],
                         "This folder is synced by %s. KickSide's data cannot live there." % service, result.stdout)
        self.assertEqual(self.pasted_line(result.stdout, 'cd '), self.runner.new_install)
        self.assertFalse((self.out / 'args').exists())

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
        write_kickside_marker(self.work / 'kickside')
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
        write_kickside_marker(self.work)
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
        write_kickside_marker(self.work)
        content = 'A=1\n' + PRESET_LINE + '\nB=2\n'
        (self.work / '.wippy' / '.env').write_bytes(content.encode())
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.env_file(self.work).read_bytes(), content.encode())
        self.assertNotIn(PRESET_HEX, result.stdout + result.stderr)

    def test_empty_key_line_is_replaced_and_other_lines_are_kept(self):
        write_kickside_marker(self.work)
        (self.work / '.wippy' / '.env').write_bytes(b'A=1\nENCRYPTION_KEY=\nB=2\n')
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        lines = self.env_file(self.work).read_text().splitlines()
        self.assertEqual(lines[0], 'A=1')
        self.assertRegex(lines[1], KEY_LINE)
        self.assertEqual(lines[2], 'B=2')
        self.assertEqual(len(lines), 3)

    def test_existing_installation_without_env_file_gets_one(self):
        write_kickside_marker(self.work)
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(key_lines(self.env_file(self.work))), 1)

    def test_other_wippy_project_is_not_a_kickside_installation(self):
        write_kickside_marker(self.work, lock=OTHER_LOCK)
        (self.work / '.wippy' / 'app.db').write_bytes(b'other')
        (self.work / '.wippy' / '.env').write_bytes(b'OTHER=1\n')
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertTrue((self.work / 'kickside').is_dir())
        self.assertEqual((self.work / '.wippy' / '.env').read_bytes(), b'OTHER=1\n')
        self.assertSameFolder((self.out / 'cwd').read_text(), self.work / 'kickside')

    def test_kickside_lock_without_sqlite_db_is_recognized(self):
        lock = 'modules:\n  - name: "kickside/kickside"\n    version: 0.2.109\n'
        write_kickside_marker(self.work, lock=lock)
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((self.work / 'kickside').exists())
        self.assertSameFolder((self.out / 'cwd').read_text(), self.work)

    def test_file_named_kickside_says_a_file_is_in_the_way(self):
        (self.work / 'kickside').write_text('not a folder')
        result = self.run_script()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('file named kickside', result.stderr)
        self.assertNotIn('folder you can write to', result.stderr)

    def test_existing_wippy_in_wippy_home_is_used_without_downloading(self):
        home_bin = self.base / 'wippy-home' / 'bin'
        write_stub(home_bin, version='0.3.77a')
        result = self.run_script(with_stub=False, extra={'WIPPY_INSTALL_URL': self.installer_url('fail')})
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        used = (self.out / 'bin').read_text().strip()
        self.assertSameFolder(str(Path(used).parent), home_bin)

    def test_newer_wippy_in_wippy_home_beats_old_path_without_downloading(self):
        home_bin = self.base / 'wippy-home' / 'bin'
        write_stub(home_bin, version='0.3.77a')
        write_stub(self.binary, version='0.3.62a')
        result = self.run_script(extra={'WIPPY_INSTALL_URL': self.installer_url('fail')})
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        used = (self.out / 'bin').read_text().strip()
        self.assertSameFolder(str(Path(used).parent), home_bin)
        self.assertIn(str(self.binary), result.stdout + result.stderr)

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

    def test_old_wippy_is_replaced_and_new_binary_is_used(self):
        for old_version in ('0.2.20a', '0.3.60a', '0.3.62a'):
            with self.subTest(old_version=old_version):
                self.base = scratch_dir(self)
                self.work, self.out, self.binary, self.payload = (self.base / n for n in ('work', 'out', 'bin', 'payload'))
                for path in (self.work, self.out):
                    path.mkdir()
                write_stub(self.binary, version=old_version)
                write_stub(self.payload, version='0.3.77a')
                result = self.run_script(extra={'WIPPY_INSTALL_URL': self.installer_url('ok')})
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertIn(old_version, result.stdout + result.stderr)
                self.assertIn('0.3.63a', result.stdout + result.stderr)
                used = (self.out / 'bin').read_text().strip()
                home_bin = self.base / 'wippy-home' / 'bin'
                self.assertSameFolder(str(Path(used).parent), home_bin)
                self.assertIn(str(self.binary), result.stdout + result.stderr)

    def test_unreadable_wippy_version_runs_the_installer(self):
        write_stub(self.binary, version='')
        write_stub(self.payload, version='0.3.77a')
        result = self.run_script(extra={'WIPPY_INSTALL_URL': self.installer_url('ok')})
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('0.3.63a', result.stdout + result.stderr)
        used = (self.out / 'bin').read_text().strip()
        self.assertSameFolder(str(Path(used).parent), self.base / 'wippy-home' / 'bin')

    def test_supported_wippy_versions_do_not_run_the_installer(self):
        for version in ('0.3.63a', '0.3.77a', '0.3.100a'):
            with self.subTest(version=version):
                write_stub(self.binary, version=version)
                result = self.run_script(extra={'WIPPY_INSTALL_URL': self.installer_url('fail')})
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(self.stub_args(), DEFAULT_ARGS)

    def test_old_wippy_in_wippy_home_replaced_in_place_has_no_stale_warning(self):
        home_bin = self.base / 'wippy-home' / 'bin'
        write_stub(home_bin, version='0.3.62a')
        write_stub(self.payload, version='0.3.77a')
        env_extra = {'WIPPY_INSTALL_URL': self.installer_url('ok'),
                     'PATH': str(home_bin) + os.pathsep + self.env(with_stub=False)['PATH']}
        result = self.run_script(with_stub=False, extra=env_extra)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('0.3.62a', result.stdout + result.stderr)
        self.assertIn('0.3.63a', result.stdout + result.stderr)
        self.assertNotIn('still at', result.stdout + result.stderr)
        used = (self.out / 'bin').read_text().strip()
        self.assertSameFolder(str(Path(used).parent), home_bin)

    def test_installer_leaving_old_wippy_fails(self):
        write_stub(self.payload, version='0.3.62a')
        result = self.run_script(with_stub=False, extra={'WIPPY_INSTALL_URL': self.installer_url('ok')})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('0.3.63a', result.stderr)


    def test_synced_folder_stops_before_anything_is_made(self):
        (self.work / '.dropbox.cache').mkdir()
        below = self.work / 'my projects'
        below.mkdir()
        result = self.run_script(cwd=below, with_stub=False, extra={'WIPPY_INSTALL_URL': self.installer_url('ok')})
        self.assertStopped(result, 'Dropbox')
        self.assertEqual(list(below.iterdir()), [])
        self.assertFalse((self.base / 'wippy-home').exists())

    def test_synced_folder_message_keeps_the_arguments(self):
        (self.work / '.dropbox.cache').mkdir()
        result = self.run_script(args=ARGS)
        self.assertEqual(self.pasted_line(result.stdout, 'cd '), self.runner.new_install_with_args)

    def test_folder_beside_a_synced_folder_is_not_synced(self):
        (self.work / 'Dropbox' / '.dropbox.cache').mkdir(parents=True)
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)

    def test_installation_in_a_synced_folder_starts_and_names_the_move(self):
        self.run_script()
        write_kickside_marker(self.work / 'kickside')
        before = self.env_file().read_bytes()
        (self.work / '.dropbox.cache').mkdir()
        for cwd in (self.work, self.work / 'kickside'):
            result = self.run_script(cwd=cwd, args=ARGS)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(self.stub_args(), DEFAULT_ARGS + ARGS)
            self.assertSameFolder((self.out / 'cwd').read_text(), self.work / 'kickside')
            self.assertEqual(self.env_file().read_bytes(), before)
            self.pasted_line(result.stdout, self.runner.copy)

    def test_failed_start_in_a_synced_folder_ends_with_the_move(self):
        self.run_script()
        write_kickside_marker(self.work / 'kickside')
        (self.work / '.dropbox.cache').mkdir()
        result = self.run_script(extra={'STUB_EXIT': '3'})
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual((result.stdout + result.stderr).count(self.runner.copy), 2, result.stdout + result.stderr)

    def test_named_copy_command_moves_the_installation(self):
        self.work = self.base / "it's my work"
        self.work.mkdir()
        self.run_script()
        write_kickside_marker(self.work / 'kickside')
        before = self.env_file().read_bytes()
        (self.work / '.dropbox.cache').mkdir()
        (self.base / 'kickside').mkdir()
        line = self.pasted_line(self.run_script().stdout, self.runner.copy)
        copy_only = line.split(self.runner.download)[0].rstrip().rstrip('&;').rstrip()
        result = subprocess.run(self.runner.inline(copy_only), cwd=self.base, env=self.env(), capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.env_file(self.base / 'kickside-2').read_bytes(), before)
        self.assertEqual(list((self.base / 'kickside').iterdir()), [])


class ShellCases(InstallCases):
    def mac(self, answer):
        """Commands of a Mac: `osascript` answers whether the folder is under the control of a sync service."""
        for name, text in (('uname', 'echo Darwin'), ('osascript', answer)):
            (self.binary / name).write_text('#!/bin/sh\n%s\n' % text)
            (self.binary / name).chmod(0o755)

    def test_mac_folder_that_icloud_manages_stops(self):
        self.mac('echo true')
        result = self.run_script()
        self.assertStopped(result, 'iCloud')
        self.assertEqual(list(self.work.iterdir()), [])

    def test_mac_folder_outside_icloud_installs(self):
        for answer in ('echo false', 'exit 1', 'echo "not allowed" >&2; exit 1'):
            self.mac(answer)
            result = self.run_script()
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(self.stub_args(), DEFAULT_ARGS)
            self.assertNotIn('synced', result.stdout + result.stderr)

    def test_mac_folders_of_sync_services_stop(self):
        self.mac('echo false')
        for path, service in (('Mobile Documents/com~apple~CloudDocs/work', 'iCloud'),
                              ('CloudStorage/OneDrive-Personal/work', 'OneDrive'),
                              ('CloudStorage/GoogleDrive-me@example.com/My Drive', 'Google Drive'),
                              ('CloudStorage/Dropbox/work', 'Dropbox'),
                              ('CloudStorage/Other-1/work', 'a cloud service')):
            folder = self.base / 'Library' / path
            folder.mkdir(parents=True)
            self.assertStopped(self.run_script(cwd=folder), service)
            self.assertEqual(list(folder.iterdir()), [])

    @unittest.skipUnless(sys.platform == 'darwin', 'the answer of macOS')
    def test_macos_answers_for_a_folder(self):
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        script = self.base / 'install.sh'
        text = (ROOT / 'install.sh').read_text()
        self.assertEqual(text.count('NSURLIsUbiquitousItemKey'), 1)
        script.write_text(text.replace('NSURLIsUbiquitousItemKey', 'NSURLIsDirectoryKey'))
        other = self.base / 'other place'
        other.mkdir()
        (self.out / 'args').unlink()
        result = subprocess.run([self.runner.executable, str(script)], cwd=other, env=self.env(),
                                capture_output=True, text=True)
        self.assertStopped(result, 'iCloud')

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
    def test_onedrive_folder_stops(self):
        desktop = self.base / 'OneDrive - Example' / 'Desktop'
        desktop.mkdir(parents=True)
        for name in ('OneDrive', 'OneDriveConsumer', 'OneDriveCommercial'):
            result = self.run_script(cwd=desktop, extra={name: str(desktop.parent.resolve())})
            self.assertStopped(result, 'OneDrive')
            self.assertEqual(list(desktop.iterdir()), [])

    def test_folder_with_a_similar_name_is_not_in_onedrive(self):
        (self.base / 'One').mkdir()
        other = self.base / 'OneDrive files'
        other.mkdir()
        result = self.run_script(cwd=other, extra={'OneDrive': str(self.base / 'One')})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.stub_args(), DEFAULT_ARGS)

    @unittest.skipUnless(WINDOWS, 'sync roots registered with Windows')
    def test_registered_sync_root_stops(self):
        import winreg
        manager = r'SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\SyncRootManager'
        name = 'iCloudDrive!S-1-5-21-1!KickSideInstallTest'
        try:
            with winreg.CreateKeyEx(winreg.HKEY_LOCAL_MACHINE, manager + '\\' + name + r'\UserSyncRoots', 0,
                                    winreg.KEY_WRITE | winreg.KEY_WOW64_64KEY) as key:
                winreg.SetValueEx(key, 'S-1-5-21-1', 0, winreg.REG_SZ, str(self.work))
        except PermissionError:
            self.skipTest('needs an administrator')
        try:
            self.assertStopped(self.run_script(), 'iCloud')
        finally:
            for path in (r'\UserSyncRoots', ''):
                winreg.DeleteKeyEx(winreg.HKEY_LOCAL_MACHINE, manager + '\\' + name + path, winreg.KEY_WOW64_64KEY, 0)
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)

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


class MinimumVersionTests(unittest.TestCase):
    def test_scripts_agree_on_the_minimum_wippy_version(self):
        sh_match = re.search(r'^MIN_WIPPY_VERSION=([^\s]+)$', (ROOT / 'install.sh').read_text(), re.M)
        ps_match = re.search(r"^\$MinWippyVersion\s*=\s*'([^']+)'$", (ROOT / 'install.ps1').read_text(), re.M)
        self.assertIsNotNone(sh_match, 'MIN_WIPPY_VERSION missing in install.sh')
        self.assertIsNotNone(ps_match, '$MinWippyVersion missing in install.ps1')
        self.assertEqual(sh_match.group(1), ps_match.group(1))
        self.assertEqual(sh_match.group(1), '0.3.63a')


for _name in ALL_RUNNERS:
    if WINDOWS and _name in ('sh', 'bash'):
        continue
    globals()['Install_' + _name] = make_case(_name)

if __name__ == '__main__':
    unittest.main()
