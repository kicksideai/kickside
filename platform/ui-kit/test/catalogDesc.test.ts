// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const pkg = resolve(__dirname, '../package')
const platform = resolve(__dirname, '../..')
const sheet = readFileSync(resolve(pkg, 'kx-catalog.css'), 'utf8')

it('defines the catalog card description once, muted and cut to two lines', () => {
  const rule = sheet.match(/\.kx-cat-desc\s*{([^}]*)}/)?.[1] ?? ''
  expect(rule).toMatch(/color:\s*var\(--p-text-muted-color\)/)
  expect(rule).toMatch(/-webkit-line-clamp:\s*2/)
  expect(rule).toMatch(/overflow:\s*hidden/)
})

it('exports the catalog sheet', () => {
  const manifest = JSON.parse(readFileSync(resolve(pkg, 'package.json'), 'utf8'))
  expect(manifest.exports['./kx-catalog.css']).toBe('./kx-catalog.css')
  expect(manifest.files).toContain('kx-catalog.css')
})

it('is the only place a module sheet gets .kx-cat-desc from', () => {
  const copies: string[] = []
  for (const mod of readdirSync(platform)) {
    for (const file of ['ui/src/styles.css']) {
      let css = ''
      try { css = readFileSync(resolve(platform, mod, file), 'utf8') } catch { continue }
      if (/\.kx-cat-desc\s*{/.test(css)) copies.push(`${mod}/${file}`)
    }
  }
  expect(copies).toEqual([])
})

it('lets the page header text take the room beside the icon', () => {
  const head = readFileSync(resolve(pkg, 'kx-head.css'), 'utf8')
  expect(head).toMatch(/\.kx-head-text\s*{[^}]*flex:\s*1 1 \d+/)
})
