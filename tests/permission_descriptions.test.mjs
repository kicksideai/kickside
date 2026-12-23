// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { loadAll } from '../scripts/yaml_safe.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const POLICY_VISIBILITY = path.join(ROOT, 'platform/security/src/api/policy_visibility.lua')

function normalizeLua(text) {
  return text.replace(/--[^\n]*/g, '').replace(/\s+/g, ' ').trim()
}

function loadPolicyVisibility(source) {
  const intentsMatch = source.match(/local\s+ASSIGNABLE_INTENTS\s*=\s*\{([^}]*)\}/)
  assert.ok(intentsMatch, 'ASSIGNABLE_INTENTS table not found in policy_visibility.lua')
  const assignableIntents = new Set()
  for (const part of intentsMatch[1].split(',')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    const entry = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*true$/)
    assert.ok(entry, `Unsupported ASSIGNABLE_INTENTS entry in policy_visibility.lua: ${trimmed}`)
    assignableIntents.add(entry[1])
  }
  assert.ok(assignableIntents.size > 0, 'ASSIGNABLE_INTENTS must not be empty')

  const expectedFunctions = {
    'function M.meta_of(entry)':
      'return (type(entry) == "table" and type(entry.meta) == "table") and entry.meta or {}',
    'function M.is_restricted(entry)':
      'local meta = M.meta_of(entry) return meta.internal == true or meta.private == true or meta.service_only == true',
    'local function is_titled_public(entry, meta)':
      'return not M.is_restricted(entry) and type(meta.title) == "string" and meta.title:find("%S") ~= nil and meta.title ~= tostring(entry.id)',
    'function M.is_assignable(entry)':
      'local meta = M.meta_of(entry) return ASSIGNABLE_INTENTS[meta.intent] == true and meta.assignable ~= false and is_titled_public(entry, meta)',
  }
  for (const [signature, expectedBody] of Object.entries(expectedFunctions)) {
    const start = source.indexOf(signature)
    assert.ok(start >= 0, `Missing ${signature} in policy_visibility.lua`)
    const bodyStart = start + signature.length
    const bodyEnd = source.indexOf('\nend', bodyStart)
    assert.ok(bodyEnd >= 0, `Missing end for ${signature} in policy_visibility.lua`)
    const actualBody = normalizeLua(source.slice(bodyStart, bodyEnd))
    assert.equal(
      actualBody,
      normalizeLua(expectedBody),
      `policy_visibility.lua ${signature} changed; update tests/permission_descriptions.test.mjs to match`,
    )
  }

  const metaOf = entry => (entry && typeof entry === 'object' && !Array.isArray(entry) && entry.meta && typeof entry.meta === 'object' && !Array.isArray(entry.meta))
    ? entry.meta
    : {}
  const isRestricted = entry => {
    const meta = metaOf(entry)
    return meta.internal === true || meta.private === true || meta.service_only === true
  }
  const isTitledPublic = (entry, meta) =>
    !isRestricted(entry)
    && typeof meta.title === 'string'
    && /\S/.test(meta.title)
    && meta.title !== String(entry.id)

  return entry => {
    const meta = metaOf(entry)
    return assignableIntents.has(meta.intent) && meta.assignable !== false && isTitledPublic(entry, meta)
  }
}

test('assignable permissions have descriptions', () => {
  const output = execFileSync(
    'git',
    ['ls-files', '-z', 'core/**/*.yaml', 'core/**/*.yml', 'platform/**/*.yaml', 'platform/**/*.yml'],
    { cwd: ROOT, encoding: 'utf8' },
  )
  const paths = output.split('\0').filter(Boolean)
  const candidates = []
  for (const name of paths) {
    const contents = fs.readFileSync(path.join(ROOT, name), 'utf8')
    if (!contents.includes('security.policy')) continue
    for (const doc of loadAll(contents)) {
      if (!doc || typeof doc !== 'object' || Array.isArray(doc)) continue
      for (const entry of doc.entries || []) {
        if (!entry || entry.kind !== 'security.policy') continue
        const meta = entry.meta || {}
        const policyId = `${doc.namespace || ''}:${entry.name}`
        const hasDescription = ['comment', 'description'].some(key => typeof meta[key] === 'string' && meta[key].trim())
        candidates.push({ name, policyId, meta, hasDescription })
      }
    }
  }
  assert.ok(candidates.length > 0, 'No security policies were found')

  const isAssignable = loadPolicyVisibility(fs.readFileSync(POLICY_VISIBILITY, 'utf8'))
  const assignable = candidates.filter(c => isAssignable({ id: c.policyId, meta: c.meta }))
  assert.ok(assignable.length > 0, 'No assignable permissions were found')
  const missing = assignable
    .filter(c => !c.hasDescription)
    .map(c => `${c.name}: ${c.policyId}`)
  assert.deepEqual(missing, [], `Missing permission descriptions:\n${missing.join('\n')}`)
})
