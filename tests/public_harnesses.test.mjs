// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Native harnesses resolve public inputs and own their CI databases. */

import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { withPreparedArtifact } from '../scripts/release_artifacts.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function dedent(text) {
  const lines = text.split('\n')
  const nonEmpty = lines.filter(l => l.trim().length > 0)
  const indent = nonEmpty.reduce((min, l) => Math.min(min, /^ */.exec(l)[0].length), Infinity)
  return lines.map(l => l.slice(Math.min(indent, l.length))).join('\n')
}

function publicWorkspaceConfigs(root) {
  const paths = []
  for (const name of ['app', 'core', 'platform']) {
    const visit = (dir) => {
      const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
      for (const entry of entries) {
        const full = path.join(dir, entry.name)
        const lst = fs.lstatSync(full)
        if (lst.isSymbolicLink()) continue
        if (lst.isDirectory()) {
          if (entry.name !== '.git' && entry.name !== '.wippy' && entry.name !== 'node_modules') visit(full)
        } else if (lst.isFile() && (entry.name === '.wippy.yaml' || entry.name === 'wippy.yaml')) {
          paths.push(path.relative(root, full).split(path.sep).join('/'))
        }
      }
    }
    visit(path.join(root, name))
  }
  const buildConfig = path.join(root, 'build-inputs/.wippy.yaml')
  try {
    if (!fs.lstatSync(buildConfig).isSymbolicLink() && fs.statSync(buildConfig).isFile()) {
      paths.push('build-inputs/.wippy.yaml')
    }
  } catch { /* absent */ }
  return paths.sort()
}

function copyTreeFiltered(src, dest, skip) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    if (entry.isDirectory()) copyTreeFiltered(s, d, skip)
    else if (entry.isFile()) fs.copyFileSync(s, d)
  }
}

function which(cmd) {
  const result = spawnSync('sh', ['-c', `command -v "$1"`, '_', cmd], { encoding: 'utf8' })
  return result.status === 0 ? result.stdout.trim() : null
}

test('ci and release use the supported runtime for every gate', () => {
  for (const name of ['ci.yml', 'release.yml']) {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows', name), 'utf8')
    const setups = [...workflow.matchAll(/uses: kicksideai\/\.github\/actions\/setup-wippy@[^\n]+\n([\s\S]*?)(?=\n    -|$)/g)].map(m => m[1])
    assert.ok(setups.length > 0, `${name} must install the supported runtime`)
    for (const setup of setups) {
      assert.match(setup, /^        version: 0\.3\.79a$/m, `${name}: ${setup}`)
    }
  }
})

test('ci materializes ui kit from the checkout', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8')
  const step = /    - name: Prepare UI Kit build input\n      run: \|\n([\s\S]*?)(?=    - name:)/.exec(workflow)
  assert.ok(step, 'frontend gates must use the UI Kit source under test')
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ui-kit-ci-'))
  try {
    fs.mkdirSync(path.join(root, 'scripts'))
    fs.copyFileSync(path.join(ROOT, 'scripts/release_artifacts.mjs'), path.join(root, 'scripts/release_artifacts.mjs'))
    copyTreeFiltered(path.join(ROOT, 'platform/ui-kit'), path.join(root, 'platform/ui-kit'), new Set(['node_modules', '.wippy']))
    fs.mkdirSync(path.join(root, '.github'))
    for (const p of ['.github/modules.json', '.release-please-manifest.json']) {
      fs.copyFileSync(path.join(ROOT, p), path.join(root, p))
    }
    const envFile = path.join(root, 'github-env')
    fs.writeFileSync(envFile, '')
    execFileSync('bash', ['-euo', 'pipefail', '-c', dedent(step[1])], {
      cwd: root,
      env: { ...process.env, GITHUB_ENV: envFile },
      encoding: 'utf8',
      timeout: 30_000,
    })
    const artifact = fs.readFileSync(envFile, 'utf8').trim().replace(/^UI_KIT_WAPP=/, '')
    assert.equal(fs.statSync(artifact).isFile(), true)
    const consumer = path.join(root, 'consumer')
    execFileSync('wippy', ['artifacts', 'materialize', artifact, 'kickside.ui_kit:package_fs', '--root', consumer], {
      cwd: root,
      encoding: 'utf8',
      timeout: 30_000,
    })
    for (const name of ['useComponentDeletion.ts', 'ComponentDeletion.vue']) {
      assert.deepEqual(
        fs.readFileSync(path.join(consumer, 'npm/@kickside/ui-kit', name)),
        fs.readFileSync(path.join(ROOT, 'platform/ui-kit/package', name)),
      )
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('root make test runs each package test script', () => {
  for (const [mod, directory] of [['workflows', 'platform/workflows/ui'], ['app-main', 'app/frontend/applications/main']]) {
    const result = spawnSync('make', ['--no-print-directory', '-n', 'test', `MOD=${mod}`], { cwd: ROOT, encoding: 'utf8' })
    assert.equal(result.status, 0, result.stderr)
    assert.ok(result.stdout.includes(`cd ${directory} &&`))
    assert.ok(result.stdout.includes('npm test'))
  }
})

test('ui kit materializes the locked archive', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ui kit '))
  try {
    fs.copyFileSync(path.join(ROOT, 'Makefile'), path.join(root, 'Makefile'))
    fs.mkdirSync(path.join(root, 'scripts'))
    fs.copyFileSync(path.join(ROOT, 'scripts/wire-ui-kit.mjs'), path.join(root, 'scripts/wire-ui-kit.mjs'))
    const consumer = path.join(root, 'app/frontend/applications/main')
    fs.mkdirSync(consumer, { recursive: true })
    fs.writeFileSync(path.join(consumer, 'package.json'), JSON.stringify({
      workspaces: ['./.wippy/npm/@*/*'],
      dependencies: { '@kickside/ui-kit': '*' },
    }))
    const vendor = path.join(root, 'build-inputs/.wippy/vendor/kickside')
    fs.mkdirSync(vendor, { recursive: true })
    const locked = path.join(vendor, 'ui-kit-1.7.10.wapp')
    const stale = path.join(vendor, 'ui-kit-1.7.9.wapp')
    const source = path.join(root, 'platform/ui-kit')
    copyTreeFiltered(path.join(ROOT, 'platform/ui-kit'), source, new Set(['node_modules', '.wippy']))
    const wippy = which('wippy')
    assert.ok(wippy)
    const mod = { name: 'kickside/ui-kit', path: 'platform/ui-kit', embed: ['kickside.ui_kit:package_fs'] }
    const pkgPath = path.join(source, 'package/package.json')
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
    for (const [version, archive] of [['1.7.9', stale], ['1.7.10', locked]]) {
      fs.writeFileSync(pkgPath, JSON.stringify({ ...pkg, version }))
      withPreparedArtifact(root, { ...mod, version }, wippy, (artifact) => {
        fs.copyFileSync(artifact, archive)
      })
    }
    const lock = path.join(root, 'build-inputs/wippy.lock')
    const lockedHash = createHash('sha256').update(fs.readFileSync(locked)).digest('hex')
    fs.writeFileSync(lock, `modules:\n  - version: "1.7.10"\n    hash: ${lockedHash}\n    name: "kickside/ui-kit"\ndirectories: {src: src, modules: .wippy}\n`)
    fs.mkdirSync(path.join(root, 'build-inputs/src'))
    const wrapper = path.join(root, 'wippy-fixture')
    fs.writeFileSync(wrapper, '#!/bin/sh\ncase "$1" in\nupdate) echo resolved >> "$UI_KIT_TEST_TRACE"; exit 0 ;;\ninstall) test -z "$UI_KIT_TEST_FAIL_INSTALL" || exit 1 ;;\nesac\nexec "$UI_KIT_TEST_WIPPY" "$@"\n', { mode: 0o755 })
    const npm = path.join(root, 'npm')
    fs.writeFileSync(npm, '#!/bin/sh\nprintf "%s\\n" "$1" >> "$UI_KIT_TEST_NPM_TRACE"\n', { mode: 0o755 })
    const trace = path.join(root, 'materialized')
    const npmTrace = path.join(root, 'npm-commands')
    const env = {
      ...process.env,
      PATH: `${root}${path.delimiter}${process.env.PATH}`,
      UI_KIT_TEST_TRACE: trace,
      UI_KIT_TEST_WIPPY: wippy,
      UI_KIT_TEST_NPM_TRACE: npmTrace,
    }
    const materialize = (override = '', failInstall = false) => spawnSync(
      'make', ['ui-kit', 'MOD=app-main', `WIPPY_BIN=${wrapper}`, `UI_KIT_WAPP=${override}`],
      { cwd: root, env: { ...env, UI_KIT_TEST_FAIL_INSTALL: failInstall ? '1' : '' }, encoding: 'utf8', timeout: 30_000 },
    )
    const installed = path.join(consumer, '.wippy/npm/@kickside/ui-kit/package.json')
    assert.equal(materialize().status, 0)
    assert.equal(JSON.parse(fs.readFileSync(installed, 'utf8')).version, '1.7.10')
    assert.equal(fs.existsSync(stale), true)
    assert.notEqual(materialize('', true).status, 0)
    assert.equal(JSON.parse(fs.readFileSync(installed, 'utf8')).version, '1.7.10')
    assert.equal(materialize(stale).status, 0)
    assert.equal(JSON.parse(fs.readFileSync(installed, 'utf8')).version, '1.7.9')
    assert.deepEqual(fs.readFileSync(trace, 'utf8').trim().split('\n'), ['resolved', 'resolved'])

    const pkgLock = path.join(consumer, 'package-lock.json')
    const workspace = '.wippy/npm/@kickside/ui-kit'
    fs.writeFileSync(pkgLock, JSON.stringify({ packages: { [workspace]: { version: '1.7.10' } } }))
    const snapLock = fs.readFileSync(lock)
    const snapPkgLock = fs.readFileSync(pkgLock)
    const release = ['release-build-app-main', `WIPPY_BIN=${wrapper}`, `UI_KIT_WAPP=${stale}`]
    const relRes = spawnSync('make', release, { cwd: root, env, encoding: 'utf8', timeout: 30_000 })
    assert.equal(relRes.status, 0, relRes.stderr)
    assert.equal(JSON.parse(fs.readFileSync(installed, 'utf8')).version, '1.7.10')
    assert.deepEqual(fs.readFileSync(trace, 'utf8').trim().split('\n'), ['resolved', 'resolved'])
    assert.deepEqual(fs.readFileSync(npmTrace, 'utf8').trim().split('\n'), ['install', 'install', 'ci', 'run'])
    assert.deepEqual(fs.readFileSync(lock), snapLock)
    assert.deepEqual(fs.readFileSync(pkgLock), snapPkgLock)

    fs.writeFileSync(pkgLock, JSON.stringify({ packages: { [workspace]: { version: '1.7.9' } } }))
    const mismatch = spawnSync('make', release, { cwd: root, env, encoding: 'utf8', timeout: 30_000 })
    assert.notEqual(mismatch.status, 0)
    assert.ok(mismatch.stderr.includes('must match package-lock.json'))
    assert.deepEqual(fs.readFileSync(npmTrace, 'utf8').trim().split('\n'), ['install', 'install', 'ci', 'run'])

    fs.unlinkSync(lock)
    const missing = spawnSync('make', release, { cwd: root, env, encoding: 'utf8', timeout: 30_000 })
    assert.notEqual(missing.status, 0)
    assert.ok(missing.stderr.includes('Application release requires build-inputs/wippy.lock'))
    assert.equal(fs.existsSync(lock), false)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('release extra files resolve within their module', () => {
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'release-please-config.json'), 'utf8'))
  const checked = []
  for (const [mod, pkg] of Object.entries(config.packages)) {
    for (const extra of pkg['extra-files'] || []) {
      const p = typeof extra === 'string' ? extra : extra.path
      if (typeof extra === 'object' && extra.glob) continue
      const target = p.startsWith('/') ? path.join(ROOT, p.slice(1)) : path.join(ROOT, mod, p)
      assert.equal(fs.existsSync(target) && fs.statSync(target).isFile(), true, `release updater cannot find ${target}`)
      checked.push(target)
    }
  }
  assert.ok(checked.includes(path.join(ROOT, 'platform/ui-kit/package/package.json')))
})

test('module jobs lint through the module makefile and the app job lints everything', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
  const fullGraph = new Set(['app', 'platform/ui-kit', 'app/templates/plugin'])
  const scopedLint = /^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) \$\$\(node \.\.\/\.\.\/\.\.\/scripts\/lint_namespaces\.mjs \.\.\)$/m
  for (const row of jobs) {
    const mod = row.module
    if (fullGraph.has(mod) || row.engine.endsWith('-load')) continue
    const lines = row.commands.split(/\r?\n/)
    const ownHarness = `cd ${mod}/test`
    let cwd = null
    for (const line of lines) {
      if (line.startsWith('cd ')) cwd = line
      assert.equal(line.startsWith('wippy lint') && cwd === ownHarness, false, `${mod}: module harness lint must be scoped`)
    }
    const reCall = new RegExp(`^make -C "\\$source_root/${mod.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" (lint\\S*) WIPPY_LINT_ARGS=`)
    const calls = lines.map(l => reCall.exec(l)).filter(Boolean)
    assert.equal(calls.length, 1, `${mod}: lints once through Makefile`)
    const target = calls[0][1]
    const makefile = fs.readFileSync(path.join(ROOT, mod, 'Makefile'), 'utf8')
    const expected = ['lint-backend', 'lint-test', 'lint'].find(name => new RegExp(`^${name}:`, 'm').test(makefile))
    assert.equal(target, expected, mod)
    const recipe = new RegExp(`^${target}:[^\\n]*\\n((?:\\t[^\\n]*\\n)*)`, 'm').exec(makefile)[1]
    assert.match(recipe, scopedLint, mod)
    assert.ok(lines.findIndex(l => l.startsWith('source_root=')) < lines.findIndex(l => l.startsWith(`make -C "$source_root/${mod}" ${target}`)))
  }
  assert.ok(jobs.some(row => row.module === 'app' && row.commands.split(/\r?\n/).some(l => l.startsWith('wippy lint'))))
})

test('stateful postgres jobs allocate and select owned databases', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
  const checked = []
  for (const row of jobs) {
    if (row.engine !== 'postgres' && row.engine !== 'postgres-load') continue
    const harness = path.join(ROOT, row.module, 'test/.wippy.yaml')
    if (!fs.existsSync(harness) || !/^  pg_database:/m.test(fs.readFileSync(harness, 'utf8'))) continue
    const job = row.commands
    assert.ok(job.includes('createdb "$database"'))
    assert.ok(job.includes('trap cleanup_databases EXIT'))
    const tracked = [...job.matchAll(/databases\+=\("\$([a-zA-Z_]\w*)"\)/g)].map(m => m[1])
    for (const command of job.split(/\r?\n/)) {
      if (command.includes('wippy lint') || command.includes('wippy test')) {
        const selected = /--set "vars\.pg_database=\$\{databases\[(\d+)\]\}"/.exec(command)
        if (selected) {
          assert.ok(Number.parseInt(selected[1], 10) < tracked.length, command)
        } else {
          const named = /--set "vars\.pg_database=\$([a-zA-Z_]\w*)"/.exec(command)
          assert.ok(named && tracked.includes(named[1]), command)
        }
      }
    }
    checked.push(row.module)
  }
  assert.ok(checked.length > 0)
})

test('automation upgrade and live harnesses use separate databases', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
  const commands = jobs.find(row => row.module === 'platform/automation' && row.engine === 'postgres').commands
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'auto-db-'))
  try {
    for (const harness of ['test', 'live-test']) {
      fs.mkdirSync(path.join(root, 'platform/automation', harness), { recursive: true })
    }
    const tools = path.join(root, 'tools')
    fs.mkdirSync(tools)
    const helper = path.join(tools, 'record')
    fs.writeFileSync(
      helper,
      `#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
const name = path.basename(process.argv[1])
fs.appendFileSync(process.env.HARNESS_CALLS, JSON.stringify({ name, args: process.argv.slice(2), cwd: process.cwd() }) + '\\n')
if (name === 'wippy') console.log('PASSED\\n1 tests')
if (name === 'jq') console.log('0.0.0')
`,
      { mode: 0o755 },
    )
    for (const name of ['createdb', 'dropdb', 'wippy', 'make', 'jq']) {
      fs.symlinkSync(helper, path.join(tools, name))
    }
    const calls = path.join(root, 'calls.jsonl')
    execFileSync('bash', ['-euo', 'pipefail', '-c', commands], {
      cwd: root,
      env: { ...process.env, PATH: `${tools}${path.delimiter}${process.env.PATH}`, HARNESS_CALLS: calls, GITHUB_RUN_ID: 'review', GITHUB_RUN_ATTEMPT: '1' },
      encoding: 'utf8',
      timeout: 20_000,
    })
    const recorded = fs.readFileSync(calls, 'utf8').trim().split('\n').map(l => JSON.parse(l))
    const tests = recorded.filter(c => c.name === 'wippy' && c.args[0] === 'test')
    assert.equal(tests.length, 2)
    const selected = (call, key) => call.args.find(a => a.startsWith(`${key}=`)).split('=', 2)[1]
    const main = selected(tests[0], 'vars.pg_database')
    const upgrade = selected(tests[0], 'vars.pg_prepared_upgrade_database')
    const history = selected(tests[0], 'vars.pg_history_upgrade_database')
    const live = selected(tests[1], 'vars.pg_database')
    assert.equal(new Set([main, upgrade, history, live]).size, 4)
    const created = recorded.filter(c => c.name === 'createdb').map(c => c.args[0]).sort()
    const dropped = recorded.filter(c => c.name === 'dropdb').map(c => c.args[0]).sort()
    assert.deepEqual(created, [main, upgrade, history, live].sort())
    assert.deepEqual(dropped, created)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('automation shell harness removes all owned sqlite files', () => {
  for (const status of [0, 1]) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'auto-sqlite-'))
    try {
      const scratch = path.join(root, 'scratch')
      fs.mkdirSync(scratch)
      const binary = path.join(root, 'wippy')
      fs.writeFileSync(
        binary,
        `#!/usr/bin/env node
import fs from 'node:fs'
const arg = process.argv.find(a => a.startsWith('vars.sqlite_path='))
const p = arg.slice('vars.sqlite_path='.length)
for (const s of ['', '-wal', '-shm', '.history-upgrade', '.history-upgrade-wal', '.history-upgrade-shm']) fs.writeFileSync(p + s, 'fixture')
console.log(process.env.TEST_STATUS === '0' ? 'PASSED\\n1 tests' : 'FAILED')
process.exit(Number.parseInt(process.env.TEST_STATUS, 10))
`,
        { mode: 0o755 },
      )
      const result = spawnSync('bash', [path.join(ROOT, 'platform/automation/test/run-tests.sh')], {
        cwd: root,
        encoding: 'utf8',
        timeout: 20_000,
        env: { ...process.env, PATH: `${root}${path.delimiter}${process.env.PATH}`, TMPDIR: scratch, WIPPY_TEST_ARGS: '', TEST_STATUS: String(status) },
      })
      assert.equal(result.status, status, `${result.stdout}${result.stderr}`)
      assert.deepEqual(fs.readdirSync(scratch), [])
    } finally {
      fs.rmSync(root, { recursive: true, force: true })
    }
  }
})

test('workspace replacements resolve from public sources', () => {
  const paths = publicWorkspaceConfigs(ROOT)
  const checked = []
  for (const p of paths) {
    const configPath = path.join(ROOT, p)
    const ws = /^workspace:\n  replacements:\n((?:[ \t]+[^\n]*\n|\n)*)/m.exec(fs.readFileSync(configPath, 'utf8'))
    if (!ws) continue
    for (const match of ws[1].matchAll(/^    [^#\s][^:]*: (.+)$/gm)) {
      const target = match[1].trim().replace(/^["']|["']$/g, '')
      const dir = path.join(path.dirname(configPath), target)
      assert.equal(fs.existsSync(dir) && fs.statSync(dir).isDirectory(), true, `${p}: ${target}`)
      checked.push(dir)
    }
  }
  assert.ok(checked.length > 0)
})
