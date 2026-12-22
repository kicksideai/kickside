// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { randomBytes } from 'node:crypto'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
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

function replaceInTree(dir, replacements) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      replaceInTree(full, replacements)
      continue
    }
    let text = readFileSync(full, 'utf8')
    let changed = false
    for (const [from, to] of replacements) {
      if (text.includes(from)) {
        text = text.replaceAll(from, to)
        changed = true
      }
    }
    if (changed) writeFileSync(full, text)
  }
}

test('renamed plugin template preserves host root lock and enforces /starter/status policies', async (t) => {
  const root = makeScratch('generated-plugin-')
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const tempDir = join(root, 'tmp')
  const pluginDir = join(root, 'generated-member-plugin')
  const rootDir = join(root, 'root-mod')
  const hostDir = join(root, 'host')
  const hostSrc = join(hostDir, 'src')
  mkdirSync(tempDir, { recursive: true })
  mkdirSync(join(pluginDir, 'static'), { recursive: true })
  mkdirSync(rootDir, { recursive: true })
  mkdirSync(hostSrc, { recursive: true })
  writeFileSync(join(rootDir, 'wippy.yaml'), 'organization: example\nmodule: root\nversion: "1.0.0"\n')
  writeFileSync(join(rootDir, '_index.yaml'), [
    'version: "1.0"',
    'namespace: example.root',
    'entries:',
    '  - name: definition',
    '    kind: ns.definition',
    '  - name: plugin',
    '    kind: ns.dependency',
    '    component: northwind/member-plugin',
    '    version: "*"',
    '',
  ].join('\n'))

  const template = join(APP, 'templates/plugin')
  cpSync(join(template, 'src'), join(pluginDir, 'src'), { recursive: true })
  const manifest = readFileSync(join(template, 'wippy.yaml'), 'utf8')
    .replace(/^organization:.*$/m, 'organization: northwind')
    .replace(/^module:.*$/m, 'module: member-plugin')
  writeFileSync(join(pluginDir, 'wippy.yaml'), manifest)
  replaceInTree(join(pluginDir, 'src'), [
    ['acme.starter', 'northwind.member_plugin'],
    ['acme/starter', 'northwind/member-plugin'],
  ])

  const port = await reservePort()
  const address = `127.0.0.1:${port}`
  writeFileSync(join(hostDir, 'wippy.yaml'), 'version: "1.0"\nshutdown:\n  timeout: 5s\n')
  writeFileSync(join(hostDir, '.wippy.yaml'), [
    'version: "1.0"',
    'registry:',
    '  dispatch_internal_kinds: [registry.entry, ns.requirement, ns.dependency, ns.definition, security.scope]',
    'workspace:',
    '  replacements:',
    `    example/root: ${JSON.stringify(rootDir)}`,
    `    kickside/contract: ${JSON.stringify(join(ROOT, 'core/contract'))}`,
    `    northwind/member-plugin: ${JSON.stringify(pluginDir)}`,
    '',
  ].join('\n'))
  writeFileSync(join(hostDir, 'wippy.lock'), [
    'directories:',
    '  src: ./src',
    '  modules: .wippy',
    'modules:',
    '  - name: example/root',
    '    version: 1.0.0',
    '    root: true',
    '',
  ].join('\n'))
  writeFileSync(join(hostSrc, '_index.yaml'), [
    'version: "1.0"',
    'namespace: app',
    'entries:',
    '  - name: db',
    '    kind: db.sql.sqlite',
    '    file: ":memory:"',
    '  - name: processes',
    '    kind: process.host',
    '    lifecycle: { auto_start: true }',
    '  - name: env_storage',
    '    kind: env.storage.file',
    '    file_path: ./.wippy/test.env',
    '    auto_create: true',
    '  - name: dep.migration',
    '    kind: ns.dependency',
    '    component: wippy/migration',
    '    version: "*"',
    '    parameters:',
    '      - name: wippy.migration:app_db',
    '        value: app:db',
    '  - name: dep.bootloader',
    '    kind: ns.dependency',
    '    component: wippy/bootloader',
    '    version: "*"',
    '    parameters:',
    '      - name: wippy.bootloader:application_host',
    '        value: app:processes',
    '      - name: wippy.bootloader:env_storage',
    '        value: app:env_storage',
    '  - name: gateway',
    '    kind: http.service',
    `    addr: ${address}`,
    '    lifecycle: { auto_start: true, depends_on: [wippy.bootloader:bootloader.service] }',
    '  - name: token_storage',
    '    kind: store.memory',
    '    lifecycle: { auto_start: true }',
    '  - name: tokens',
    '    kind: security.token_store',
    '    store: app:token_storage',
    '    default_expiration: 5m',
    `    token_key: ${JSON.stringify(randomBytes(16).toString('hex'))}`,
    '    token_length: 32',
    '  - name: api',
    '    kind: http.router',
    '    meta: { server: app:gateway }',
    '    prefix: /api/v1',
    '    middleware: [token_auth]',
    '    options: { token_store: app:tokens }',
    '    post_middleware: [endpoint_firewall]',
    '  - name: stranger_scope',
    '    kind: security.policy',
    '    policy: { actions: ["generated.plugin.marker"], resources: ["app:marker"], effect: allow }',
    '  - name: plugin',
    '    kind: ns.dependency',
    '    component: northwind/member-plugin',
    '    version: "*"',
    '  - name: host_data_access',
    '    kind: security.policy',
    '    policy: { actions: ["db.get"], resources: ["app:db"], effect: allow }',
    '  - name: token_mint_policy',
    '    kind: security.policy',
    '    policy: { actions: ["*"], resources: ["*"], effect: allow }',
    '  - name: seed_and_tokens',
    '    kind: function.lua',
    '    method: run',
    '    modules: [http, security]',
    '    security: { policies: [app:token_mint_policy] }',
    '    source: |',
    '      local http = require("http")',
    '      local security = require("security")',
    '      return { run = function()',
    '        local store = assert(security.token_store("app:tokens"))',
    '        local function mint(id, pols)',
    '          local list = {}',
    '          for _, p in ipairs(pols) do list[#list + 1] = assert(security.policy(p)) end',
    '          local scope = security.new_scope(list)',
    '          return assert(store:create(security.new_actor(id, {}), scope, { expiration = "5m" }))',
    '        end',
    '        local out = {',
    '          member = mint("member-1", { "northwind.member_plugin.security:module_access", "northwind.member_plugin.security:module_runtime", "app:host_data_access" }),',
    '          admin = mint("admin-1", { "northwind.member_plugin.security:module_access", "northwind.member_plugin.security:module_runtime", "app:host_data_access" }),',
    '          stranger = mint("stranger-1", { "app:stranger_scope" }),',
    '        }',
    '        store:close()',
    '        local res = assert(http.response())',
    '        res:set_content_type(http.CONTENT.JSON)',
    '        res:set_status(http.STATUS.OK)',
    '        res:write_json(out)',
    '      end }',
    '  - name: token_endpoint',
    '    kind: http.endpoint',
    '    method: GET',
    '    path: /_test/tokens',
    '    func: seed_and_tokens',
    '    meta: { router: app:public }',
    '  - name: public',
    '    kind: http.router',
    '    meta: { server: app:gateway }',
    '    prefix: /public',
    '',
  ].join('\n'))

  const lockBefore = readFileSync(join(hostDir, 'wippy.lock'), 'utf8')
  const env = { ...process.env, TMPDIR: tempDir, ENCRYPTION_KEY: '0'.repeat(64) }
  execFileSync(WIPPY, ['update', '--src-dir', './src'], { cwd: hostDir, env, encoding: 'utf8', stdio: 'pipe', timeout: 60000 })
  execFileSync(WIPPY, ['install'], { cwd: hostDir, env, encoding: 'utf8', stdio: 'pipe', timeout: 60000 })
  const lockAfter = readFileSync(join(hostDir, 'wippy.lock'), 'utf8')
  assert.match(lockBefore, /name:\s*example\/root[\s\S]*?version:\s*1\.0\.0[\s\S]*?root:\s*true/)
  assert.match(lockAfter, /name:\s*example\/root[\s\S]*?version:\s*1\.0\.0[\s\S]*?root:\s*true/)

  const child = spawn(WIPPY, ['run', '-c'], { cwd: hostDir, env, stdio: ['ignore', 'pipe', 'pipe'] })
  let output = ''
  child.stdout.on('data', chunk => { output += chunk.toString('utf8') })
  child.stderr.on('data', chunk => { output += chunk.toString('utf8') })
  t.after(() => { if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM') })

  const base = `http://${address}`
  const deadline = Date.now() + 15000
  let tokens
  let lastStatus = ''
  while (!tokens) {
    assert.equal(child.exitCode, null, `runtime exited early: ${output}`)
    assert.ok(Date.now() < deadline, `runtime did not start (last=${lastStatus}): ${output}`)
    try {
      const res = await fetch(`${base}/public/_test/tokens`)
      if (res.ok) tokens = await res.json()
      else lastStatus = `${res.status} ${await res.text()}`
    } catch (err) {
      lastStatus = String(err)
    }
    if (!tokens) await new Promise(r => setTimeout(r, 100))
  }

  for (const role of ['member', 'admin']) {
    const res = await fetch(`${base}/api/v1/starter/status`, {
      headers: { Authorization: `Bearer ${tokens[role]}` },
    })
    assert.equal(res.status, 200, `${role}: ${await res.clone().text()}`)
    assert.deepEqual(await res.json(), { success: true, module: 'northwind/member-plugin', count: 0 })
  }
  const stranger = await fetch(`${base}/api/v1/starter/status`, {
    headers: { Authorization: `Bearer ${tokens.stranger}` },
  })
  assert.equal(stranger.status, 403)
  const anon = await fetch(`${base}/api/v1/starter/status`)
  assert.equal(anon.status, 401)

  child.kill('SIGTERM')
  await waitForExit(child, 5000)
})
