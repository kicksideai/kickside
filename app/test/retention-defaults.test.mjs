// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const deps = readFileSync(new URL('../src/app/deps/_index.yaml', import.meta.url), 'utf8')

function parameter(name) {
  const match = deps.match(new RegExp(`- name: userspace\\.dataflow:${name}\\n\\s+value: "?([^"\\n]+)"?`))
  assert.ok(match, `${name} is configured`)
  return match[1]
}

test('the step details of a run stay until the run is deleted', () => {
  assert.equal(parameter('retention_enabled'), 'true')
  assert.equal(parameter('diagnostic_retention_days'), '0')
})

test('finished runs without an owner are deleted after 3 days', () => {
  assert.equal(parameter('finished_retention_days'), '3')
})
