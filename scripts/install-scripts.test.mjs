// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The install scripts create the encryption key before the first start and are safe to run again.
// A folder that a sync service manages is refused for a new installation, never for one that is there.
//
// Each script runs against a stub `wippy` and a stub Wippy installer, under every shell that is installed here:
// sh and bash for install.sh, pwsh and Windows PowerShell for install.ps1.
// INSTALL_TEST_REQUIRE lists runners (comma separated) that must be installed; a missing one fails.
import { describe, test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import {
  accessSync, chmodSync, constants, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync,
  rmSync, statSync, symlinkSync, unlinkSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const WINDOWS = process.platform === 'win32'
const KEY_LINE = /^ENCRYPTION_KEY=[0-9a-f]{64}$/
const PRESET_HEX = randomBytes(32).toString('hex')
const PRESET_LINE = `ENCRYPTION_KEY=${PRESET_HEX}`
const ARGS = ['--set', 'vars.local_port=9090']
const DEFAULT_ARGS = ['run', 'kickside/kickside', '-c', '--profile', 'quickstart']

const STUB_JS = `const fs = require('node:fs')
const path = require('node:path')
const args = process.argv.slice(2)
if (args.length === 1 && args[0] === 'version') {
  const ver = process.env.STUB_VERSION ?? '0.3.77a'
  if (ver) console.log('v' + ver + ' 2026-12-19')
  process.exit(Number(process.env.STUB_VERSION_EXIT ?? '0'))
}
const out = process.env.STUB_OUT
fs.writeFileSync(path.join(out, 'cwd'), process.cwd())
fs.writeFileSync(path.join(out, 'args'), args.join('\\n'))
fs.writeFileSync(path.join(out, 'bin'), __filename)
process.exit(Number(process.env.STUB_EXIT ?? '0'))
`
const STUB_SH = `#!/bin/sh
if [ "$1" = "version" ]; then
  ver="\${STUB_VERSION-0.3.77a}"
  [ -z "$ver" ] || printf "v%s 2026-12-19\\n" "$ver"
  exit "\${STUB_VERSION_EXIT:-0}"
fi
pwd -P > "$STUB_OUT/cwd"
printf "%s\\n" "$@" > "$STUB_OUT/args"
printf "%s\\n" "$0" > "$STUB_OUT/bin"
exit "\${STUB_EXIT:-0}"
`

const KICKSIDE_LOCK = 'directories:\n  modules: .wippy\nmodules:\n  - name: kickside/kickside\n    version: 0.2.102\n    root: true\n'
const OTHER_LOCK = 'directories:\n  modules: .wippy\nmodules:\n  - name: other/app\n    version: 1.0.0\n    root: true\n'

const read = (path) => readFileSync(path, 'utf8')
const lines = (text) => {
  const all = text.split(/\r\n|\r|\n/)
  if (all.at(-1) === '') all.pop()
  return all
}
const mkdir = (path) => mkdirSync(path, { recursive: true })

function writeKicksideMarker(folder, lock = KICKSIDE_LOCK) {
  mkdir(join(folder, '.wippy'))
  writeFileSync(join(folder, 'wippy.lock'), lock)
}

function filesBelow(folder) {
  const found = {}
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.isFile()) found[relative(folder, full).replaceAll('\\', '/')] = readFileSync(full)
    }
  }
  walk(folder)
  return found
}

// A `wippy` that records its working directory, arguments and path.
function writeStub(directory, version) {
  mkdir(directory)
  if (WINDOWS) {
    const stub = version === undefined ? STUB_JS
      : STUB_JS.replace("process.env.STUB_VERSION ?? '0.3.77a'", JSON.stringify(version))
    writeFileSync(join(directory, 'stub.js'), stub)
    writeFileSync(join(directory, 'wippy.cmd'), `@"${process.execPath}" "%~dp0stub.js" %*\r\n`)
  } else {
    const stub = join(directory, 'wippy')
    writeFileSync(stub, version === undefined ? STUB_SH
      : STUB_SH.replace('ver="${STUB_VERSION-0.3.77a}"', `ver='${version}'`))
    chmodSync(stub, 0o755)
  }
}

const PAGE = 'https://github.com/kicksideai/kickside/raw/main/'

const shellRunner = (ident, executable) => {
  const download = `curl -fsSL ${PAGE}install.sh`
  const newInstall = `cd ~ && ${download} | bash`
  return {
    ident,
    executable,
    script: 'install.sh',
    download,
    newInstall,
    newInstallWithArgs: `${newInstall} -s -- --set vars.local_port=9090`,
    copy: 'cp -R',
    inline: (command) => [executable, '-c', command],
    // The line as a reader pastes it, with the download answered by the script of this tree.
    pasted: (line) => [executable, '-c', `curl() { cat '${join(ROOT, 'install.sh')}'; }\n${line}`],
    command: (args) => [executable, join(ROOT, 'install.sh'), ...args],
    // Text of a stub Wippy installer: 'ok' copies the payload into WIPPY_HOME/bin, 'fail' stops with exit 3.
    installer: (kind) => kind === 'fail'
      ? '#!/bin/sh\necho "installer says no" >&2\nexit 3\n'
      : '#!/bin/sh\nmkdir -p "$WIPPY_HOME/bin"\ncp -p "$STUB_PAYLOAD"/* "$WIPPY_HOME/bin/"\n',
  }
}

const powerShellRunner = (ident, executable) => {
  const download = `irm ${PAGE}install.ps1`
  return {
    ident,
    executable,
    script: 'install.ps1',
    download,
    newInstall: `cd $env:USERPROFILE; ${download} | iex`,
    newInstallWithArgs: `cd $env:USERPROFILE; & ([scriptblock]::Create((${download}))) --set vars.local_port=9090`,
    copy: 'Copy-Item',
    inline: (command) => [executable, '-NoProfile', '-NonInteractive', '-Command', command],
    // The line as a reader pastes it, with the download answered by the script of this tree.
    pasted: (line) => [executable, '-NoProfile', '-NonInteractive', '-Command',
      `function Read-Script { Get-Content -Raw -LiteralPath '${join(ROOT, 'install.ps1')}' }\n`
      + `Set-Alias irm Read-Script -Force\n${line}`],
    command: (args) => [executable, '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
      '-File', join(ROOT, 'install.ps1'), ...args],
    installer: (kind) => kind === 'fail'
      ? 'throw "installer says no"\n'
      : '$bin = Join-Path $env:WIPPY_HOME "bin"\n'
        + 'New-Item -ItemType Directory -Path $bin -Force | Out-Null\n'
        + 'Copy-Item -Path (Join-Path $env:STUB_PAYLOAD "*") -Destination $bin -Force\n',
  }
}

// Environment names are case-insensitive on Windows.
const envKey = (env, name) => WINDOWS
  ? Object.keys(env).find((key) => key.toUpperCase() === name.toUpperCase()) ?? name
  : name
const setEnv = (env, name, value) => {
  const key = envKey(env, name)
  if (value === undefined) delete env[key]
  else env[key] = value
}
const getEnv = (env, name) => env[envKey(env, name)]

function which(name, path = process.env.PATH) {
  const extensions = WINDOWS ? (process.env.PATHEXT ?? '.COM;.EXE;.BAT;.CMD').split(';') : ['']
  for (const directory of path.split(delimiter).filter(Boolean)) {
    for (const extension of extensions) {
      const candidate = join(directory, name + extension)
      try {
        if (!statSync(candidate).isFile()) continue
        accessSync(candidate, constants.X_OK)
        return candidate
      } catch {
        // not in this directory
      }
    }
  }
  return null
}

function findRunners() {
  const found = new Map()
  if (!WINDOWS) {
    for (const name of ['sh', 'bash']) if (which(name)) found.set(name, shellRunner(name, which(name)))
  }
  for (const name of ['pwsh', 'powershell']) if (which(name)) found.set(name, powerShellRunner(name, which(name)))
  return found
}

const RUNNERS = findRunners()
const REQUIRED = (process.env.INSTALL_TEST_REQUIRE ?? '').split(',').filter(Boolean)
const ALL_RUNNERS = ['sh', 'bash', 'pwsh', 'powershell']

const keyLines = (path) => lines(read(path)).filter((line) => line.startsWith('ENCRYPTION_KEY='))

function installCases(runner) {
  let context
  const scratch = []

  const scratchDir = () => {
    let path = mkdtempSync(join(tmpdir(), 'install-'))
    // The long form of a short name such as RUNNER~1, as a person's folder has it.
    if (WINDOWS) path = realpathSync.native(path)
    scratch.push(path)
    return path
  }

  const freshBase = () => {
    const base = scratchDir()
    context = {
      base,
      work: join(base, 'work'),
      out: join(base, 'out'),
      binary: join(base, 'bin'),
      payload: join(base, 'payload'),
    }
    mkdir(context.work)
    mkdir(context.out)
  }

  beforeEach(() => {
    freshBase()
    writeStub(context.binary)
    writeStub(context.payload)
  })
  afterEach(() => {
    for (const path of scratch.splice(0)) rmSync(path, { recursive: true, force: true })
  })

  const environment = (withStub = true, extra = {}) => {
    const env = { ...process.env }
    const values = {
      STUB_OUT: context.out,
      STUB_PAYLOAD: context.payload,
      HOME: context.base,
      USERPROFILE: context.base,
      WIPPY_HOME: join(context.base, 'wippy-home'),
    }
    for (const [name, value] of Object.entries(values)) setEnv(env, name, value)
    const directories = getEnv(env, 'PATH').split(delimiter).filter((d) => d && !which('wippy', d))
    setEnv(env, 'PATH', [...(withStub ? [context.binary] : []), ...directories].join(delimiter))
    for (const name of ['OneDrive', 'OneDriveConsumer', 'OneDriveCommercial']) setEnv(env, name, undefined)
    for (const [name, value] of Object.entries(extra)) setEnv(env, name, value)
    return env
  }

  const execute = (command, options) => {
    const result = spawnSync(command[0], command.slice(1), { encoding: 'utf8', timeout: 120000, ...options })
    assert.ifError(result.error)
    return {
      status: result.status,
      stdout: result.stdout.replaceAll('\r\n', '\n'),
      stderr: result.stderr.replaceAll('\r\n', '\n'),
      all: (result.stdout + result.stderr).replaceAll('\r\n', '\n'),
    }
  }

  const runScript = ({ cwd = context.work, args = [], withStub = true, extra = {} } = {}) =>
    execute(runner.command(args), { cwd, env: environment(withStub, extra) })

  const installerUrl = (kind) => {
    const path = join(context.base, runner.script.endsWith('.ps1') ? 'installer.ps1' : 'installer.sh')
    writeFileSync(path, runner.installer(kind))
    return pathToFileURL(path).href
  }

  // The command a message tells the reader to paste.
  const pastedLine = (output, start) => {
    const matching = lines(output).map((line) => line.trim()).filter((line) => line.startsWith(start))
    assert.equal(matching.length, 1, output)
    return matching[0]
  }

  const assertStopped = (result, service) => {
    assert.notEqual(result.status, 0)
    assert.equal(lines(result.stdout)[0], `This folder is synced by ${service}. KickSide's data cannot live there.`,
      result.stdout)
    assert.equal(pastedLine(result.stdout, 'cd '), runner.newInstall)
    assert.ok(!existsSync(join(context.out, 'args')))
  }

  const envFile = (folder) => join(folder ?? join(context.work, 'kickside'), '.wippy', '.env')
  const stubArgs = () => read(join(context.out, 'args')).split(/\s+/).filter(Boolean)
  const usedBinary = () => read(join(context.out, 'bin')).trim()
  const passed = (result, message = result.all) => assert.equal(result.status, 0, message)

  const assertSameFolder = (recorded, expected) => {
    const a = statSync(recorded.trim(), { bigint: true })
    const b = statSync(expected, { bigint: true })
    assert.ok(a.dev === b.dev && a.ino === b.ino, `${recorded.trim()} is not ${expected}`)
  }
  const cwdWas = (expected) => assertSameFolder(read(join(context.out, 'cwd')), expected)
  const isDirectory = (path) => Boolean(statSync(path, { throwIfNoEntry: false })?.isDirectory())

  test('the runner is installed when required', () => {
    assert.ok(runner, 'runner is not installed')
  })

  test('a new folder gets a key and starts with the default arguments', () => {
    const result = runScript()
    passed(result)
    const written = lines(read(envFile()))
    assert.equal(written.length, 1)
    assert.match(written[0], KEY_LINE)
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
    cwdWas(join(context.work, 'kickside'))
    assert.ok(result.stdout.includes('kickside'))
    assert.ok(!result.all.includes(written[0].split('=')[1]))
  })

  test('extra arguments are passed to wippy', () => {
    passed(runScript({ args: ARGS }))
    assert.deepEqual(stubArgs(), [...DEFAULT_ARGS, ...ARGS])
  })

  test('the file and folder are owner only', { skip: WINDOWS && 'POSIX modes' }, () => {
    runScript()
    assert.equal(statSync(envFile()).mode & 0o7777, 0o600)
    assert.equal(statSync(dirname(envFile())).mode & 0o7777, 0o700)
  })

  test('the file and folder grant the current user only', { skip: !WINDOWS && 'Windows ACLs' }, () => {
    runScript()
    const script = join(context.base, 'acl.ps1')
    writeFileSync(script, '$me = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value\n'
      + 'foreach ($p in $args) {\n'
      + '  $a = Get-Acl -LiteralPath $p\n'
      + '  if (-not $a.AreAccessRulesProtected) { "unprotected $p" }\n'
      + '  foreach ($r in $a.Access) {\n'
      + '    $sid = $r.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value\n'
      + '    if ($sid -ne $me) { "other $($r.IdentityReference) on $p" }\n'
      + '  }\n}\n"checked"\n')
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.toUpperCase() !== 'PSMODULEPATH'))
    const result = execute([runner.executable, '-NoProfile', '-File', script, envFile(), dirname(envFile())], { env })
    assert.deepEqual(result.stdout.split(/\s+/).filter(Boolean), ['checked'], result.all)
  })

  test('a second run changes nothing', () => {
    runScript()
    writeKicksideMarker(join(context.work, 'kickside'))
    const before = readFileSync(envFile())
    const { mtimeNs } = statSync(envFile(), { bigint: true })
    const again = runScript({ cwd: join(context.work, 'kickside') })
    passed(again)
    assert.deepEqual(readFileSync(envFile()), before)
    assert.equal(statSync(envFile(), { bigint: true }).mtimeNs, mtimeNs)
    assert.ok(!existsSync(join(context.work, 'kickside', 'kickside')))
    assert.ok(again.stdout.includes('current folder'))
  })

  test('a rerun from the parent folder reuses the folder', () => {
    runScript()
    const before = readFileSync(envFile())
    passed(runScript())
    assert.deepEqual(readFileSync(envFile()), before)
  })

  test('an existing installation folder is used and its lines are kept', () => {
    writeKicksideMarker(context.work)
    writeFileSync(join(context.work, '.wippy', '.env'),
      'GOV_MANAGED_NAMESPACES=app.deps\nPUBLIC_API_URL=http://localhost:8085')
    passed(runScript())
    assert.ok(!existsSync(join(context.work, 'kickside')))
    const written = lines(read(envFile(context.work)))
    assert.deepEqual(written.slice(0, 2), ['GOV_MANAGED_NAMESPACES=app.deps', 'PUBLIC_API_URL=http://localhost:8085'])
    assert.equal(written.length, 3)
    assert.match(written[2], KEY_LINE)
    cwdWas(context.work)
  })

  test('an existing key is never changed or printed', () => {
    writeKicksideMarker(context.work)
    const content = `A=1\n${PRESET_LINE}\nB=2\n`
    writeFileSync(join(context.work, '.wippy', '.env'), content)
    const result = runScript()
    passed(result)
    assert.equal(read(envFile(context.work)), content)
    assert.ok(!result.all.includes(PRESET_HEX))
  })

  test('an empty key line is replaced and other lines are kept', () => {
    writeKicksideMarker(context.work)
    writeFileSync(join(context.work, '.wippy', '.env'), 'A=1\nENCRYPTION_KEY=\nB=2\n')
    passed(runScript())
    const written = lines(read(envFile(context.work)))
    assert.equal(written[0], 'A=1')
    assert.match(written[1], KEY_LINE)
    assert.equal(written[2], 'B=2')
    assert.equal(written.length, 3)
  })

  test('an existing installation without an env file gets one', () => {
    writeKicksideMarker(context.work)
    passed(runScript())
    assert.equal(keyLines(envFile(context.work)).length, 1)
  })

  test('another wippy project is not a KickSide installation', () => {
    writeKicksideMarker(context.work, OTHER_LOCK)
    writeFileSync(join(context.work, '.wippy', 'app.db'), 'other')
    writeFileSync(join(context.work, '.wippy', '.env'), 'OTHER=1\n')
    passed(runScript())
    assert.ok(isDirectory(join(context.work, 'kickside')))
    assert.equal(read(join(context.work, '.wippy', '.env')), 'OTHER=1\n')
    cwdWas(join(context.work, 'kickside'))
  })

  test('a KickSide lock without a SQLite database is recognized', () => {
    writeKicksideMarker(context.work, 'modules:\n  - name: "kickside/kickside"\n    version: 0.2.109\n')
    passed(runScript())
    assert.ok(!existsSync(join(context.work, 'kickside')))
    cwdWas(context.work)
  })

  test('a file named kickside says a file is in the way', () => {
    writeFileSync(join(context.work, 'kickside'), 'not a folder')
    const result = runScript()
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('file named kickside'), result.stderr)
    assert.ok(!result.stderr.includes('folder you can write to'), result.stderr)
  })

  test('an existing wippy in WIPPY_HOME is used without downloading', () => {
    const homeBin = join(context.base, 'wippy-home', 'bin')
    writeStub(homeBin, '0.3.77a')
    passed(runScript({ withStub: false, extra: { WIPPY_INSTALL_URL: installerUrl('fail') } }))
    assertSameFolder(dirname(usedBinary()), homeBin)
  })

  test('a newer wippy in WIPPY_HOME beats an old one on the path without downloading', () => {
    const homeBin = join(context.base, 'wippy-home', 'bin')
    writeStub(homeBin, '0.3.77a')
    writeStub(context.binary, '0.3.62a')
    const result = runScript({ extra: { WIPPY_INSTALL_URL: installerUrl('fail') } })
    passed(result)
    assertSameFolder(dirname(usedBinary()), homeBin)
    assert.ok(result.all.includes(context.binary), result.all)
  })

  test('the key is random per installation', () => {
    runScript()
    const first = keyLines(envFile())
    const other = join(context.base, 'other')
    mkdir(other)
    runScript({ cwd: other })
    assert.notDeepEqual(first, keyLines(envFile(join(other, 'kickside'))))
  })

  test('WIPPY_HOME is not an installation', () => {
    const home = join(context.base, '.wippy')
    mkdir(home)
    passed(runScript({ cwd: context.base, extra: { WIPPY_HOME: home } }))
    assert.ok(!existsSync(join(home, '.env')))
    assert.equal(keyLines(envFile(join(context.base, 'kickside'))).length, 1)
  })

  test('wippy is installed only when missing', () => {
    passed(runScript({ withStub: false, extra: { WIPPY_INSTALL_URL: installerUrl('ok') } }))
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
    assert.equal(keyLines(envFile()).length, 1)
  })

  test('the installer is not run when wippy exists', () => {
    passed(runScript({ extra: { WIPPY_INSTALL_URL: installerUrl('fail') } }))
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
  })

  test('an installer failure stops before any file is made', () => {
    const result = runScript({ withStub: false, extra: { WIPPY_INSTALL_URL: installerUrl('fail') } })
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('installer says no'), result.stderr)
    assert.deepEqual(readdirSync(context.work), [])
    assert.ok(!existsSync(join(context.out, 'args')))
  })

  test('an unreachable installer stops with a message', () => {
    const missing = pathToFileURL(join(context.base, 'missing', 'install')).href
    const result = runScript({ withStub: false, extra: { WIPPY_INSTALL_URL: missing } })
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('could not download'), result.stderr)
    assert.deepEqual(readdirSync(context.work), [])
  })

  test('an old wippy is replaced and the new binary is used', () => {
    for (const oldVersion of ['0.2.20a', '0.3.60a', '0.3.62a']) {
      freshBase()
      writeStub(context.binary, oldVersion)
      writeStub(context.payload, '0.3.77a')
      const result = runScript({ extra: { WIPPY_INSTALL_URL: installerUrl('ok') } })
      passed(result, `${oldVersion}\n${result.all}`)
      assert.ok(result.all.includes(oldVersion), result.all)
      assert.ok(result.all.includes('0.3.63a'), result.all)
      assertSameFolder(dirname(usedBinary()), join(context.base, 'wippy-home', 'bin'))
      assert.ok(result.all.includes(context.binary), result.all)
    }
  })

  test('an unreadable wippy version runs the installer', () => {
    writeStub(context.binary, '')
    writeStub(context.payload, '0.3.77a')
    const result = runScript({ extra: { WIPPY_INSTALL_URL: installerUrl('ok') } })
    passed(result)
    assert.ok(result.all.includes('0.3.63a'), result.all)
    assertSameFolder(dirname(usedBinary()), join(context.base, 'wippy-home', 'bin'))
  })

  test('supported wippy versions do not run the installer', () => {
    for (const version of ['0.3.63a', '0.3.77a', '0.3.100a']) {
      writeStub(context.binary, version)
      const result = runScript({ extra: { WIPPY_INSTALL_URL: installerUrl('fail') } })
      passed(result, `${version}\n${result.all}`)
      assert.deepEqual(stubArgs(), DEFAULT_ARGS, version)
    }
  })

  test('an old wippy in WIPPY_HOME replaced in place has no stale warning', () => {
    const homeBin = join(context.base, 'wippy-home', 'bin')
    writeStub(homeBin, '0.3.62a')
    writeStub(context.payload, '0.3.77a')
    const path = getEnv(environment(false), 'PATH')
    const extra = { WIPPY_INSTALL_URL: installerUrl('ok'), PATH: homeBin + delimiter + path }
    const result = runScript({ withStub: false, extra })
    passed(result)
    assert.ok(result.all.includes('0.3.62a'), result.all)
    assert.ok(result.all.includes('0.3.63a'), result.all)
    assert.ok(!result.all.includes('still at'), result.all)
    assertSameFolder(dirname(usedBinary()), homeBin)
  })

  test('an installer that leaves an old wippy fails', () => {
    writeStub(context.payload, '0.3.62a')
    const result = runScript({ withStub: false, extra: { WIPPY_INSTALL_URL: installerUrl('ok') } })
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('0.3.63a'), result.stderr)
  })

  test('a synced folder stops before anything is made', () => {
    mkdir(join(context.work, '.dropbox.cache'))
    const below = join(context.work, 'my projects')
    mkdir(below)
    const result = runScript({ cwd: below, withStub: false, extra: { WIPPY_INSTALL_URL: installerUrl('ok') } })
    assertStopped(result, 'Dropbox')
    assert.deepEqual(readdirSync(below), [])
    assert.ok(!existsSync(join(context.base, 'wippy-home')))
  })

  test('the synced folder message keeps the arguments', () => {
    mkdir(join(context.work, '.dropbox.cache'))
    const result = runScript({ args: ARGS })
    assert.equal(pastedLine(result.stdout, 'cd '), runner.newInstallWithArgs)
  })

  test('a folder beside a synced folder is not synced', () => {
    mkdir(join(context.work, 'Dropbox', '.dropbox.cache'))
    passed(runScript())
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
  })

  test('an installation in a synced folder starts and names the move', () => {
    runScript()
    writeKicksideMarker(join(context.work, 'kickside'))
    const before = readFileSync(envFile())
    mkdir(join(context.work, '.dropbox.cache'))
    for (const cwd of [context.work, join(context.work, 'kickside')]) {
      const result = runScript({ cwd, args: ARGS })
      passed(result)
      assert.deepEqual(stubArgs(), [...DEFAULT_ARGS, ...ARGS])
      cwdWas(join(context.work, 'kickside'))
      assert.deepEqual(readFileSync(envFile()), before)
      pastedLine(result.stdout, runner.copy)
    }
  })

  test('a failed start in a synced folder ends with the move', () => {
    runScript()
    writeKicksideMarker(join(context.work, 'kickside'))
    mkdir(join(context.work, '.dropbox.cache'))
    const result = runScript({ extra: { STUB_EXIT: '3' } })
    assert.notEqual(result.status, 0)
    assert.equal(result.all.split(runner.copy).length - 1, 2, result.all)
  })

  test('the named copy command moves the installation', () => {
    context.work = join(context.base, "it's my work")
    mkdir(context.work)
    runScript()
    writeKicksideMarker(join(context.work, 'kickside'))
    const before = readFileSync(envFile())
    mkdir(join(context.work, '.dropbox.cache'))
    mkdir(join(context.base, 'kickside'))
    const line = pastedLine(runScript().stdout, runner.copy)
    const copyOnly = line.split(runner.download)[0].trimEnd().replace(/[&;]+$/, '').trimEnd()
    passed(execute(runner.inline(copyOnly), { cwd: context.base, env: environment() }))
    assert.deepEqual(readFileSync(envFile(join(context.base, 'kickside-2'))), before)
    assert.deepEqual(readdirSync(join(context.base, 'kickside')), [])
  })

  test('the named line starts a copy with all data', () => {
    runScript()
    const installed = join(context.work, 'kickside')
    writeKicksideMarker(installed)
    mkdir(join(installed, '.wippy', 'data'))
    writeFileSync(join(installed, '.wippy', 'data', 'app.db'), Buffer.from('accounts\0'))
    mkdir(join(installed, 'files'))
    writeFileSync(join(installed, 'files', 'my notes.txt'), 'notes')
    const before = filesBelow(installed)
    mkdir(join(context.work, '.dropbox.cache'))
    mkdir(join(context.base, '.wippy', 'bin'))
    const home = { WIPPY_HOME: '' }
    for (const cwd of [context.work, installed]) {
      const line = pastedLine(runScript({ cwd, extra: home }).stdout, runner.copy)
      unlinkSync(join(context.out, 'cwd'))
      const result = execute(runner.pasted(line), { cwd: context.base, env: environment(true, home) })
      passed(result)
      const copy = join(context.base, 'kickside')
      assert.deepEqual(filesBelow(copy), before)
      cwdWas(copy)
      assert.deepEqual(filesBelow(installed), before)
      rmSync(copy, { recursive: true, force: true })
    }
  })

  return {
    get context() { return context },
    environment,
    execute,
    runScript,
    assertStopped,
    stubArgs,
    envFile,
    passed,
  }
}

function shellCases(runner) {
  const cases = installCases(runner)
  const { environment, execute, runScript, assertStopped, stubArgs, envFile, passed } = cases

  // Commands of a Mac: `osascript` answers whether the folder is under the control of a sync service.
  const mac = (answer) => {
    for (const [name, text] of [['uname', 'echo Darwin'], ['osascript', answer]]) {
      const path = join(cases.context.binary, name)
      writeFileSync(path, `#!/bin/sh\n${text}\n`)
      chmodSync(path, 0o755)
    }
  }

  test('a Mac folder that iCloud manages stops', () => {
    mac('echo true')
    assertStopped(runScript(), 'iCloud')
    assert.deepEqual(readdirSync(cases.context.work), [])
  })

  test('a Mac folder outside iCloud installs', () => {
    for (const answer of ['echo false', 'exit 1', 'echo "not allowed" >&2; exit 1']) {
      mac(answer)
      const result = runScript()
      passed(result, `${answer}\n${result.all}`)
      assert.deepEqual(stubArgs(), DEFAULT_ARGS)
      assert.ok(!result.all.includes('synced'), result.all)
    }
  })

  test('Mac folders of sync services stop', () => {
    mac('echo false')
    for (const [path, service] of [['Mobile Documents/com~apple~CloudDocs/work', 'iCloud'],
      ['CloudStorage/OneDrive-Personal/work', 'OneDrive'],
      ['CloudStorage/GoogleDrive-me@example.com/My Drive', 'Google Drive'],
      ['CloudStorage/Dropbox/work', 'Dropbox'],
      ['CloudStorage/Other-1/work', 'a cloud service']]) {
      const folder = join(cases.context.base, 'Library', path)
      mkdir(folder)
      assertStopped(runScript({ cwd: folder }), service)
      assert.deepEqual(readdirSync(folder), [])
    }
  })

  test('macOS answers for a folder', { skip: process.platform !== 'darwin' && 'the answer of macOS' }, () => {
    passed(runScript())
    const script = join(cases.context.base, 'install.sh')
    const text = read(join(ROOT, 'install.sh'))
    assert.equal(text.split('NSURLIsUbiquitousItemKey').length - 1, 1)
    writeFileSync(script, text.replace('NSURLIsUbiquitousItemKey', 'NSURLIsDirectoryKey'))
    const other = join(cases.context.base, 'other place')
    mkdir(other)
    unlinkSync(join(cases.context.out, 'args'))
    assertStopped(execute([runner.executable, script], { cwd: other, env: environment() }), 'iCloud')
  })

  test('install.sh piped into bash takes arguments', (t) => {
    if (!which('bash')) return t.skip('bash is not installed')
    const script = readFileSync(join(ROOT, 'install.sh'))
    passed(execute(['bash', '-s', '--', ...ARGS], { input: script, cwd: cases.context.work, env: environment() }))
    assert.deepEqual(stubArgs(), [...DEFAULT_ARGS, ...ARGS])
    assert.equal(keyLines(envFile()).length, 1)
  })

  test('urandom is the source when openssl is missing', () => {
    const tools = join(cases.context.base, 'tools')
    mkdir(tools)
    for (const name of ['sh', 'od', 'tr', 'tail', 'grep', 'sed', 'mkdir', 'cat', 'dirname', 'rm']) {
      symlinkSync(which(name), join(tools, name))
    }
    writeStub(tools)
    const result = execute([join(tools, 'sh'), join(ROOT, 'install.sh')],
      { cwd: cases.context.work, env: environment(false, { PATH: tools }) })
    passed(result)
    assert.match(read(envFile()).trim(), KEY_LINE)
  })
}

function powerShellCases(runner) {
  const cases = installCases(runner)
  const { environment, execute, runScript, assertStopped, stubArgs, envFile, passed } = cases

  test('a OneDrive folder stops', () => {
    const desktop = join(cases.context.base, 'OneDrive - Example', 'Desktop')
    mkdir(desktop)
    for (const name of ['OneDrive', 'OneDriveConsumer', 'OneDriveCommercial']) {
      assertStopped(runScript({ cwd: desktop, extra: { [name]: realpathSync(dirname(desktop)) } }), 'OneDrive')
      assert.deepEqual(readdirSync(desktop), [])
    }
  })

  test('a folder with a similar name is not in OneDrive', () => {
    mkdir(join(cases.context.base, 'One'))
    const other = join(cases.context.base, 'OneDrive files')
    mkdir(other)
    passed(runScript({ cwd: other, extra: { OneDrive: join(cases.context.base, 'One') } }))
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
  })

  test('a registered sync root stops', { skip: !WINDOWS && 'sync roots registered with Windows' }, (t) => {
    const manager = String.raw`HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\SyncRootManager`
    const key = `${manager}\\iCloudDrive!S-1-5-21-1!KickSideInstallTest`
    const added = spawnSync('reg', ['add', `${key}\\UserSyncRoots`, '/v', 'S-1-5-21-1', '/t', 'REG_SZ',
      '/d', cases.context.work, '/f', '/reg:64'], { encoding: 'utf8' })
    assert.ifError(added.error)
    if (added.status !== 0 && /denied/i.test(added.stderr)) return t.skip('needs an administrator')
    assert.equal(added.status, 0, added.stderr)
    try {
      assertStopped(runScript(), 'iCloud')
    } finally {
      const removed = spawnSync('reg', ['delete', key, '/f', '/reg:64'], { encoding: 'utf8' })
      assert.equal(removed.status, 0, removed.stderr)
    }
    passed(runScript())
  })

  const powershell = (command) => execute([runner.executable, '-NoProfile', '-NonInteractive', '-ExecutionPolicy',
    'Bypass', '-Command', command], { cwd: cases.context.work, env: environment() })

  test('the documented one-liner runs through iex', () => {
    passed(powershell(`Get-Content -Raw '${join(ROOT, 'install.ps1')}' | iex`))
    assert.deepEqual(stubArgs(), DEFAULT_ARGS)
    assert.equal(keyLines(envFile()).length, 1)
  })

  test('the documented scriptblock form passes arguments', () => {
    passed(powershell(`& ([scriptblock]::Create((Get-Content -Raw '${join(ROOT, 'install.ps1')}'))) --set vars.local_port=9090`))
    assert.deepEqual(stubArgs(), [...DEFAULT_ARGS, ...ARGS])
  })
}

test('the scripts agree on the minimum wippy version', () => {
  const sh = read(join(ROOT, 'install.sh')).match(/^MIN_WIPPY_VERSION=([^\s]+)$/m)
  const ps = read(join(ROOT, 'install.ps1')).match(/^\$MinWippyVersion\s*=\s*'([^']+)'\r?$/m)
  assert.ok(sh, 'MIN_WIPPY_VERSION missing in install.sh')
  assert.ok(ps, '$MinWippyVersion missing in install.ps1')
  assert.equal(sh[1], ps[1])
  assert.equal(sh[1], '0.3.63a')
})

for (const name of ALL_RUNNERS) {
  if (WINDOWS && (name === 'sh' || name === 'bash')) continue
  const runner = RUNNERS.get(name)
  if (!runner) {
    test(`install with ${name}`, { skip: !REQUIRED.includes(name) && `${name} is not installed` }, () => {
      assert.fail('runner is not installed')
    })
    continue
  }
  describe(`install with ${name}`, () => {
    if (name === 'sh' || name === 'bash') shellCases(runner)
    else powerShellCases(runner)
  })
}
