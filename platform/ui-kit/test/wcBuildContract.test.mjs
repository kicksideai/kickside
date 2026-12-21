// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const require = createRequire(import.meta.url)
const lexer = require('es-module-lexer')

function readJson(rel) {
  return JSON.parse(readFileSync(join(ROOT, rel), 'utf8'))
}

function collectEntryPoints(modDir) {
  const srcDir = join(modDir, 'src')
  if (!existsSync(srcDir)) return []
  const entries = new Set()
  const stack = [srcDir]
  while (stack.length > 0) {
    const dir = stack.pop()
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, item.name)
      if (item.isDirectory()) {
        stack.push(full)
        continue
      }
      if (!item.name.endsWith('.yaml') && !item.name.endsWith('.yml')) continue
      const text = readFileSync(full, 'utf8')
      if (!text.includes('view.component') && !text.includes('view.page')) continue
      for (const m of text.matchAll(/entry_point:\s*['"]?([^'"\s#]+)['"]?/g)) {
        const clean = m[1].replace(/^\/+/, '')
        if (clean.endsWith('.js')) entries.add(clean)
      }
    }
  }
  return [...entries].sort()
}

test('platform web-component bundles import only host-declared bare specifiers', async () => {
  await lexer.init
  const snapshot = readJson('app/templates/plugin/ui/web-host.import-map.snapshot.json')
  const hostImports = new Set(Object.keys(snapshot.imports ?? {}))
  assert.ok(hostImports.size > 0, 'host import map snapshot must declare imports')

  const unknown = []
  let scanned = 0
  for (const mod of readdirSync(join(ROOT, 'platform')).sort()) {
    const staticDir = join(ROOT, 'platform', mod, 'static')
    if (!existsSync(staticDir)) continue
    for (const file of readdirSync(staticDir).sort()) {
      if (!file.endsWith('.js')) continue
      scanned += 1
      const source = readFileSync(join(staticDir, file), 'utf8')
      const [imports] = lexer.parse(source)
      for (const imp of imports) {
        if (imp.d !== -1 || !imp.n) continue
        if (imp.n.startsWith('./') || imp.n.startsWith('../') || imp.n.startsWith('/')) continue
        if (!hostImports.has(imp.n)) {
          unknown.push(`platform/${mod}/static/${file}: ${imp.n}`)
        }
      }
    }
  }
  assert.ok(scanned > 0, 'expected platform static JS bundles')
  assert.deepEqual(unknown, [])
})

test('declared platform view entrypoints export webComponent and stay within local static assets', async () => {
  await lexer.init
  const missingExports = []
  const missingFiles = []
  let checked = 0
  for (const mod of readdirSync(join(ROOT, 'platform')).sort()) {
    const modDir = join(ROOT, 'platform', mod)
    const staticDir = join(modDir, 'static')
    if (!existsSync(staticDir)) continue
    for (const entry of collectEntryPoints(modDir)) {
      const target = join(staticDir, entry)
      if (!existsSync(target)) {
        missingFiles.push(`platform/${mod}/static/${entry}`)
        continue
      }
      checked += 1
      const [, exports] = lexer.parse(readFileSync(target, 'utf8'))
      if (!exports.some(item => item.n === 'webComponent')) {
        missingExports.push(`platform/${mod}/static/${entry}`)
      }
    }
  }
  assert.ok(checked > 0, 'expected declared view entrypoints in platform modules')
  assert.deepEqual(missingFiles, [])
  assert.deepEqual(missingExports, [])
})
