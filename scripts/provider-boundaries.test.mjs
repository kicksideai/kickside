// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Catch new provider dependencies in core and platform production code.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path/posix'
import { fileURLToPath } from 'node:url'
import { load } from './yaml.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CATALOG = 'https://raw.githubusercontent.com/kicksideai/providers/main/.github/modules.json'
const WORD = '\\p{L}\\p{N}_'
const MODULE = new RegExp(`(?<![${WORD}./-])([${WORD}-]+)[./]([${WORD}-]+)(?![${WORD}-])`, 'gu')
const LUA_TOKEN = /--\[(=*)\[.*?\]\1\]|--[^\n]*|\[(=*)\[(.*?)\]\2\]|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/gs
const WEB_TOKEN = /<!--.*?-->|\/\*.*?\*\/|\/\/[^\n]*|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/gs
const PROVIDER_FIELD = new RegExp(`(?<![${WORD}])[${WORD}]*provider(?:_id|Id|_name|Name)?\\s*[:=]\\s*$`, 'iu')
const COMPARISON = /(?:===?|!==?|~=)\s*$/
const REVERSE_COMPARISON = /^\s*(?:===?|!==?|~=)/
const PROSE = new Set(['title', 'comment', 'description', 'readme', 'definition'])

const normalize = (value) => value.toLowerCase().replaceAll('-', '_')

const packages = (inventory) => new Set(Object.values(inventory.modules)
  .map((item) => `${item.organization}/${normalize(item.module)}`))

function references(path, source, registered) {
  const found = []
  const qualified = (value) => {
    for (const [, organization, module] of value.matchAll(MODULE)) {
      const name = `${organization}/${normalize(module)}`
      if (registered.has(name)) found.push(name)
    }
  }
  const provider = (value) => {
    if (registered.has(`kickside/${normalize(value)}`)) found.push(`provider ${normalize(value)}`)
  }

  if (['.yaml', '.yml'].includes(extname(path))) {
    const walk = (value, key) => {
      if (Array.isArray(value)) {
        for (const item of value) walk(item, key)
      } else if (value !== null && typeof value === 'object') {
        for (const [field, item] of Object.entries(value)) {
          if (PROSE.has(field)) continue
          qualified(field)
          walk(item, field)
        }
      } else if (typeof value === 'string') {
        qualified(value)
        if (key === 'provider') provider(value)
      }
    }
    walk(load(source))
    return found
  }

  const lua = extname(path) === '.lua'
  for (const match of source.matchAll(lua ? LUA_TOKEN : WEB_TOKEN)) {
    const quoted = match[lua ? 4 : 1]
    const value = quoted ? quoted.slice(1, -1) : lua ? match[3] : undefined
    if (value === undefined) continue
    qualified(value)
    if (!registered.has(`kickside/${normalize(value)}`)) continue
    const left = source.slice(Math.max(0, match.index - 120), match.index)
    const end = match.index + match[0].length
    const right = source.slice(end, end + 16)
    if (PROVIDER_FIELD.test(left) || COMPARISON.test(left) || REVERSE_COMPARISON.test(right)) provider(value)
  }
  return found
}

function productionSource(filename) {
  if (!['.lua', '.yaml', '.yml', '.ts', '.js', '.vue'].includes(extname(filename))) return false
  const parts = filename.split('/')
  const name = parts.pop()
  if (parts.some((part) => ['static', 'tests', 'fixtures'].includes(part) || part === 'test' || part.startsWith('test-'))) {
    return false
  }
  return !name.includes('.test.') && !name.includes('.spec.') && (parts.includes('src') || name === 'wippy.yaml')
}

const git = (args, options = {}) =>
  execFileSync('git', args, { cwd: ROOT, maxBuffer: 1 << 30, ...options })

function* baselineSources(base, filenames) {
  const data = git(['cat-file', '--batch'], { input: filenames.map((name) => `${base}:${name}\n`).join('') })
  let cursor = 0
  for (const name of filenames) {
    const end = data.indexOf('\n', cursor)
    const header = data.toString('utf8', cursor, end)
    cursor = end + 1
    if (header.endsWith(' missing')) continue
    const size = Number(header.split(' ').at(-1))
    yield [name, data.toString('utf8', cursor, cursor + size)]
    cursor += size + 1
  }
}

test('detects dependencies, bindings, imports and hardcoded provider logic', () => {
  const registered = packages({ modules: { fixture: { organization: 'kickside', module: 'hubspot' } } })
  const source = `
entries:
  - kind: ns.dependency
    component: kickside/hubspot
  - kind: function.lua
    imports:
      reader: kickside.hubspot.client:reader
    binding: kickside.hubspot:connection
    meta:
      description: Works with HubSpot and kickside/hubspot.
`
  assert.deepEqual(references('core/src/_index.yaml', source, registered), Array(3).fill('kickside/hubspot'))
  const logic = '-- Example: provider == "HubSpot"\nif connection.provider == "HubSpot" then return true end'
  assert.deepEqual(references('core/src/route.lua', logic, registered), ['provider hubspot'])
})

test('core and platform do not add provider references', async () => {
  const inventory = process.env.PROVIDERS_MODULES
  let catalog
  if (inventory) {
    catalog = JSON.parse(readFileSync(inventory, 'utf8'))
  } else {
    const response = await fetch(CATALOG, { signal: AbortSignal.timeout(20000) })
    assert.ok(response.ok, `${CATALOG}: ${response.status}`)
    catalog = await response.json()
  }
  const registered = packages(catalog)
  assert.ok(registered.size, 'Providers package inventory was empty')
  let base = process.env.PROVIDER_BOUNDARY_BASE
  if (!base || base === '0'.repeat(40)) base = git(['merge-base', 'origin/main', 'HEAD']).toString().trim()
  const listed = git(['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'core', 'platform'])
    .toString().split('\0')
  const filenames = [...new Set(listed.filter((name) => name && productionSource(name)
    && existsSync(join(ROOT, name)) && statSync(join(ROOT, name)).isFile()))].sort()

  const count = (sources) => {
    const counts = new Map()
    for (const [name, source] of sources) {
      for (const reference of references(name, source, registered)) {
        const key = `${name}: ${reference}`
        counts.set(key, (counts.get(key) ?? 0) + 1)
      }
    }
    return counts
  }
  const existing = count(baselineSources(base, filenames))
  const current = count(filenames.map((name) => [name, readFileSync(join(ROOT, name), 'utf8')]))
  const violations = [...current]
    .filter(([key, total]) => total > (existing.get(key) ?? 0))
    .map(([key, total]) => `${key} (${total - (existing.get(key) ?? 0)} new)`)
  assert.deepEqual(violations, [], 'Provider references must live in their owning modules')
})
