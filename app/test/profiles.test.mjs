// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Start profiles are declared once and shipped with the published application.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

const load = (name) => parse(readFileSync(new URL(`../${name}`, import.meta.url), 'utf8'), { version: '1.1' })
const config = load('.wippy.yaml')
const manifest = load('wippy.yaml')

test('the base configuration streams the log to the event bus', () => {
  assert.equal(config.logmanager.stream_to_events, true)
})

test('the silent profile turns event streaming off and nothing else', () => {
  assert.deepEqual(config.profiles.silent, { logmanager: { stream_to_events: false } })
})

test('every profile is published with the application', () => {
  const published = new Set(manifest.publish.profiles.include)
  const declared = new Set(Object.keys(config.profiles).filter((name) => name !== 'workspace'))
  assert.deepEqual([...published].sort(), [...declared].sort())
})

test('the published runtime sections carry the logmanager', () => {
  assert.ok(manifest.publish.runtime.sections.includes('logmanager'))
})

test('core host and storage entries gate boot via meta.depends_on without mutating lifecycle for live updates', () => {
  const hostEntries = load('src/app/registry/host/_index.yaml').entries
  const storageEntries = load('src/app/registry/storage/_index.yaml').entries
  const find = (entries, name) => {
    const entry = entries.find((item) => item.name === name)
    assert.ok(entry, `missing entry ${name}`)
    return entry
  }

  const processes = find(hostEntries, 'processes')
  assert.ok(
    processes.meta?.depends_on?.includes('kickside.users:instance_check.service'),
    'app:processes must wait for kickside.users:instance_check.service via meta.depends_on',
  )
  assert.equal(processes.lifecycle?.depends_on, undefined, 'app:processes must not mutate lifecycle.depends_on on live updates')
  assert.equal(processes.lifecycle?.requires, undefined, 'app:processes must not mutate lifecycle.requires on live updates')

  const db = find(storageEntries, 'db')
  assert.ok(
    db.meta?.depends_on?.includes('kickside.users:instance_check.service'),
    'app:db must wait for kickside.users:instance_check.service via meta.depends_on',
  )
  assert.equal(db.lifecycle?.depends_on, undefined, 'app:db must not mutate lifecycle.depends_on on live updates')
  assert.equal(db.lifecycle?.requires, undefined, 'app:db must not mutate lifecycle.requires on live updates')

  const gateway = find(hostEntries, 'gateway')
  assert.ok(
    gateway.meta?.depends_on?.includes('kickside.users:instance_check.service'),
    'app:gateway must wait for kickside.users:instance_check.service via meta.depends_on',
  )
  assert.deepEqual(
    gateway.lifecycle?.depends_on,
    ['wippy.bootloader:bootloader.service'],
    'app:gateway lifecycle.depends_on must remain unchanged from <=0.2.111 for live updates',
  )
})

test('the chat shows tool details and the model\'s thinking in full', () => {
  const { entries } = load('src/app/deps/registry/framework_dependencies/_index.yaml')
  const { parameters } = entries.find((entry) => entry.component === 'wippy/session')
  const session = Object.fromEntries(parameters.map(({ name, value }) => [name, value]))
  assert.equal(session['wippy.session:session_show_tool_details'], 'full')
  assert.equal(session['wippy.session:session_show_thinking'], 'full')
})
