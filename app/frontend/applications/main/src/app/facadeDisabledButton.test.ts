// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const buttonCss = readFileSync(resolve(__dirname, '../../../../../facade-src/custom/40-button.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const generatedCss = readFileSync(resolve(__dirname, '../../../../../static/custom-css.facade.generated.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const rule = (css: string, selectorPart: string) => {
  const block = new RegExp(`([^{}]*)\\{([^}]*)\\}`, 'g')
  for (const [, selectors, body] of css.matchAll(block)) {
    if (selectors.split(/,(?![^()]*\))/).some(s => s.trim() === selectorPart)) return body
  }
  return undefined
}

// Raw <button class="p-button"> controls omit .p-component, which is the selector the theme dims.
it('dims disabled .p-button elements in light and dark themes', () => {
  for (const css of [buttonCss, generatedCss]) {
    const body = rule(css, '.p-button:disabled')
    expect(body).toBeDefined()
    expect(body).toMatch(/opacity:\s*var\(--p-disabled-opacity\)/)
    expect(body).toMatch(/cursor:\s*default/)
  }
})
