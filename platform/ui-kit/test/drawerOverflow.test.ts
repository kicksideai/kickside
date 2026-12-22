// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'
import postcss from 'postcss'

const sheet = postcss.parse(readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), '../package/kx-overlay.css'), 'utf8'))

function declared(selector: string): Record<string, string> {
  const found: Record<string, string> = {}
  sheet.walkRules((rule) => {
    if (rule.selectors.includes(selector)) rule.walkDecls((decl) => { found[decl.prop] = decl.value })
  })
  return found
}

it('keeps a drawer that slides in from the side inside its mask', () => {
  expect(declared('.kx-drawer-enter-from .kx-drawer').transform).toBe('translateX(100%)')
  expect(declared('.kx-drawer-leave-to .kx-drawer').transform).toBe('translateX(100%)')
  expect(declared('.kx-drawer-mask')).toMatchObject({ position: 'fixed', overflow: 'clip' })
})
