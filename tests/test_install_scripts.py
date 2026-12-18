# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""The install scripts create the encryption key before the first start and are safe to run again."""
import os
import re
import shutil
import stat
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KEY_LINE = re.compile(r'^ENCRYPTION_KEY=[0-9a-f]{64}$')
EXISTING_KEY = 'ENCRYPTION_KEY=' + 'ab' * 32
PWSH = shutil.which('pwsh')

STUB = '#!/bin/sh\npwd -P > "$STUB_OUT/cwd"\nprintf "%s\\n" "$@" > "$STUB_OUT/args"\n'
STUB_INSTALLER = (
    '#!/bin/sh\nmkdir -p "$WIPPY_HOME/bin"\n'
    'cat > "$WIPPY_HOME/bin/wippy" <<\'EOS\'\n' + STUB + 'EOS\nchmod +x "$WIPPY_HOME/bin/wippy"\n')


def scratch_dir(case):
    path = Path(tempfile.mkdtemp())
    case.addCleanup(shutil.rmtree, path, True)
    return path


def scenario_env(base, with_stub=True, extra=None):
    env = dict(os.environ, STUB_OUT=str(base / 'out'), HOME=str(base), WIPPY_HOME=str(base / 'wippy-home'))
    dirs = [d for d in os.environ['PATH'].split(os.pathsep) if not shutil.which('wippy', path=d)]
    env['PATH'] = os.pathsep.join(([str(base / 'bin')] if with_stub else []) + dirs)
    env.update(extra or {})
    return env


def run_scenario(script_cmd, case, setup=None, extra=(), env_extra=None, with_stub=True):
    """Runs script_cmd in an empty work directory; returns (result, work dir, stub output dir)."""
    base = scratch_dir(case)
    work, out, binary = base / 'work', base / 'out', base / 'bin'
    for path in (work, out, binary):
        path.mkdir()
    if with_stub:
        stub = binary / 'wippy'
        stub.write_text(STUB)
        stub.chmod(0o755)
    if setup:
        setup(work)
    env = scenario_env(base, with_stub, env_extra)
    result = subprocess.run(script_cmd + list(extra), cwd=work, env=env, capture_output=True, text=True)
    return result, work, out


def key_lines(path):
    return [line for line in path.read_text().splitlines() if line.startswith('ENCRYPTION_KEY=')]


class InstallShellTest(unittest.TestCase):
    cmd = ['sh', str(ROOT / 'install.sh')]

    def run_sh(self, **kwargs):
        return run_scenario(self.cmd, self, **kwargs)

    def test_new_folder_gets_owner_only_key_and_start(self):
        result, work, out = self.run_sh(extra=['--set', 'vars.local_port=9090'])
        self.assertEqual(result.returncode, 0, result.stderr)
        env_file = work / 'kickside' / '.wippy' / '.env'
        lines = env_file.read_text().splitlines()
        self.assertEqual(len(lines), 1)
        self.assertRegex(lines[0], KEY_LINE)
        self.assertEqual(stat.S_IMODE(env_file.stat().st_mode), 0o600)
        self.assertEqual(stat.S_IMODE(env_file.parent.stat().st_mode), 0o700)
        self.assertEqual((out / 'cwd').read_text().strip(), str((work / 'kickside').resolve()))
        self.assertEqual((out / 'args').read_text().split(),
                         ['run', 'kickside/kickside', '-c', '--profile', 'quickstart', '--set', 'vars.local_port=9090'])
        self.assertIn(str((work / 'kickside').resolve()), result.stdout)
        self.assertNotIn(lines[0].split('=')[1], result.stdout + result.stderr)

    def rerun(self, work, directory):
        return subprocess.run(self.cmd, cwd=directory, env=scenario_env(work.parent), capture_output=True, text=True)

    def test_piped_into_bash_with_arguments(self):
        base = scratch_dir(self)
        for name in ('work', 'out', 'bin'):
            (base / name).mkdir()
        (base / 'bin' / 'wippy').write_text(STUB)
        (base / 'bin' / 'wippy').chmod(0o755)
        script = (ROOT / 'install.sh').read_bytes()
        result = subprocess.run(['bash', '-s', '--', '--set', 'vars.local_port=9090'], input=script, cwd=base / 'work',
                                env=scenario_env(base), capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual((base / 'out' / 'args').read_text().split()[-2:], ['--set', 'vars.local_port=9090'])
        self.assertEqual(len(key_lines(base / 'work' / 'kickside' / '.wippy' / '.env')), 1)

    def test_second_run_changes_nothing(self):
        _, work, _ = self.run_sh()
        env_file = work / 'kickside' / '.wippy' / '.env'
        before, mtime = env_file.read_bytes(), env_file.stat().st_mtime_ns
        again = self.rerun(work, work / 'kickside')
        self.assertEqual(again.returncode, 0, again.stderr)
        self.assertEqual(env_file.read_bytes(), before)
        self.assertEqual(env_file.stat().st_mtime_ns, mtime)
        self.assertFalse((work / 'kickside' / 'kickside').exists())

    def test_rerun_from_parent_folder_reuses_the_folder(self):
        _, work, _ = self.run_sh()
        env_file = work / 'kickside' / '.wippy' / '.env'
        before = env_file.read_bytes()
        again = self.rerun(work, work)
        self.assertEqual(again.returncode, 0, again.stderr)
        self.assertEqual(env_file.read_bytes(), before)

    def test_existing_installation_folder_is_used_and_lines_are_kept(self):
        def setup(work):
            (work / '.wippy').mkdir()
            (work / '.wippy' / '.env').write_text('GOV_MANAGED_NAMESPACES=app.deps\nPUBLIC_API_URL=http://localhost:8085')
        result, work, out = self.run_sh(setup=setup)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((work / 'kickside').exists())
        lines = (work / '.wippy' / '.env').read_text().splitlines()
        self.assertEqual(lines[:2], ['GOV_MANAGED_NAMESPACES=app.deps', 'PUBLIC_API_URL=http://localhost:8085'])
        self.assertEqual(len(lines), 3)
        self.assertRegex(lines[2], KEY_LINE)
        self.assertEqual((out / 'cwd').read_text().strip(), str(work.resolve()))

    def test_existing_key_is_never_changed_or_printed(self):
        def setup(work):
            (work / '.wippy').mkdir()
            (work / '.wippy' / '.env').write_text('A=1\n' + EXISTING_KEY + '\nB=2\n')
        result, work, _ = self.run_sh(setup=setup)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual((work / '.wippy' / '.env').read_text(), 'A=1\n' + EXISTING_KEY + '\nB=2\n')
        self.assertNotIn('ab' * 32, result.stdout + result.stderr)

    def test_existing_installation_without_env_file_gets_one(self):
        result, work, _ = self.run_sh(setup=lambda work: (work / '.wippy').mkdir())
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(len(key_lines(work / '.wippy' / '.env')), 1)

    def test_key_is_random_per_installation(self):
        _, first, _ = self.run_sh()
        _, second, _ = self.run_sh()
        self.assertNotEqual(key_lines(first / 'kickside' / '.wippy' / '.env'),
                            key_lines(second / 'kickside' / '.wippy' / '.env'))

    def test_wippy_home_is_not_an_installation(self):
        _, work, _ = self.run_sh()
        base = work.parent
        (base / '.wippy').mkdir()
        result = subprocess.run(self.cmd, cwd=base, env=scenario_env(base, extra={'WIPPY_HOME': str(base / '.wippy')}),
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((base / '.wippy' / '.env').exists())
        self.assertEqual(len(key_lines(base / 'kickside' / '.wippy' / '.env')), 1)

    def test_urandom_is_the_source_when_openssl_is_missing(self):
        base = scratch_dir(self)
        tools = base / 'tools'
        tools.mkdir()
        for name in ('sh', 'od', 'tr', 'tail', 'grep', 'mkdir', 'cat', 'dirname'):
            (tools / name).symlink_to(shutil.which(name))
        (base / 'out').mkdir()
        (base / 'work').mkdir()
        (tools / 'wippy').write_text(STUB)
        (tools / 'wippy').chmod(0o755)
        env = scenario_env(base, with_stub=False, extra={'PATH': str(tools)})
        result = subprocess.run([str(tools / 'sh'), str(ROOT / 'install.sh')], cwd=base / 'work', env=env,
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertRegex((base / 'work' / 'kickside' / '.wippy' / '.env').read_text().strip(), KEY_LINE)

    def test_wippy_is_installed_only_when_missing(self):
        installer = scratch_dir(self) / 'install.sh'
        installer.write_text(STUB_INSTALLER)
        result, work, out = self.run_sh(with_stub=False, env_extra={'WIPPY_INSTALL_URL': installer.as_uri()})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual((out / 'args').read_text().split()[:3], ['run', 'kickside/kickside', '-c'])
        self.assertEqual(len(key_lines(work / 'kickside' / '.wippy' / '.env')), 1)

    def test_installer_is_not_run_when_wippy_exists(self):
        installer = scratch_dir(self) / 'install.sh'
        installer.write_text('#!/bin/sh\necho ran > "$STUB_OUT/installer"\n')
        result, _, out = self.run_sh(env_extra={'WIPPY_INSTALL_URL': installer.as_uri()})
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertFalse((out / 'installer').exists())

    def test_installer_failure_stops_before_any_file_is_made(self):
        installer = scratch_dir(self) / 'install.sh'
        installer.write_text('#!/bin/sh\necho "installer says no" >&2\nexit 3\n')
        result, work, out = self.run_sh(with_stub=False, env_extra={'WIPPY_INSTALL_URL': installer.as_uri()})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('installer says no', result.stderr)
        self.assertEqual(list(work.iterdir()), [])
        self.assertFalse((out / 'args').exists())

    def test_unreachable_installer_stops_with_message(self):
        result, work, _ = self.run_sh(with_stub=False, env_extra={'WIPPY_INSTALL_URL': 'file:///nonexistent/install.sh'})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('could not download the Wippy installer', result.stderr)
        self.assertEqual(list(work.iterdir()), [])


@unittest.skipUnless(PWSH, 'pwsh is not installed')
class InstallPowerShellTest(unittest.TestCase):
    def test_new_folder_key_and_arguments(self):
        stub_dir = scratch_dir(self)
        stub = stub_dir / 'wippy'
        stub.write_text(STUB)
        stub.chmod(0o755)
        out = stub_dir / 'out'
        out.mkdir()
        work = stub_dir / 'work'
        work.mkdir()
        env = dict(os.environ, PATH=str(stub_dir) + os.pathsep + os.environ['PATH'], STUB_OUT=str(out))
        cmd = [PWSH, '-NoProfile', '-File', str(ROOT / 'install.ps1'), '--set', 'vars.local_port=9090']
        result = subprocess.run(cmd, cwd=work, env=env, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        env_file = work / 'kickside' / '.wippy' / '.env'
        self.assertRegex(env_file.read_text().strip(), KEY_LINE)
        before = env_file.read_bytes()
        self.assertEqual((out / 'args').read_text().split(),
                         ['run', 'kickside/kickside', '-c', '--profile', 'quickstart', '--set', 'vars.local_port=9090'])
        subprocess.run(cmd, cwd=work, env=env, capture_output=True, text=True, check=True)
        self.assertEqual(env_file.read_bytes(), before)


if __name__ == '__main__':
    unittest.main()
