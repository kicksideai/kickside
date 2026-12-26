// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const root = resolve(__dirname, '../../../../..')
const prose = readFileSync(resolve(root, 'facade-src/custom/90-chat-prose.css'), 'utf8')

type Rgb = [number, number, number]
const hex = (value: string): Rgb => [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)) as Rgb
const mix = (a: Rgb, b: Rgb, share: number): Rgb => a.map((v, i) => v * share + b[i] * (1 - share)) as Rgb
const clamp = (v: number) => Math.min(255, Math.max(0, v))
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
// The CSS filter functions of the syntax rule.
const brightness = (c: Rgb, by: number): Rgb => c.map(v => clamp(v * by)) as Rgb
const invert = (c: Rgb): Rgb => c.map(v => 255 - v) as Rgb
function hueRotate180([r, g, b]: Rgb): Rgb {
  return [
    clamp(-0.574 * r + 1.43 * g + 0.144 * b),
    clamp(0.426 * r + 0.43 * g + 0.144 * b),
    clamp(0.426 * r + 1.43 * g - 0.856 * b),
  ]
}

// Opaque inks of vitesse-light, the highlighting theme the Web Host writes into the code.
const inks = ['#1c6b48', '#1e754f', '#2e8f82', '#2f798a', '#393a34', '#59873a', '#5a6aa6', '#998418', '#999999', '#a0ada0', '#a65e2b', '#ab5959', '#b07d48', '#b56959', '#bda437']

it('every syntax colour reads at 4.5:1 on the light and on the dark code surface', () => {
  const light = Number(/pre\.shiki > code \{\s*filter: brightness\(([\d.]+)\);/.exec(prose)![1])
  const dark = [...prose.matchAll(/filter: invert\(1\) hue-rotate\(180deg\) brightness\(([\d.]+)\);/g)].map(m => Number(m[1]))
  expect(new Set(dark).size).toBe(1)
  const wash = Number(/--chat-prose-wash: color-mix\(in srgb, var\(--p-text-color\) (\d+)%, transparent\)/.exec(prose)![1]) / 100
  const facade = JSON.parse(readFileSync(resolve(root, 'static/css-variables.facade.json'), 'utf8')) as { '@dark': Record<string, string> }
  const darkSurface = mix(hex(facade['@dark']['--p-text-color']), hex(facade['@dark']['--p-content-background']), wash)
  const lightSurface = mix([0, 0, 0], [255, 255, 255], wash)
  for (const ink of inks) {
    expect(contrast(brightness(hex(ink), light), lightSurface), `${ink} on light`).toBeGreaterThanOrEqual(4.5)
    expect(contrast(brightness(hueRotate180(invert(hex(ink))), dark[0]), darkSurface), `${ink} on dark`).toBeGreaterThanOrEqual(4.5)
  }
})

it('an answer and an inline document share one set of prose rules', () => {
  const scopes = [...prose.matchAll(/:is\(([^{]*?\.w-artifact-content__markdown)\)/g)].map(m => m[1])
  expect(scopes.length).toBeGreaterThan(0)
  for (const scope of scopes) expect(scope).toContain('.chat-message__body.data-body')
})

it('lifts translucent vitesse-light punctuation tokens to their opaque inks', () => {
  expect(prose).toContain('span[style*="#b5695977" i]')
  expect(prose).toContain('span[style*="rgba(181, 105, 89," i]')
  expect(prose).toContain('color: #b56959 !important;')
  expect(prose).toContain('span[style*="#99841877" i]')
  expect(prose).toContain('span[style*="rgba(153, 132, 24," i]')
  expect(prose).toContain('color: #998418 !important;')
  expect(prose).toContain('span[style*="#393a3490" i]')
  expect(prose).toContain('span[style*="rgba(57, 58, 52," i]')
  expect(prose).toContain('color: #393a34 !important;')
})
