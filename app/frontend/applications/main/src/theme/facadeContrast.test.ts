// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'

const facade = JSON.parse(
  readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../../../../../static/css-variables.facade.json'), 'utf8'),
) as Record<string, unknown>

type Rgb = [number, number, number]

// The host theme declares --p-success as rgb(34, 197, 94) and derives each ramp step from it.
const SUCCESS: Rgb = [34, 197, 94]
const WHITE: Rgb = [255, 255, 255]
const BLACK: Rgb = [0, 0, 0]

const mix = (a: Rgb, b: Rgb, share: number): Rgb => a.map((c, i) => Math.round(c * share + b[i] * (1 - share))) as Rgb

const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// The host theme derives --p-success-600 unless the facade declares it.
const HOST_SUCCESS_600 = 'color-mix(in srgb, var(--p-success) 80%, black)'

// "color-mix(in srgb, var(--p-success) 60%, black)"
const resolveMix = (value: string): Rgb => {
  const m = /^color-mix\(in srgb, var\(--p-success\) (\d+)%, black\)$/.exec(value)
  if (!m) throw new Error(`unexpected --p-success-600 declaration: ${value}`)
  return mix(SUCCESS, BLACK, Number(m[1]) / 100)
}

// Status chips tint the success colour at 12 to 16 percent over the page and print --p-success-600 on it.
it.each([0.12, 0.14, 0.16])('prints --p-success-600 at 4.5:1 on a %s success tint over a white page', (tint) => {
  const ink = resolveMix(String(facade['--p-success-600'] ?? HOST_SUCCESS_600))
  const wash = mix(SUCCESS, WHITE, tint)
  expect(contrast(ink, wash)).toBeGreaterThanOrEqual(4.5)
})
