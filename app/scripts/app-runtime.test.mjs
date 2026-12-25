// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync, spawn } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = resolve(APP, '..')
const WIPPY = process.env.WIPPY || 'wippy'

function makeScratch(prefix) {
  const base = join(ROOT, '.scratch')
  mkdirSync(base, { recursive: true })
  return mkdtempSync(join(base, prefix))
}

function reservePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer()
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      const port = typeof address === 'object' && address ? address.port : 0
      server.close(err => err ? reject(err) : resolvePort(port))
    })
    server.on('error', reject)
  })
}

async function waitForExit(child, timeoutMs) {
  if (child.exitCode !== null || child.signalCode !== null) return child.exitCode
  return await new Promise((resolveExit, reject) => {
    const timer = setTimeout(() => reject(new Error(`process did not exit within ${timeoutMs}ms`)), timeoutMs)
    child.once('exit', code => {
      clearTimeout(timer)
      resolveExit(code)
    })
  })
}

async function startBootFixture(t, { failure }) {
  const root = makeScratch('boot-readiness-')
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const source = join(root, 'src')
  mkdirSync(source, { recursive: true })
  cpSync(join(APP, 'src/app/health'), join(source, 'health'), { recursive: true })
  writeFileSync(join(root, 'wippy.lock'), 'directories:\n  src: ./src\n  modules: .wippy\n')
  writeFileSync(join(root, 'wippy.yaml'), 'version: "1.0"\nshutdown:\n  timeout: 5s\n')
  const port = await reservePort()
  const address = `127.0.0.1:${port}`
  writeFileSync(join(source, '_index.yaml'), [
    'version: "1.0"',
    'namespace: app',
    'entries:',
    '  - name: db',
    '    kind: db.sql.sqlite',
    '    file: ":memory:"',
    '  - name: workers',
    '    kind: process.host',
    '    host:',
    '      workers: 2',
    '    lifecycle:',
    '      auto_start: true',
    '  - name: gateway',
    '    kind: http.service',
    `    addr: ${address}`,
    '    lifecycle:',
    '      auto_start: true',
    '  - name: api.public',
    '    kind: http.router',
    '    meta:',
    '      server: app:gateway',
    '    prefix: /api/public',
    '',
  ].join('\n'))
  const query = failure ? 'SELECT missing_column FROM readiness_fixture' : 'SELECT 1'
  const lua = [
    'local sql = require("sql")',
    'local time = require("time")',
    'return { main = function()',
    '    time.sleep("250ms")',
    '    local db, err = sql.get("app:db")',
    '    if err then error(tostring(err)) end',
    '    local _, create_err = db:execute("CREATE TABLE readiness_fixture (id INTEGER PRIMARY KEY)")',
    '    if create_err then db:release(); error(tostring(create_err)) end',
    `    local _, query_err = db:query(${JSON.stringify(query)})`,
    '    db:release()',
    '    if query_err then',
    '        print("INITIALIZATION_FAILED: " .. tostring(query_err))',
    '        return nil, tostring(query_err)',
    '    end',
    '    print("INITIALIZATION_SUCCEEDED")',
    'end }',
    '',
  ].join('\n')
  writeFileSync(join(source, 'boot.yaml'), [
    'version: "1.0"',
    'namespace: wippy.bootloader',
    'entries:',
    '  - name: bootloader',
    '    kind: process.lua',
    '    method: main',
    '    modules: [sql, time]',
    '    source: |',
    ...lua.split('\n').map(line => `      ${line}`),
    '  - name: bootloader.service',
    '    kind: process.service',
    '    process: wippy.bootloader:bootloader',
    '    host: app:workers',
    '    lifecycle:',
    '      auto_start: true',
    '      startup: complete',
    '      requires: [app:db]',
    '      security:',
    '        actor:',
    '          id: wippy.bootloader:bootloader',
    '        policies: [app.health:db_access]',
    '',
  ].join('\n'))

  const tempDir = join(root, 'tmp')
  mkdirSync(tempDir, { recursive: true })
  const child = spawn(WIPPY, ['run', '-c'], {
    cwd: root,
    env: { ...process.env, TMPDIR: tempDir },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  child.stdout.on('data', chunk => { output += chunk.toString('utf8') })
  child.stderr.on('data', chunk => { output += chunk.toString('utf8') })
  t.after(() => {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
  })

  const marker = failure ? 'INITIALIZATION_FAILED:' : 'INITIALIZATION_SUCCEEDED'
  const deadline = Date.now() + 15000
  while (!output.includes(marker)) {
    assert.equal(child.exitCode, null, `runtime exited before ${marker}: ${output}`)
    assert.ok(Date.now() < deadline, `runtime did not reach ${marker}: ${output}`)
    await new Promise(r => setTimeout(r, 50))
  }
  return { child, url: `http://${address}/api/public/health`, getOutput: () => output }
}

test('wippy update follows a workspace replacement declared version', (t) => {
  const root = makeScratch('replacement-version-')
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const source = join(root, 'module')
  const host = join(root, 'host')
  const tempDir = join(root, 'tmp')
  mkdirSync(source, { recursive: true })
  mkdirSync(host, { recursive: true })
  mkdirSync(tempDir, { recursive: true })
  writeFileSync(join(source, '_index.yaml'), [
    'version: "1.0"',
    'namespace: example.module',
    'entries:',
    '  - name: definition',
    '    kind: ns.definition',
    '',
  ].join('\n'))
  writeFileSync(join(host, '_index.yaml'), [
    'version: "1.0"',
    'namespace: app',
    'entries:',
    '  - name: module',
    '    kind: ns.dependency',
    '    component: example/module',
    '    version: "*"',
    '',
  ].join('\n'))
  writeFileSync(join(host, '.wippy.yaml'), [
    'version: "1.0"',
    'workspace:',
    '  replacements:',
    `    example/module: ${JSON.stringify(source)}`,
    '',
  ].join('\n'))
  for (const version of ['1.0.0', '2.0.0']) {
    writeFileSync(join(source, 'wippy.yaml'), [
      'organization: example',
      'module: module',
      `version: "${version}"`,
      '',
    ].join('\n'))
    execFileSync(WIPPY, ['update', '--src-dir', '.'], {
      cwd: host,
      env: { ...process.env, TMPDIR: tempDir },
      encoding: 'utf8',
      stdio: 'pipe',
      timeout: 60000,
    })
    const lock = readFileSync(join(host, 'wippy.lock'), 'utf8')
    assert.ok(existsSync(join(host, 'wippy.lock')))
    const match = lock.match(/name:\s*example\/module[\s\S]*?version:\s*['"]?([0-9]+\.[0-9]+\.[0-9]+)['"]?/)
    assert.ok(match, `missing example/module version in wippy.lock:\n${lock}`)
    assert.equal(match[1], version)
  }
})

test('server exits with status 1 when startup bootloader initialization fails', async (t) => {
  const fixture = await startBootFixture(t, { failure: true })
  const code = await waitForExit(fixture.child, 5000)
  assert.equal(code, 1, fixture.getOutput())
})

test('health endpoint reports healthy after init and fails closed on init failure', async (t) => {
  const okFixture = await startBootFixture(t, { failure: false })
  const okRes = await fetch(okFixture.url)
  assert.equal(okRes.status, 200)
  assert.deepEqual(await okRes.json(), { status: 'healthy' })
  okFixture.child.kill('SIGTERM')
  await waitForExit(okFixture.child, 5000)

  const failFixture = await startBootFixture(t, { failure: true })
  if (failFixture.child.exitCode !== null) {
    assert.equal(failFixture.child.exitCode, 1, failFixture.getOutput())
    return
  }
  try {
    const res = await fetch(failFixture.url)
    assert.equal(res.status, 503)
    assert.deepEqual(await res.json(), { status: 'unhealthy' })
  } catch {
    const code = await waitForExit(failFixture.child, 5000)
    assert.equal(code, 1, failFixture.getOutput())
  }
})

test('wippy pack produces identical digests when packing the same module tree twice', (t) => {
  const root = makeScratch('pack-digest-')
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const modDir = join(root, 'mod')
  const assetPath = join(modDir, 'static/index.html')
  const tempDir = join(root, 'tmp')
  mkdirSync(join(modDir, 'static'), { recursive: true })
  mkdirSync(join(root, 'empty'), { recursive: true })
  mkdirSync(tempDir, { recursive: true })
  writeFileSync(join(modDir, 'wippy.yaml'), 'organization: example\nmodule: pack-digest\nversion: "1.0.0"\n')
  writeFileSync(assetPath, '<!doctype html><div id="app"></div>\n')
  writeFileSync(join(modDir, '_index.yaml'), [
    'version: "1.0"',
    'namespace: example.pack_digest',
    'entries:',
    '  - name: definition',
    '    kind: ns.definition',
    '  - name: assets',
    '    kind: fs.directory',
    '    directory: ./static',
    '',
  ].join('\n'))
  const lockPath = join(root, 'wippy.lock')
  const configPath = join(root, '.wippy.yaml')
  writeFileSync(lockPath, JSON.stringify({
    directories: { src: 'empty', modules: '.wippy' },
    modules: [{ name: 'example/pack-digest', version: '1.0.0' }],
  }))
  writeFileSync(configPath, JSON.stringify({
    version: '1.0',
    workspace: { replacements: { 'example/pack-digest': modDir } },
  }))
  const pack = (name) => {
    const out = join(root, name)
    execFileSync(WIPPY, [
      'pack', '--lock-file', lockPath, '--config', configPath,
      '--module', 'example/pack-digest', '--embed', 'example.pack_digest:assets', out,
    ], { cwd: root, env: { ...process.env, TMPDIR: tempDir }, stdio: 'pipe', timeout: 60000 })
    return createHash('sha256').update(readFileSync(out)).digest('hex')
  }

  utimesSync(assetPath, new Date('2025-01-01T00:00:00Z'), new Date('2025-01-01T00:00:00Z'))
  const first = pack('first.wapp')
  utimesSync(assetPath, new Date('2026-06-15T12:34:56Z'), new Date('2026-06-15T12:34:56Z'))
  const second = pack('second.wapp')
  assert.equal(second, first, 'packing the same module tree twice must produce the same digest')

  writeFileSync(assetPath, '<!doctype html><div id="app">changed</div>\n')
  const modified = pack('modified.wapp')
  assert.notEqual(modified, first, 'changing an embedded file must change the packed digest')
})

test('meta.depends_on on app:db, app:processes, and app:gateway fails closed before starting them when instance_check fails', async (t) => {
  const root = makeScratch('instance-gate-meta-')
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const source = join(root, 'src')
  const tempDir = join(root, 'tmp')
  const dbPath = join(root, 'gated.db')
  mkdirSync(source, { recursive: true })
  mkdirSync(tempDir, { recursive: true })
  writeFileSync(join(root, 'wippy.lock'), 'directories:\n  src: ./src\n  modules: .wippy\n')
  writeFileSync(join(root, 'wippy.yaml'), 'version: "1.0"\nshutdown:\n  timeout: 5s\n')
  const port = await reservePort()
  const address = `127.0.0.1:${port}`

  writeFileSync(join(source, '_index.yaml'), [
    'version: "1.0"',
    'namespace: app',
    'entries:',
    '  - name: db',
    '    kind: db.sql.sqlite',
    `    file: ${JSON.stringify(dbPath)}`,
    '    meta:',
    '      depends_on:',
    '        - kickside.users:instance_check.service',
    '    lifecycle:',
    '      auto_start: true',
    '  - name: processes',
    '    kind: process.host',
    '    meta:',
    '      depends_on:',
    '        - kickside.users:instance_check.service',
    '    host:',
    '      workers: 2',
    '    lifecycle:',
    '      auto_start: true',
    '  - name: gateway',
    '    kind: http.service',
    `    addr: ${address}`,
    '    meta:',
    '      depends_on:',
    '        - kickside.users:instance_check.service',
    '    lifecycle:',
    '      auto_start: true',
    '',
  ].join('\n'))

  writeFileSync(join(source, 'gate.yaml'), [
    'version: "1.0"',
    'namespace: kickside.users',
    'entries:',
    '  - name: instance_host',
    '    kind: process.host',
    '    lifecycle:',
    '      auto_start: true',
    '  - name: instance_check_process',
    '    kind: process.lua',
    '    method: main',
    '    source: |',
    '      return { main = function()',
    '        return nil, errors.new({ kind = errors.ALREADY_EXISTS, message = "already running on data folder" })',
    '      end }',
    '  - name: instance_check.service',
    '    kind: process.service',
    '    process: kickside.users:instance_check_process',
    '    host: kickside.users:instance_host',
    '    lifecycle:',
    '      auto_start: true',
    '      startup: complete',
    '',
  ].join('\n'))

  const child = spawn(WIPPY, ['run', '-c'], {
    cwd: root,
    env: { ...process.env, TMPDIR: tempDir },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  child.stdout.on('data', chunk => { output += chunk.toString('utf8') })
  child.stderr.on('data', chunk => { output += chunk.toString('utf8') })
  t.after(() => {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
  })

  const code = await waitForExit(child, 15000)
  assert.equal(code, 1, `expected fail-closed exit 1, got ${code}:\n${output}`)
  assert.ok(
    output.includes('boot gate "kickside.users:instance_check.service" failed'),
    `expected instance_check boot gate failure:\n${output}`,
  )
  const startLines = output.split('\n').filter(line => line.includes('starting service'))
  for (const serviceId of ['app:db', 'app:processes', 'app:gateway']) {
    assert.ok(
      !startLines.some(line => line.includes(`"${serviceId}"`)),
      `${serviceId} must not start when instance_check fails:\n${output}`,
    )
    assert.ok(
      !output.includes(`service ${serviceId} is running`),
      `${serviceId} must not run when instance_check fails:\n${output}`,
    )
  }
})
