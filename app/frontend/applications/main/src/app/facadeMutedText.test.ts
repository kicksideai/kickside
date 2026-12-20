// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const app = resolve(__dirname, '../../../../..')
const facade = JSON.parse(readFileSync(resolve(app, 'static/css-variables.facade.json'), 'utf8')) as Record<string, unknown>
const dark = facade['@dark'] as Record<string, string>
const children = readFileSync(resolve(app, 'facade-src/children/15-primary-seed-inheritance.css'), 'utf8')
const themeConfig = readFileSync(resolve(__dirname, '../../node_modules/@wippy-fe/theme/theme-config.css'), 'utf8')

type Rgb = [number, number, number]
const hex = (value: string): Rgb => [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)) as Rgb
const mix = (a: Rgb, b: Rgb, share: number): Rgb => a.map((v, i) => v * share + b[i] * (1 - share)) as Rgb
function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(value => {
    const unit = value / 255
    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// Surfaces the product puts quiet text on: the page, the subtle panel, hovered and selected rows, tinted pills.
const LIGHT_SURFACES = ['#ffffff', '#fafafa', '#f7f7f7', '#f1f1f1', '#eeeeee']
const DARK_SURFACES = ['#0c0e12', '#14171e', '#161a24', '#1e222c']

it('the light muted text reads at 4.5:1 on every light surface, whichever theme palette sets the text colour', () => {
  const formula = /^color-mix\(in srgb, var\(--p-text-color\) (\d+)%, var\(--p-content-background\)\)$/.exec(String(facade['--p-text-muted-color']))
  expect(formula, 'light --p-text-muted-color formula').not.toBeNull()
  const share = Number(formula![1]) / 100
  const texts = [...themeConfig.matchAll(/--p-surface-700:\s*(#[0-9a-f]{6})/gi)].map(m => hex(m[1]))
  expect(texts.length).toBeGreaterThan(0)
  for (const text of texts) {
    const muted = mix(text, [255, 255, 255], share)
    for (const surface of LIGHT_SURFACES) expect(contrast(muted, hex(surface)), surface).toBeGreaterThanOrEqual(4.5)
  }
})

it('the dark muted text reads at 4.5:1 on every dark surface', () => {
  for (const surface of DARK_SURFACES) expect(contrast(hex(dark['--p-text-muted-color']), hex(surface)), surface).toBeGreaterThanOrEqual(4.5)
})

// WippyElement mirrors a forced theme class onto its shadow container, where the theme sheet would
// declare its own muted colour (surface 500, 4.2:1 on a tinted row) over the facade's.
it('a web component inherits the facade muted text colour inside a forced theme container', () => {
  expect(children).toMatch(/:host :is\(\.w-theme-light, \.w-theme-dark\) \{[^}]*--p-text-muted-color: inherit;/)
})
