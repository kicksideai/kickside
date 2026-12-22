// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Native harnesses resolve public inputs and own their CI databases.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  chmodSync, copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync,
  statSync, symlinkSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, delimiter, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path) => readFileSync(path, 'utf8')
const lines = (path) => read(path).trim().split('\n')
const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false
const isDirectory = (path) => statSync(path, { throwIfNoEntry: false })?.isDirectory() ?? false
const matrix = () => JSON.parse(read(join(ROOT, '.github/module-matrix.json'))).include
const prependPath = (directory) => directory + delimiter + process.env.PATH

function temporary(context, prefix = 'public-harness-') {
  const directory = mkdtempSync(join(tmpdir(), prefix))
  context.after(() => rmSync(directory, { recursive: true, force: true }))
  return directory
}

function run(command, args, options) {
  const result = spawnSync(command, args, { encoding: 'utf8', timeout: 30000, ...options })
  assert.ifError(result.error)
  return result
}

function succeed(command, args, options) {
  const result = run(command, args, options)
  assert.equal(result.status, 0, result.stdout + result.stderr)
  return result
}

const executable = (path, content) => {
  writeFileSync(path, content)
  chmodSync(path, 0o755)
}

const copyUiKit = (root) => cpSync(join(ROOT, 'platform/ui-kit'), join(root, 'platform/ui-kit'), {
  recursive: true, filter: (source) => !['node_modules', '.wippy'].includes(basename(source)),
})

// The checkout's own CI step, run in a root that holds only what it reads.
function uiKitSource(context) {
  const root = temporary(context)
  cpSync(join(ROOT, 'scripts'), join(root, 'scripts'), { recursive: true })
  copyUiKit(root)
  mkdirSync(join(root, '.github'))
  for (const path of ['.github/modules.json', '.release-please-manifest.json']) {
    copyFileSync(join(ROOT, path), join(root, path))
  }
  return root
}

function buildUiKit(root) {
  const workflow = read(join(ROOT, '.github/workflows/ci.yml'))
  const step = workflow.match(/ {4}- name: Prepare UI Kit build input\n {6}run: \|\n([\s\S]*?)(?= {4}- name:)/)
  assert.ok(step, 'frontend gates must use the UI Kit source under test')
  const indent = Math.min(...step[1].split('\n').filter((line) => line.trim()).map((line) => line.search(/\S/)))
  const script = step[1].split('\n').map((line) => line.slice(indent)).join('\n')
  const environment = join(root, 'github-env')
  writeFileSync(environment, '')
  succeed('bash', ['-euo', 'pipefail', '-c', script], { cwd: root, env: { ...process.env, GITHUB_ENV: environment } })
  const artifact = read(environment).trim().replace(/^UI_KIT_WAPP=/, '')
  assert.ok(isFile(artifact), 'the step must publish the archive it packs')
  return artifact
}

test('CI and release use the supported runtime for every gate', () => {
  for (const name of ['ci.yml', 'release.yml']) {
    const workflow = read(join(ROOT, '.github/workflows', name))
    const setups = [...workflow.matchAll(/uses: kicksideai\/\.github\/actions\/setup-wippy@[^\n]+\n([\s\S]*?)(?=\n {4}-|(?![\s\S]))/g)]
    assert.ok(setups.length, `${name} must install the supported runtime`)
    for (const [, setup] of setups) assert.match(setup, /^ {8}version: 0\.3\.77a$/m, name)
  }
})

test('CI materializes UI Kit from the checkout', (context) => {
  const root = uiKitSource(context)
  const artifact = buildUiKit(root)
  const consumer = join(root, 'consumer')
  succeed('wippy', ['artifacts', 'materialize', artifact, 'kickside.ui_kit:package_fs', '--root', consumer], { cwd: root })
  for (const name of ['useComponentDeletion.ts', 'ComponentDeletion.vue']) {
    assert.deepEqual(readFileSync(join(consumer, 'npm/@kickside/ui-kit', name)),
      readFileSync(join(ROOT, 'platform/ui-kit/package', name)))
  }
})

test('root make test runs each package test script', () => {
  for (const [module, directory] of [['workflows', 'platform/workflows/ui'], ['app-main', 'app/frontend/applications/main']]) {
    const result = succeed('make', ['--no-print-directory', '-n', 'test', `MOD=${module}`], { cwd: ROOT })
    assert.ok(result.stdout.includes(`cd ${directory} &&`), result.stdout)
    assert.ok(result.stdout.includes('npm test'), result.stdout)
  }
})

test('UI Kit materializes the locked archive', (context) => {
  const root = temporary(context, 'ui kit ')
  copyFileSync(join(ROOT, 'Makefile'), join(root, 'Makefile'))
  mkdirSync(join(root, 'scripts'))
  copyFileSync(join(ROOT, 'scripts/wire-ui-kit.mjs'), join(root, 'scripts/wire-ui-kit.mjs'))
  const consumer = join(root, 'app/frontend/applications/main')
  mkdirSync(consumer, { recursive: true })
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({
    workspaces: ['./.wippy/npm/@*/*'], dependencies: { '@kickside/ui-kit': '*' },
  }))
  const vendor = join(root, 'build-inputs/.wippy/vendor/kickside')
  mkdirSync(vendor, { recursive: true })
  const locked = join(vendor, 'ui-kit-1.7.10.wapp')
  const stale = join(vendor, 'ui-kit-1.7.9.wapp')
  const source = uiKitSource(context)
  const packagePath = join(source, 'platform/ui-kit/package/package.json')
  const manifestPath = join(source, '.release-please-manifest.json')
  for (const [version, archive] of [['1.7.9', stale], ['1.7.10', locked]]) {
    writeFileSync(packagePath, JSON.stringify({ ...JSON.parse(read(packagePath)), version }))
    writeFileSync(manifestPath, JSON.stringify({ ...JSON.parse(read(manifestPath)), 'platform/ui-kit': version }))
    copyFileSync(buildUiKit(source), archive)
  }
  const lock = join(root, 'build-inputs/wippy.lock')
  writeFileSync(lock, 'modules:\n  - version: "1.7.10"\n'
    + `    hash: ${createHash('sha256').update(readFileSync(locked)).digest('hex')}\n`
    + '    name: "kickside/ui-kit"\n'
    + 'directories: {src: src, modules: .wippy}\n')
  mkdirSync(join(root, 'build-inputs/src'))
  const wrapper = join(root, 'wippy-fixture')
  executable(wrapper, '#!/bin/sh\ncase "$1" in\n'
    + 'update) echo resolved >> "$UI_KIT_TEST_TRACE"; exit 0 ;;\n'
    + 'install) test -z "$UI_KIT_TEST_FAIL_INSTALL" || exit 1 ;;\n'
    + 'esac\nexec wippy "$@"\n')
  executable(join(root, 'npm'), '#!/bin/sh\nprintf "%s\\n" "$1" >> "$UI_KIT_TEST_NPM_TRACE"\n')
  const trace = join(root, 'materialized')
  const npmTrace = join(root, 'npm-commands')
  const env = { ...process.env, PATH: prependPath(root), UI_KIT_TEST_TRACE: trace, UI_KIT_TEST_NPM_TRACE: npmTrace }
  const make = (args, extra = {}) => run('make', args, { cwd: root, env: { ...env, ...extra } })
  const materialize = (override = '', failInstall = false) => make(
    ['ui-kit', 'MOD=app-main', `WIPPY_BIN=${wrapper}`, `UI_KIT_WAPP=${override}`],
    { UI_KIT_TEST_FAIL_INSTALL: failInstall ? '1' : '' })

  const installed = join(consumer, '.wippy/npm/@kickside/ui-kit/package.json')
  const installedVersion = () => JSON.parse(read(installed)).version
  let result = materialize()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(installedVersion(), '1.7.10')
  assert.ok(isFile(stale))
  result = materialize('', true)
  assert.notEqual(result.status, 0)
  assert.equal(installedVersion(), '1.7.10')
  result = materialize(stale)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(installedVersion(), '1.7.9')
  assert.deepEqual(lines(trace), ['resolved', 'resolved'])

  const packageLock = join(consumer, 'package-lock.json')
  const workspace = '.wippy/npm/@kickside/ui-kit'
  writeFileSync(packageLock, JSON.stringify({ packages: { [workspace]: { version: '1.7.10' } } }))
  const snapshots = [lock, packageLock].map((file) => [file, readFileSync(file)])
  const release = () => make(['release-build-app-main', `WIPPY_BIN=${wrapper}`, `UI_KIT_WAPP=${stale}`])
  result = release()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(installedVersion(), '1.7.10')
  assert.deepEqual(lines(trace), ['resolved', 'resolved'])
  assert.deepEqual(lines(npmTrace), ['install', 'install', 'ci', 'run'])
  for (const [file, content] of snapshots) assert.deepEqual(readFileSync(file), content, file)

  writeFileSync(packageLock, JSON.stringify({ packages: { [workspace]: { version: '1.7.9' } } }))
  result = release()
  assert.notEqual(result.status, 0)
  assert.ok(result.stderr.includes('must match package-lock.json'), result.stderr)
  assert.deepEqual(lines(npmTrace), ['install', 'install', 'ci', 'run'])

  rmSync(lock)
  result = release()
  assert.notEqual(result.status, 0)
  assert.ok(result.stderr.includes('Application release requires build-inputs/wippy.lock'), result.stderr)
  assert.ok(!existsSync(lock))
})

test('release extra files resolve within their module', () => {
  const config = JSON.parse(read(join(ROOT, 'release-please-config.json')))
  const checked = []
  for (const [module, { 'extra-files': extraFiles = [] }] of Object.entries(config.packages)) {
    for (const extra of extraFiles) {
      if (typeof extra !== 'string' && extra.glob) continue
      const path = typeof extra === 'string' ? extra : extra.path
      // Release Please resolves extra-file paths against the package.
      const target = path.startsWith('/') ? join(ROOT, path) : join(ROOT, module, path)
      assert.ok(isFile(target), `${module}: release updater cannot find ${target}`)
      checked.push(target)
    }
  }
  assert.ok(checked.includes(join(ROOT, 'platform/ui-kit/package/package.json')))
})

// A bare `wippy lint` in a module's harness walks the whole dependency graph. Module jobs lint
// the namespaces their own tree declares through the module's lint target, and pass the job's
// database selection to it; the application job keeps the one lint of the full graph.
test('module jobs lint through the module Makefile and the app job lints everything', () => {
  const jobs = matrix()
  // The plugin template is an application of its own; its Makefile goes to people without this repository's scripts.
  const fullGraph = ['app', 'platform/ui-kit', 'app/templates/plugin']
  const scopedLint = /^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) \$\$\(python3 \.\.\/\.\.\/\.\.\/scripts\/lint_namespaces\.py \.\.\)$/m
  for (const { module, engine, commands } of jobs) {
    if (fullGraph.includes(module) || engine.endsWith('-load')) continue
    const label = `${module} (${engine})`
    const script = commands.split('\n')
    let cwd
    for (const line of script) {
      if (line.startsWith('cd ')) cwd = line
      assert.ok(!(line.startsWith('wippy lint') && cwd === `cd ${module}/test`),
        `${label}: the module harness lint must be scoped to the module`)
    }
    const prefix = `make -C "$source_root/${module}" `
    const calls = script.flatMap((line, index) => {
      if (!line.startsWith(prefix)) return []
      const call = line.slice(prefix.length).match(/^(lint\S*) WIPPY_LINT_ARGS=/)
      return call ? [{ target: call[1], index }] : []
    })
    assert.equal(calls.length, 1, `${label}: the job lints its harness through the module Makefile once`)
    const [{ target, index }] = calls
    const makefile = read(join(ROOT, module, 'Makefile'))
    const expected = ['lint-backend', 'lint-test', 'lint'].find((name) => new RegExp(`^${name}:`, 'm').test(makefile))
    assert.equal(target, expected, label)
    const recipe = makefile.match(new RegExp(`^${target}:[^\\n]*\\n((?:\\t[^\\n]*\\n)*)`, 'm'))
    assert.ok(recipe, `${label}: the Makefile declares ${target}`)
    assert.match(recipe[1], scopedLint, label)
    const root = script.findIndex((line) => line.startsWith('source_root='))
    assert.ok(root >= 0 && root < index, `${label}: source_root is set before the lint call`)
  }
  assert.ok(jobs.some(({ module, commands }) => module === 'app'
    && commands.split('\n').some((line) => line.startsWith('wippy lint'))), 'one job must lint the full dependency graph')
})

test('stateful PostgreSQL jobs allocate and select owned databases', () => {
  const checked = []
  for (const { module, engine, commands } of matrix()) {
    if (!['postgres', 'postgres-load'].includes(engine)) continue
    const harness = join(ROOT, module, 'test/.wippy.yaml')
    if (!isFile(harness) || !/^ {2}pg_database:/m.test(read(harness))) continue
    assert.ok(commands.includes('createdb "$database"'), module)
    assert.ok(commands.includes('trap cleanup_databases EXIT'), module)
    const tracked = [...commands.matchAll(/databases\+=\("\$([a-zA-Z_]\w*)"\)/g)].map((found) => found[1])
    for (const command of commands.split('\n')) {
      if (!command.includes('wippy lint') && !command.includes('wippy test')) continue
      // A worker suite may need its own clean queue. Every command uses a tracked disposable
      // database, including those after the primary harness database.
      const selected = command.match(/--set "vars\.pg_database=\$\{databases\[(\d+)\]\}"/)
      if (selected) {
        assert.ok(Number(selected[1]) < tracked.length, command)
        continue
      }
      const named = command.match(/--set "vars\.pg_database=\$([a-zA-Z_]\w*)"/)
      assert.ok(named, command)
      assert.ok(tracked.includes(named[1]), command)
    }
    checked.push(module)
  }
  assert.ok(checked.length, 'CI must exercise stateful PostgreSQL harnesses')
})

// Runs CI's routing and cleanup without building modules or opening PostgreSQL, and records the
// database selected by each real shell command.
test('automation upgrade and live harnesses use separate databases', (context) => {
  const { commands } = matrix().find((row) => row.module === 'platform/automation' && row.engine === 'postgres')
  const root = temporary(context)
  for (const harness of ['test', 'live-test']) mkdirSync(join(root, 'platform/automation', harness), { recursive: true })
  const tools = join(root, 'tools')
  mkdirSync(tools)
  const helper = join(tools, 'record')
  executable(helper, `#!/usr/bin/env node
const { appendFileSync } = require('node:fs')
const name = require('node:path').basename(process.argv[1])
appendFileSync(process.env.HARNESS_CALLS, JSON.stringify({ name, args: process.argv.slice(2) }) + '\\n')
if (name === 'wippy') console.log('PASSED\\n1 tests')
if (name === 'jq') console.log('0.0.0')
`)
  for (const name of ['createdb', 'dropdb', 'wippy', 'make', 'jq']) symlinkSync(helper, join(tools, name))
  const calls = join(root, 'calls.jsonl')
  succeed('bash', ['-euo', 'pipefail', '-c', commands], {
    cwd: root,
    env: { ...process.env, PATH: prependPath(tools), HARNESS_CALLS: calls, GITHUB_RUN_ID: 'review', GITHUB_RUN_ATTEMPT: '1' },
  })
  const recorded = lines(calls).map((line) => JSON.parse(line))
  const tests = recorded.filter(({ name, args }) => name === 'wippy' && args[0] === 'test')
  assert.equal(tests.length, 2)
  const selected = ({ args }, key) => {
    const argument = args.find((value) => value.startsWith(`${key}=`))
    assert.ok(argument, `${key} is not selected`)
    return argument.slice(key.length + 1)
  }
  const databases = [
    selected(tests[0], 'vars.pg_database'),
    selected(tests[0], 'vars.pg_prepared_upgrade_database'),
    selected(tests[0], 'vars.pg_history_upgrade_database'),
    selected(tests[1], 'vars.pg_database'),
  ]
  assert.equal(new Set(databases).size, 4, 'the live harness must not boot on manually migrated upgrade tables')
  const named = (command) => recorded.filter(({ name }) => name === command).map(({ args }) => args[0]).sort()
  assert.deepEqual(named('createdb'), [...databases].sort())
  assert.deepEqual(named('dropdb'), named('createdb'))
})

test('the automation shell harness removes all owned SQLite files', (context) => {
  for (const status of [0, 1]) {
    const root = temporary(context)
    const scratch = join(root, 'scratch')
    mkdirSync(scratch)
    executable(join(root, 'wippy'), `#!/usr/bin/env node
const { writeFileSync } = require('node:fs')
const path = process.argv.find((value) => value.startsWith('vars.sqlite_path=')).slice('vars.sqlite_path='.length)
for (const suffix of ['', '-wal', '-shm', '.history-upgrade', '.history-upgrade-wal', '.history-upgrade-shm']) {
  writeFileSync(path + suffix, 'fixture')
}
console.log(process.env.TEST_STATUS === '0' ? 'PASSED\\n1 tests' : 'FAILED')
process.exit(Number(process.env.TEST_STATUS))
`)
    const result = run('bash', [join(ROOT, 'platform/automation/test/run-tests.sh')], {
      cwd: root,
      env: { ...process.env, PATH: prependPath(root), TMPDIR: scratch, WIPPY_TEST_ARGS: '', TEST_STATUS: String(status) },
    })
    assert.equal(result.status, status, result.stdout + result.stderr)
    assert.deepEqual(readdirSync(scratch), [], 'the harness retains an owned database or WAL')
  }
})

// Public checkouts and packaged frozen sources contain the same product roots.
function workspaceConfigs() {
  const paths = []
  const walk = (directory) => {
    for (const item of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, item.name)
      if (item.isDirectory() && !['.git', '.wippy', 'node_modules'].includes(item.name)) walk(path)
      else if (item.isFile() && ['.wippy.yaml', 'wippy.yaml'].includes(item.name)) paths.push(path)
    }
  }
  for (const name of ['app', 'core', 'platform']) walk(join(ROOT, name))
  const buildConfig = join(ROOT, 'build-inputs/.wippy.yaml')
  if (lstatSync(buildConfig, { throwIfNoEntry: false })?.isFile()) paths.push(buildConfig)
  return paths.sort()
}

test('workspace replacements resolve from public sources', () => {
  const checked = []
  for (const config of workspaceConfigs()) {
    const workspace = read(config).match(/^workspace:\n {2}replacements:\n((?:[ \t]+[^\n]*\n|\n)*)/m)
    if (!workspace) continue
    for (const [, target] of workspace[1].matchAll(/^ {4}[^#\s][^:\n]*: (.+)$/gm)) {
      const directory = resolve(dirname(config), target.trim().replace(/^["']+|["']+$/g, ''))
      assert.ok(isDirectory(directory), `${relative(ROOT, config)}: replacement ${target} must resolve from public sources`)
      checked.push(directory)
    }
  }
  assert.ok(checked.length, 'Harness configurations must exercise local source replacements')
})
