#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Exercise a 95 second conversion through the upload job worker. */

import { execFileSync, spawnSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dump, load } from '../../../scripts/yaml_safe.mjs'

const HARNESS = path.dirname(fileURLToPath(import.meta.url))

function runEngine(engine, root, wippy) {
  const config = load(fs.readFileSync(path.join(HARNESS, '.wippy.yaml'), 'utf8'))
  const database = `uploads_budget_${randomBytes(8).toString('hex')}`
  config.vars.sqlite_path = path.join(root, `${database}.sqlite`)
  config.vars.pg_database = database
  for (const name of ['host', 'port', 'username', 'password']) {
    const variable = name === 'username' ? 'PGUSER' : name === 'password' ? 'PGPASSWORD' : `PG${name.toUpperCase()}`
    if (process.env[variable] !== undefined) {
      config.vars[`pg_${name}`] = name === 'port' ? Number.parseInt(process.env[variable], 10) : process.env[variable]
    }
  }
  const wasm = path.join(HARNESS, 'delayed-converter/target/delayed_converter.wasm')
  const digest = 'sha256:' + createHash('sha256').update(fs.readFileSync(wasm)).digest('hex')
  config.override = config.override || {}
  config.override['app:uploads_conversion_budget_test:meta.type'] = 'test'
  config.override['kickside.convert.doc2md:assets:directory'] = path.dirname(wasm)
  config.override['kickside.convert.doc2md:converter:imports'] = ['wasi:io', 'wasi:cli', 'wasi:random', 'wasi:clocks']
  for (const entry of ['converter', 'page_resources']) {
    config.override[`kickside.convert.doc2md:${entry}:path`] = path.basename(wasm)
    config.override[`kickside.convert.doc2md:${entry}:hash`] = digest
  }
  const pgEnv = {
    ...process.env,
    PGDATABASE: 'postgres',
    PGHOST: String(config.vars.pg_host),
    PGPORT: String(config.vars.pg_port),
    PGUSER: String(config.vars.pg_username),
    PGPASSWORD: String(config.vars.pg_password),
  }
  let created = false
  const tempPath = path.join(HARNESS, `.conversion-budget-${randomBytes(6).toString('hex')}.yaml`)
  try {
    fs.writeFileSync(tempPath, dump(config))
    const command = ['--config', tempPath]
    if (engine === 'postgres') command.push('--profile', 'postgres')
    const catalog = JSON.parse(execFileSync(wippy, [...command, 'registry', 'list', '--meta', 'type=test', '--json'], {
      cwd: HARNESS,
      encoding: 'utf8',
    }))
    for (const entry of catalog) {
      if (entry.id !== 'app:uploads_conversion_budget_test') {
        config.override[`${entry.id}:meta.type`] = 'test_focus_excluded'
      }
    }
    fs.writeFileSync(tempPath, dump(config))
    if (engine === 'postgres') {
      execFileSync('psql', ['-v', 'ON_ERROR_STOP=1', '-c', `CREATE DATABASE "${database}"`], { env: pgEnv, stdio: 'inherit' })
      created = true
    }
    const result = spawnSync(wippy, [...command, '-c', 'test'], { cwd: HARNESS, encoding: 'utf8' })
    const combined = `${result.stdout || ''}${result.stderr || ''}`
    fs.writeFileSync(path.join(root, `${engine}.log`), combined)
    console.log(combined)
    if (result.status !== 0 || combined.includes('FAILED') || !combined.includes('PASSED')) {
      throw new Error(`conversion budget tests fail on ${engine}`)
    }
  } finally {
    fs.rmSync(tempPath, { force: true })
    if (created) {
      execFileSync('psql', ['-v', 'ON_ERROR_STOP=1', '-c', `DROP DATABASE "${database}"`], { env: pgEnv, stdio: 'inherit' })
    }
    for (const suffix of ['', '-wal', '-shm']) {
      fs.rmSync(config.vars.sqlite_path + suffix, { force: true })
    }
  }
}

function main() {
  let engine = 'both'
  let runRoot = null
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--engine' && args[i + 1]) engine = args[++i]
    else if (args[i] === '--run-root' && args[i + 1]) runRoot = args[++i]
    else throw new Error(`Unknown argument: ${args[i]}`)
  }
  if (!runRoot || !['sqlite', 'postgres', 'both'].includes(engine)) {
    throw new Error('Usage: node platform/uploads/test/conversion_budget.mjs --engine <sqlite|postgres|both> --run-root DIR')
  }
  const root = path.resolve(runRoot)
  fs.mkdirSync(root, { recursive: true })
  const engines = engine === 'both' ? ['sqlite', 'postgres'] : [engine]
  const wippy = process.env.WIPPY || 'wippy'
  for (const eng of engines) runEngine(eng, root, wippy)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
}
