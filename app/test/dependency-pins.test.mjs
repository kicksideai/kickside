// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, stringify } from 'yaml'
import { check, dependencyComponents } from '../scripts/check-dependency-pins.mjs'

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ROOT = dirname(APP)
const DEPS = join(APP, 'src/app/deps/_index.yaml')

const dependency = (component, version = '*', extra = {}) =>
  ({ name: component.split('/').at(-1), kind: 'ns.dependency', component, version, ...extra })

function scratch(t) {
  const directory = mkdtempSync(join(tmpdir(), 'dependency-pins-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  const index = join(directory, 'deps.yaml')
  const lock = join(directory, 'wippy.lock')
  const environment = join(directory, 'env.yaml')
  writeFileSync(environment, 'entries: []\n')
  const declare = (entries) => writeFileSync(index, stringify({ entries }))
  const install = (entries) => writeFileSync(lock, stringify({ modules: entries.map((entry) => ({ name: entry.component })) }))
  return { index, lock, environment, declare, install, check: () => check(index, lock, environment) }
}

function facadeErrors(t, version) {
  const workspace = scratch(t)
  workspace.declare([
    dependency('kickside/sso'),
    dependency('kickside/sso-google'),
    dependency('kickside/pdf2image'),
    { name: 'facade', kind: 'ns.dependency', component: 'wippy/facade', version },
  ])
  return workspace.check().filter((error) => error.includes('root dependency'))
}

const assertAllowed = (t, version) => assert.deepEqual(facadeErrors(t, version), [], String(version))
const assertRejected = (t, version) => assert.notDeepEqual(facadeErrors(t, version), [], JSON.stringify(version))

const atLeast = (actual, minimum) => {
  for (let i = 0; i < 3; i++) if (actual[i] !== minimum[i]) return actual[i] > minimum[i]
  return true
}

test('the stage build keeps the facade forward resolvable and uses GitHub gates', (t) => {
  const constraint = dependencyComponents(DEPS).get('wippy/facade')
  assert.match(constraint, /^(\*|>=\d+\.\d+\.\d+[0-9A-Za-z.-]*)$/)
  assertAllowed(t, constraint)
  assert.equal(existsSync(join(ROOT, '.gitlab/stages/build.yml')), false)
  const workflow = parse(readFileSync(join(ROOT, '.github/workflows/ci.yml'), 'utf8'))
  assert.ok(Object.keys(workflow.jobs).length)
})

test('agent onboarding uses the current model setup tag', () => {
  const constraint = dependencyComponents(DEPS).get('kickside/agent-onboarding')
  assert.ok(constraint.startsWith('>='))
  const minimum = constraint.slice(2).split('.').map(Number)
  const lock = parse(readFileSync(join(APP, 'wippy.lock'), 'utf8'))
  const installed = lock.modules.find((module) => module.name === 'kickside/agent-onboarding').version
  assert.ok(atLeast(minimum, [0, 1, 18]), constraint)
  assert.ok(atLeast(installed.split('.').map(Number), minimum), installed)
})

test('explicit build metadata is not a runtime root', (t) => {
  const { index, declare } = scratch(t)
  declare([
    { name: 'build', kind: 'ns.build_dependency', component: 'kickside/ui-kit', version: '*' },
    dependency('kickside/sso'),
  ])
  assert.deepEqual([...dependencyComponents(index)], [['kickside/sso', '*']])
})

test('bind false does not exempt a runtime dependency from version validation', (t) => {
  const workspace = scratch(t)
  workspace.declare([dependency('kickside/ui-kit', '1.2.3', { bind: false })])
  assert.ok(workspace.check().includes("root dependency must not use a concrete version: kickside/ui-kit has '1.2.3'"))
})

test('knowledge requires first agent composition', (t) => {
  const workspace = scratch(t)
  const entries = ['kickside/sso', 'kickside/sso-google', 'kickside/pdf2image', 'kickside/knowledge'].map((c) => dependency(c))
  const declareAndInstall = () => {
    workspace.declare(entries)
    workspace.install(entries)
  }
  declareAndInstall()
  assert.ok(workspace.check().some((error) => error.includes('kickside/knowledge')))
  entries.push(dependency('kickside/agent-onboarding'))
  declareAndInstall()
  assert.deepEqual(workspace.check(), [])
  entries.push(dependency('kickside/kb10'))
  workspace.declare(entries)
  assert.ok(workspace.check().some((error) => error.includes('kickside/kb10')))
})

test('compatible ranges are allowed', (t) => {
  for (const version of ['*', '^0.6.34', '~0.6.34', '>=0.6.34 <0.7.0', '0.6.x']) assertAllowed(t, version)
})

test('exact semantic versions are rejected', (t) => {
  for (const version of ['0.6.34', 'v0.6.34', '0.6.34-alpha.1', '0.6.34+build.5']) assertRejected(t, version)
})

test('missing and non string versions are rejected', (t) => {
  for (const version of [null, '', 1]) assertRejected(t, version)
})
