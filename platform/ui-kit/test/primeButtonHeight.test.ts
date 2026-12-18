// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const css = readFileSync(resolve(__dirname, '../package/kx-controls.css'), 'utf8')
const heightOf = (selector: string) => css.split('\n').find(line => line.startsWith(selector + ' {'))?.match(/height:\s*([^;]+);/)?.[1]

// A text button and an icon-only button in one row share the control height, at both sizes.
it.each([
  ['.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg)', '.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg)', 'var(--kx-control-height)'],
  ['.p-button.p-button-sm:not(.p-button-icon-only)', '.p-button.p-button-icon-only.p-button-sm', 'var(--kx-control-height-sm)'],
])('%s and %s have the same height', (text, icon, height) => {
  expect(heightOf(text)).toBe(height)
  expect(heightOf(icon)).toBe(height)
})

// An icon-only button has no padding of its own once it is square, so its icon keeps its width.
it('keeps the icon of an icon-only button at its full width', () => {
  const rule = css.split('\n').filter(line => line.startsWith('.p-button.p-button-icon-only'))
  expect(rule.length).toBeGreaterThan(0)
  for (const line of rule) expect(line).toContain('padding: 0')
})
