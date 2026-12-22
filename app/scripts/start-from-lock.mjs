// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Starts the application from its committed lock, without the workspace sources,
// waits for readiness and opens /setup.
import { spawn, spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { cpSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const app = resolve(fileURLToPath(import.meta.url), '../..')
const base = 'http://127.0.0.1:8085'
const limit = 600_000
const skipped = ['.wippy', 'node_modules', 'frontend', 'test']

const work = mkdtempSync(join(tmpdir(), 'kickside-lock-'))
cpSync(app, work, { recursive: true, filter: source => !skipped.includes(relative(app, source).split('/')[0]) })
const config = readFileSync(join(work, '.wippy.yaml'), 'utf8')
writeFileSync(join(work, '.wippy.yaml'), config.split(/^workspace:$/m)[0])

const env = { ...process.env, ENCRYPTION_KEY: randomBytes(32).toString('hex') }
const log = join(work, 'start.log')

async function get(path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(10_000) })
  return { status: response.status, body: await response.text() }
}

let server
try {
  const install = spawnSync('wippy', ['install'], { cwd: work, env, stdio: 'inherit' })
  if (install.status !== 0) throw new Error(`wippy install exited with ${install.status}`)

  const output = openSync(log, 'w')
  const started = Date.now()
  server = spawn('wippy', ['run', '-c', '--profile', 'quickstart', ...process.argv.slice(2)], { cwd: work, env, stdio: ['ignore', output, output] })
  let exit = null
  server.on('exit', (code, signal) => { exit = code ?? signal })

  let last = 'no answer'
  for (;;) {
    if (exit !== null) throw new Error(`the application exited with ${exit}`)
    if (Date.now() - started > limit) throw new Error(`not ready after ${limit / 1000} s: ${last}`)
    try {
      const { status, body } = await get('/api/public/readiness')
      last = `${status} ${body}`
      if (status === 200 && JSON.parse(body).ready === true) break
    } catch (error) {
      if (!(error instanceof TypeError) && error.name !== 'TimeoutError') throw error
    }
    await sleep(1000)
  }
  console.log(`ready after ${Math.round((Date.now() - started) / 1000)} s`)

  const setup = await get('/setup')
  if (setup.status !== 200 || !setup.body.includes('id="setup-app"')) {
    throw new Error(`/setup answered ${setup.status} without the setup page`)
  }
  console.log('/setup serves the setup page')
} catch (error) {
  console.error(readFileSync(log, { encoding: 'utf8', flag: 'a+' }).split('\n').slice(-200).join('\n'))
  throw error
} finally {
  if (server && server.exitCode === null && server.signalCode === null) {
    const closed = new Promise(done => server.once('exit', done))
    server.kill('SIGINT')
    await Promise.race([closed, sleep(30_000, undefined, { ref: false })])
    server.kill('SIGKILL')
  }
  rmSync(work, { recursive: true, force: true })
}
