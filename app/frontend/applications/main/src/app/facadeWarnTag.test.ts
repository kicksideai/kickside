// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const root = resolve(__dirname, '../../../../..')
const facade = JSON.parse(readFileSync(resolve(root, 'static/css-variables.facade.json'), 'utf8')) as Record<string, string>
const tagCss = readFileSync(resolve(root, 'facade-src/custom/55-tag.css'), 'utf8')

type Rgb = [number, number, number]
const hex = (value: string): Rgb => [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)) as Rgb
const token = (name: string): Rgb => hex(facade[`--p-warn-${name}`])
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

// The light warn Tag is amber ink on an 18% amber wash over the page; its text must read at 4.5:1.
it('the light warn Tag ink reads at 4.5:1 on its wash', () => {
  const rule = /\.p-tag-warn\s*\{\s*color:\s*color-mix\(in srgb, var\(--p-warn-700\) (\d+)%, var\(--p-warn-600\)\);\s*background:\s*color-mix\(in srgb, var\(--p-warn-500\) 18%, transparent\);/.exec(tagCss)
  expect(rule, 'light .p-tag-warn rule').not.toBeNull()
  const ink = mix(token('700'), token('600'), Number(rule![1]) / 100)
  const wash = mix(token('500'), [255, 255, 255], 0.18)
  expect(contrast(ink, wash)).toBeGreaterThanOrEqual(4.5)
})
