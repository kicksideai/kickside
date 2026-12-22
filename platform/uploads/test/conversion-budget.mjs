#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Exercise a 95 second conversion through the upload job worker.
// Usage: node test/conversion-budget.mjs --run-root DIR [--engine sqlite|postgres|both]
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { loadFile, stringify } from '../../../scripts/yaml.mjs'

const HARNESS = dirname(fileURLToPath(import.meta.url))
const SUITE = 'app:uploads_conversion_budget_test'

function run(engine, root, wippy) {
  const config = loadFile(join(HARNESS, '.wippy.yaml'))
  const database = `uploads_budget_${randomBytes(8).toString('hex')}`
  config.vars.sqlite_path = join(root, `${database}.sqlite`)
  config.vars.pg_database = database
  for (const [name, variable] of [['host', 'PGHOST'], ['port', 'PGPORT'], ['username', 'PGUSER'], ['password', 'PGPASSWORD']]) {
    const value = process.env[variable]
    if (value !== undefined) config.vars[`pg_${name}`] = name === 'port' ? Number(value) : value
  }
  const wasm = join(HARNESS, 'delayed-converter/target/delayed_converter.wasm')
  const digest = `sha256:${createHash('sha256').update(readFileSync(wasm)).digest('hex')}`
  const overrides = config.override ??= {}
  overrides[`${SUITE}:meta.type`] = 'test'
  overrides['kickside.convert.doc2md:assets:directory'] = dirname(wasm)
  overrides['kickside.convert.doc2md:converter:imports'] = ['wasi:io', 'wasi:cli', 'wasi:random', 'wasi:clocks']
  for (const entry of ['converter', 'page_resources']) {
    overrides[`kickside.convert.doc2md:${entry}:path`] = 'delayed_converter.wasm'
    overrides[`kickside.convert.doc2md:${entry}:hash`] = digest
  }
  const pgEnv = {
    ...process.env,
    PGDATABASE: 'postgres',
    PGHOST: String(config.vars.pg_host),
    PGPORT: String(config.vars.pg_port),
    PGUSER: config.vars.pg_username,
    PGPASSWORD: config.vars.pg_password,
  }
  const psql = (statement) => execFileSync('psql', ['-v', 'ON_ERROR_STOP=1', '-c', statement], { env: pgEnv, stdio: 'inherit' })

  const path = join(HARNESS, `.conversion-budget-${randomBytes(6).toString('hex')}.yaml`)
  const write = () => writeFileSync(path, stringify(config, { version: '1.1' }), { mode: 0o600 })
  let created = false
  try {
    write()
    const command = ['--config', path, ...(engine === 'postgres' ? ['--profile', 'postgres'] : [])]
    const catalog = JSON.parse(execFileSync(wippy, [...command, 'registry', 'list', '--meta', 'type=test', '--json'],
      { cwd: HARNESS, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }))
    for (const entry of catalog) {
      if (entry.id !== SUITE) overrides[`${entry.id}:meta.type`] = 'test_focus_excluded'
    }
    write()
    if (engine === 'postgres') {
      psql(`CREATE DATABASE "${database}"`)
      created = true
    }
    const result = spawnSync(wippy, [...command, '-c', 'test'],
      { cwd: HARNESS, encoding: 'utf8', stdio: ['inherit', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 })
    if (result.error) throw result.error
    const output = result.stdout + result.stderr
    writeFileSync(join(root, `${engine}.log`), output)
    console.log(output)
    if (result.status !== 0 || output.includes('FAILED') || !output.includes('PASSED')) {
      throw new Error(`conversion budget tests fail on ${engine}`)
    }
  } finally {
    rmSync(path, { force: true })
    if (created) psql(`DROP DATABASE "${database}"`)
    for (const suffix of ['', '-wal', '-shm']) rmSync(config.vars.sqlite_path + suffix, { force: true })
  }
}

const { values } = parseArgs({ options: { engine: { type: 'string', default: 'both' }, 'run-root': { type: 'string' } } })
if (!['sqlite', 'postgres', 'both'].includes(values.engine) || !values['run-root']) {
  console.error('usage: conversion-budget.mjs --run-root DIR [--engine sqlite|postgres|both]')
  process.exit(2)
}
const root = resolve(values['run-root'])
mkdirSync(root, { recursive: true })
for (const engine of values.engine === 'both' ? ['sqlite', 'postgres'] : [values.engine]) {
  run(engine, root, process.env.WIPPY || 'wippy')
}
