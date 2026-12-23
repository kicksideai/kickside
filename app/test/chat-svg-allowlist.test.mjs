// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The chat's SVG allowlist names attributes the way the Host sanitizer compares them.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

// SVG attributes whose names carry capitals. The Host sanitizer keeps attribute case
// (lowerCaseAttributeNames: false), so an allowlist entry matches only this spelling.
const SVG_CAMEL_CASE = [
  'viewBox', 'preserveAspectRatio', 'gradientTransform', 'gradientUnits', 'patternUnits',
  'patternTransform', 'textLength', 'lengthAdjust', 'markerWidth', 'markerHeight', 'refX', 'refY',
  'startOffset', 'pathLength', 'clipPathUnits', 'maskUnits', 'stdDeviation',
]

function allowlist() {
  const { entries } = parse(readFileSync(new URL('../src/app/deps/_index.yaml', import.meta.url), 'utf8'))
  const facade = entries.find((entry) => entry.component === 'wippy/facade')
  return JSON.parse(facade.parameters.find((p) => p.name === 'allow_additional_tags').value)
}

test('SVG attributes keep their SVG spelling', () => {
  const lowered = new Map(SVG_CAMEL_CASE.map((name) => [name.toLowerCase(), name]))
  for (const [tag, attributes] of Object.entries(allowlist())) {
    for (const attribute of attributes) {
      assert.ok(!lowered.has(attribute), `${tag}: "${attribute}" never matches; the SVG attribute is "${lowered.get(attribute)}"`)
    }
  }
})

test('svg keeps its view box', () => {
  assert.ok(allowlist().svg.includes('viewBox'))
})
