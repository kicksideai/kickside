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
