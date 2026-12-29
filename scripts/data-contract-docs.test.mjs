// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The documents beside the provisional data contracts match what their schemas refuse.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const FAMILY = ['definable', 'loadable', 'readable', 'editable'].map((name) => `kickside.data:${name}`)
const read = (path) => readFileSync(join(ROOT, path), 'utf8')

test('the contract documentation says how a query answers for a joined target', () => {
  const readme = read('core/contract/README.md').split(/\s+/).join(' ')
  assert.ok(readme.includes('a joined target that does not exist or is not visible'))
  assert.ok(readme.includes('unknown_target'))
})

test('the contract documentation covers kickside.data:editable and its save method', () => {
  const readme = read('core/contract/README.md').split(/\s+/).join(' ')
  assert.ok(readme.includes('kickside.data:editable'))
  assert.ok(readme.includes('src/data/registry/editable_contracts/_index.yaml'))
  const srcReadme = read('core/contract/src/README.md').split(/\s+/).join(' ')
  assert.ok(srcReadme.includes('kickside.data:editable.save'))
})

test('the editable, loadable, definable, and readable contract docs match save, person-column, and merge rules', () => {
  const editable = read('core/contract/src/data/registry/editable_contracts/_index.yaml').split(/\s+/).join(' ')
  assert.ok(editable.includes('expected names exactly the same columns'))
  assert.ok(editable.includes('two objects that name different columns'))
  assert.ok(editable.includes('conflict/row_changed'))
  assert.ok(editable.includes('invalid_request/source_column'))

  const loadable = read('core/contract/src/data/registry/loadable_contracts/_index.yaml').split(/\s+/).join(' ')
  assert.ok(loadable.includes('supports.merge = true'))
  assert.ok(loadable.includes('invalid_request/person_column'))
  assert.ok(loadable.includes('conflict/person_columns'))

  const definable = read('core/contract/src/data/registry/definable_contracts/_index.yaml').split(/\s+/).join(' ')
  assert.ok(definable.includes('filled_by_changed'))
  assert.ok(definable.includes('invalid_request/person_column'))

  const readable = read('core/contract/src/data/registry/readable_contracts/_index.yaml').split(/\s+/).join(' ')
  assert.ok(readable.includes('filled_by: person'))
})

test('the dispatch inventory identifies provisional data usage as intended', () => {
  const dispatches = JSON.parse(read('scripts/contract-dispatch.json'))
  const covered = new Set()
  for (const declaration of dispatches) {
    const contracts = Object.keys(declaration.contracts)
    if (contracts.some((contract) => FAMILY.includes(contract))) {
      assert.match(declaration.reason.toLowerCase(), /intended usage/, declaration.source)
      for (const contract of contracts) {
        if (FAMILY.includes(contract)) covered.add(contract)
      }
    }
  }
  for (const contract of FAMILY) {
    assert.ok(covered.has(contract), `missing provisional data contract in contract-dispatch.json: ${contract}`)
  }
})
