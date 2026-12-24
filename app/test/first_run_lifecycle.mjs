#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/*
Exercise first-run through the App's HTTP surface and Keeper's live inventory.

Run `fresh` or `provisioned` in an empty app deployment, with `--launch` set
to its Wippy command (including a loopback quickstart profile and the desired
database profile). Use a separate deployment and empty database for each case.
Run `stuck` against a running 0.2.91 deployment that completed browser setup
and removed first-run, with the Keeper planner fix already active there.
*/

import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const FIRST_RUN = 'kickside/first-run'
const APP = 'kickside/kickside'
const LEGACY_ROOT = 'app.deps:kickside_first_run'
const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'

function splitShellWords(cmd) {
  const tokens = []
  let current = ''
  let quote = null
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i]
    if (quote) {
      if (quote === '"' && ch === '\\' && i + 1 < cmd.length) current += cmd[++i]
      else if (ch === quote) quote = null
      else current += ch
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (/\s/.test(ch)) {
      if (current) { tokens.push(current); current = '' }
    } else if (ch === '\\' && i + 1 < cmd.length) {
      current += cmd[++i]
    } else {
      current += ch
    }
  }
  if (current) tokens.push(current)
  return tokens
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

class Deployment {
  constructor(args) {
    this.args = args
    this.token = null
  }

  async request(urlPath, payload = null, { expected = 200, timeout = 30 } = {}) {
    const headers = { Accept: 'application/json', Origin: this.args.baseUrl }
    if (this.token) headers.Authorization = `Bearer ${this.token}`
    const init = { headers, method: payload === null ? 'GET' : 'POST' }
    if (payload !== null) {
      headers['Content-Type'] = 'application/json'
      init.body = JSON.stringify(payload)
    }
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout * 1000)
    try {
      const response = await fetch(this.args.baseUrl + urlPath, { ...init, signal: controller.signal })
      const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
      const body = contentType === 'application/json' ? await response.json() : await response.text()
      assert.equal(response.status, expected, `${urlPath}: expected ${expected}, got ${response.status}: ${JSON.stringify(body)}`)
      return body
    } finally {
      clearTimeout(timer)
    }
  }

  async ready(child) {
    const deadline = Date.now() + 180_000
    let last = null
    while (Date.now() < deadline && (!child || child.exitCode === null)) {
      try {
        const status = await this.request('/api/public/readiness', null, { timeout: 2 })
        if (status && typeof status === 'object' && status.ready === true) return
      } catch (err) {
        last = err
      }
      await sleep(1000)
    }
    throw new Error(`App did not become ready: ${last}`)
  }

  async withBoot(provisioned, fn) {
    const command = splitShellWords(this.args.launch)
    if (provisioned) {
      command.push(
        '--set', `vars.quickstart_admin_email=${this.args.email}`,
        '--set', `vars.quickstart_admin_password=${this.args.password}`,
      )
    }
    const child = spawn(command[0], command.slice(1), { stdio: 'inherit' })
    try {
      await this.ready(child)
      return await fn()
    } finally {
      child.kill('SIGTERM')
      await new Promise(resolve => {
        const timer = setTimeout(() => { child.kill('SIGKILL'); resolve() }, 20_000)
        child.once('exit', () => { clearTimeout(timer); resolve() })
      })
    }
  }

  async login(create = false) {
    const payload = { email: this.args.email, password: this.args.password }
    let route = '/api/public/user/token'
    this.token = null
    if (create) {
      payload.full_name = 'First Run Harness'
      route = '/api/public/user/setup/account'
    }
    const response = await this.request(route, payload)
    assert.ok(response.security.is_admin)
    this.token = response.token
  }

  inventory() {
    return this.request(`${DEPENDENCIES}?entries=0&migrations=0`)
  }

  async setupRoot() {
    const inventory = await this.inventory()
    const roots = inventory.dependencies.filter(row => row.component === FIRST_RUN)
    assert.equal(roots.length, 1, JSON.stringify(roots))
    assert.notEqual(roots[0].id, LEGACY_ROOT, JSON.stringify(roots[0]))
    const mod = inventory.modules.find(row => row.name === FIRST_RUN)
    assert.ok(mod && mod.is_root && (!mod.used_by || mod.used_by.length === 0), JSON.stringify(mod))
    return [roots[0].id, mod.version]
  }

  async assertFirstRunAbsent() {
    const inventory = await this.inventory()
    assert.ok(!inventory.dependencies.some(row => row.component === FIRST_RUN || row.id === LEGACY_ROOT))
    assert.ok(!inventory.modules.some(row => row.name === FIRST_RUN))
  }

  async fresh() {
    let root
    await this.withBoot(false, async () => {
      const bootstrap = await this.request('/api/public/user/bootstrap')
      assert.ok(bootstrap.state === 'pending' && bootstrap.local_setup, JSON.stringify(bootstrap))
      assert.ok((await this.request('/setup')).includes('id="setup-app"'))
      await this.login(true)
      root = await this.setupRoot()
      assert.ok((await this.request('/api/v1/first-run/setup')).open)
    })
    await this.withBoot(false, async () => {
      await this.login()
      assert.deepEqual(await this.setupRoot(), root)
      assert.ok((await this.request('/api/v1/first-run/setup')).open)
      const finish = await this.request('/api/v1/first-run/finish', {})
      assert.equal(finish.outcome, 'completed', JSON.stringify(finish))
      assert.ok(!(await this.request('/api/v1/first-run/setup')).open)
      const removed = await this.request(`${DEPENDENCIES}/uninstall`, { component: FIRST_RUN }, { timeout: 180 })
      assert.ok(removed.success, JSON.stringify(removed))
      await this.assertFirstRunAbsent()
    })
    await this.withBoot(false, async () => {
      await this.login()
      await this.assertFirstRunAbsent()
    })
  }

  async provisioned() {
    await this.withBoot(true, async () => {
      assert.equal((await this.request('/api/public/user/bootstrap')).state, 'sealed')
      await this.login()
      await this.assertFirstRunAbsent()
    })
  }

  async stuck() {
    await this.ready(null)
    assert.equal((await this.request('/api/public/user/bootstrap')).state, 'sealed')
    await this.login()
    await this.assertFirstRunAbsent()
    const before = (await this.inventory()).modules.find(row => row.name === APP)
    assert.equal(before.version, '0.2.91', JSON.stringify(before))
    const plan = await this.request(`${DEPENDENCIES}/plan`, {
      dependencies: [{ component: APP, version: `=${this.args.target}` }],
      run_migrations: true,
      migration_policy: 'up',
    }, { timeout: 90 })
    assert.ok(plan.applicable, JSON.stringify(plan))
    const installed = await this.request(`${DEPENDENCIES}/install`, plan.install_payload, { timeout: 180 })
    assert.ok(installed.success, JSON.stringify(installed))
    const after = (await this.inventory()).modules.find(row => row.name === APP)
    assert.equal(after.version, this.args.target, JSON.stringify(after))
    await this.assertFirstRunAbsent()
  }
}

async function main() {
  const raw = process.argv.slice(2)
  const testCase = raw[0]
  if (!['fresh', 'provisioned', 'stuck'].includes(testCase)) {
    throw new Error('Usage: node app/test/first_run_lifecycle.mjs <fresh|provisioned|stuck> --base-url URL [--launch CMD] [--target VER]')
  }
  const args = {
    baseUrl: null,
    launch: null,
    target: null,
    email: 'first-run-harness@example.test',
    password: process.env.FIRST_RUN_TEST_PASSWORD || 'first-run-harness-password',
  }
  for (let i = 1; i < raw.length; i++) {
    if (raw[i] === '--base-url' && raw[i + 1]) args.baseUrl = raw[++i]
    else if (raw[i] === '--launch' && raw[i + 1]) args.launch = raw[++i]
    else if (raw[i] === '--target' && raw[i + 1]) args.target = raw[++i]
    else if (raw[i] === '--email' && raw[i + 1]) args.email = raw[++i]
    else if (raw[i] === '--password' && raw[i + 1]) args.password = raw[++i]
    else throw new Error(`Unknown argument: ${raw[i]}`)
  }
  if (!args.baseUrl) throw new Error('--base-url is required')
  if (testCase === 'stuck' && !args.target) throw new Error('stuck requires --target')
  if (testCase !== 'stuck' && !args.launch) throw new Error(`${testCase} requires --launch`)
  await new Deployment(args)[testCase]()
  console.log(`${testCase}: PASS`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(err => {
    process.stderr.write(`${err.message}\n`)
    process.exit(1)
  })
}
