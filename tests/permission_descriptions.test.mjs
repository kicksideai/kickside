// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { loadAll } from '../scripts/yaml_safe.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const POLICY_VISIBILITY = path.join(ROOT, 'platform/security/src/api/policy_visibility.lua')

function luaLiteral(value) {
  if (value === null || value === undefined) return 'nil'
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : 'nil'
  if (typeof value === 'string') return JSON.stringify(value)
  if (Array.isArray(value)) return `{${value.map(luaLiteral).join(', ')}}`
  if (typeof value === 'object') {
    const fields = Object.entries(value).map(([k, v]) => `[${JSON.stringify(k)}] = ${luaLiteral(v)}`)
    return `{${fields.join(', ')}}`
  }
  return 'nil'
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

  const luaSource = fs.readFileSync(POLICY_VISIBILITY, 'utf8')
  const driver = [
    `local mod = (function()\n${luaSource}\nend)()`,
    'local is_assignable = mod.is_assignable',
    ...candidates.map((c, i) => `if is_assignable({id = ${luaLiteral(c.policyId)}, meta = ${luaLiteral(c.meta)}}) then print(${i}) end`),
  ].join('\n')
  const result = spawnSync('lua', ['-'], { input: driver, encoding: 'utf8' })
  assert.ifError(result.error)
  assert.equal(result.status, 0, `${result.stdout}${result.stderr}`)

  const assignableIndices = result.stdout.trim().split(/\r?\n/).filter(Boolean).map(n => Number.parseInt(n, 10))
  assert.ok(assignableIndices.length > 0, 'No assignable permissions were found')
  const missing = assignableIndices
    .map(i => candidates[i])
    .filter(c => !c.hasDescription)
    .map(c => `${c.name}: ${c.policyId}`)
  assert.deepEqual(missing, [], `Missing permission descriptions:\n${missing.join('\n')}`)
})
