// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The documents beside the provisional data contracts match what their schemas refuse.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const FAMILY = ['definable', 'loadable', 'readable'].map((name) => `kickside.data:${name}`)
const read = (path) => readFileSync(join(ROOT, path), 'utf8')

test('the contract documentation says how a query answers for a joined target', () => {
  const readme = read('core/contract/README.md').split(/\s+/).join(' ')
  assert.ok(readme.includes('a joined target that does not exist or is not visible'))
  assert.ok(readme.includes('unknown_target'))
})

test('the dispatch inventory identifies provisional data usage as intended', () => {
  for (const declaration of JSON.parse(read('scripts/contract-dispatch.json'))) {
    if (Object.keys(declaration.contracts).some((contract) => FAMILY.includes(contract))) {
      assert.match(declaration.reason.toLowerCase(), /intended usage/, declaration.source)
    }
  }
})
