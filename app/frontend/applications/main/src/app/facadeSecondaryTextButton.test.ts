// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const buttonCss = readFileSync(resolve(__dirname, '../../../../../facade-src/custom/40-button.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const rule = (selectorPart: string) => {
  const block = new RegExp(`([^{}]*)\\{([^}]*)\\}`, 'g')
  for (const [, selectors, body] of buttonCss.matchAll(block)) {
    if (selectors.split(/,(?![^()]*\))/).some(s => s.trim() === selectorPart)) return body
  }
  return undefined
}

// The theme sheet paints secondary text and outlined buttons with surface 500 (#737373), 4.4:1 on a
// hovered row or a card; the quiet ink of the product is the muted text token, at rest, hovered and
// pressed, in both themes. Each selector is one class above the theme's counterpart at the same scope.
it('secondary text and outlined buttons take the muted text colour at every theme scope', () => {
  const base = '.p-button.p-button:is(.p-button-text, .p-button-outlined).p-button-secondary'
  for (const scope of ['', ':not(.w-theme-light *):not(.w-theme-light)', ':is(.w-theme-dark, .w-theme-dark *)']) {
    for (const state of ['', ':enabled:is(:hover, :active)']) {
      const body = rule(base + state + scope)
      expect(body, base + state + scope).toBeDefined()
      expect(body).toMatch(/color:\s*var\(--p-text-muted-color\)/)
    }
  }
})

// A small button with only an icon has a fixed width; side padding inside it would shrink the icon.
it('small icon buttons leave their whole width to the icon', () => {
  expect(rule('.p-button.p-component.p-button-icon-only.p-button-sm')).toContain('padding: 0;')
})

it('an icon without a label keeps the icon size of the theme at every button size', () => {
  for (const part of ['.p-button.p-component.p-button-icon-only', '.p-button.p-component.p-button-icon-only .p-button-icon']) {
    expect(rule(part), part).toContain('font-size: var(--p-icon-size);')
  }
})
