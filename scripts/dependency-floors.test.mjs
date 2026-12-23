// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A module can be updated on every installation, whatever else is installed there.
//
// An installation keeps the version of a dependency it has until a declaration asks for more, so an update to a module
// with a missing floor is refused there. A requirement whose default names an entry the installation lacks blocks the
// update the same way.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { files, loadFile, stringify } from './yaml.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = ['core', 'platform'].flatMap((layer) => readdirSync(join(ROOT, layer))
  .map((module) => join(ROOT, layer, module, 'src'))
  .filter((source) => existsSync(source)))
const APPLICATION = 'kickside/kickside'

// Entry of another repository's module: the module and the first version whose entry does what the callers rely on.
const FLOORS = {
  // Without a deadline the wait lasts as long as the migrations do.
  'wippy.migration:await': ['wippy/migration', [0, 3, 29]],
  'wippy.migration:await_caller': ['wippy/migration', [0, 3, 29]],
  // The conversion deadline relies on the WASM execution limit of this version.
  'kickside.convert.doc2md:doc2md': ['kickside/doc2md', [0, 8, 28]],
}

const indexes = (source) => files(source, (name) => name === '_index.yaml')
const entries = (source) => indexes(source).flatMap((index) => loadFile(index)?.entries ?? [])
const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]
const floor = (version) => {
  const match = String(version || '').trim().match(/^>=\s*v?(\d+)\.(\d+)\.(\d+)$/)
  return match ? match.slice(1).map(Number) : [0, 0, 0]
}
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

test('modules declare the version of the entries they use', () => {
  let used = 0
  const low = []
  for (const source of SOURCES) {
    const declared = new Map()
    const needed = new Map()
    for (const entry of entries(source)) {
      if (entry.kind === 'ns.dependency') declared.set(entry.component, floor(entry.version))
      const text = stringify(entry)
      for (const [reference, [component, version]] of Object.entries(FLOORS)) {
        if (new RegExp(`${escape(reference)}(?![\\p{L}\\p{N}_.-])`, 'u').test(text)) {
          const current = needed.get(component)
          needed.set(component, current && compare(current, version) > 0 ? current : version)
        }
      }
    }
    for (const [component, version] of needed) {
      used++
      if (compare(declared.get(component) ?? [0, 0, 0], version) < 0) {
        low.push(`${relative(ROOT, dirname(source))}: ${component} needs ${version.join('.')}`)
      }
    }
  }
  assert.deepEqual(low, [])
  assert.ok(used > 0)
})

test('the default of a requirement names an entry the module or the application brings', () => {
  const owners = new Map()
  const dependencies = new Map()
  const defaults = []
  for (const source of SOURCES) {
    const manifest = loadFile(join(dirname(source), 'wippy.yaml'))
    const module = `${manifest.organization}/${manifest.module}`
    dependencies.set(module, new Set())
    for (const index of indexes(source)) {
      const document = loadFile(index) ?? {}
      for (const entry of document.entries ?? []) {
        owners.set(`${document.namespace}:${entry.name}`, module)
        if (entry.kind === 'ns.dependency') dependencies.get(module).add(entry.component)
        if (entry.kind === 'ns.requirement' && entry.meta?.value_kind) defaults.push([module, entry.name, entry.default])
      }
    }
  }
  dependencies.set(APPLICATION, new Set(entries(join(ROOT, 'app/src'))
    .filter((entry) => entry.kind === 'ns.dependency').map((entry) => entry.component)))

  const brought = (module) => {
    const known = new Set()
    const waiting = [module, APPLICATION]
    while (waiting.length) {
      const current = waiting.pop()
      if (!known.has(current)) {
        known.add(current)
        waiting.push(...(dependencies.get(current) ?? []))
      }
    }
    return known
  }

  assert.ok(defaults.length)
  const absent = defaults
    .filter(([module, , value]) => owners.has(String(value)) && !brought(module).has(owners.get(String(value))))
    .map(([module, name, value]) => `${module} ${name}: ${value}`)
  assert.deepEqual(absent, [])
})
