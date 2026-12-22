// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Assignment roles expose display metadata in the shared security catalog. */

import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { load } from '../../../scripts/yaml_safe.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))

test('default assignment scope has a title and description', () => {
  const declaration = load(fs.readFileSync(path.join(HERE, '..', 'src', 'security', '_index.yaml'), 'utf8'))
  const entries = Object.fromEntries(declaration.entries.map(entry => [entry.name, entry]))
  const scopeId = entries.assignment_security_scope.default
  const scope = entries[scopeId.split(':')[1]]
  assert.equal(scope.kind, 'security.scope')
  assert.ok(scope.meta?.title)
  assert.ok(scope.meta?.comment)
  assert.notEqual(scope.meta.title, scopeId)
})
