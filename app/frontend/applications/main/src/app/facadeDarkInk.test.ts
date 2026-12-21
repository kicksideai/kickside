// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

type Rgb = [number, number, number]
const facade = JSON.parse(readFileSync(resolve(__dirname, '../../../../../static/css-variables.facade.json'), 'utf8')) as Record<string, unknown>
const dark = Object.values(facade).find((value): value is Record<string, string> => typeof value === 'object' && value !== null && '--p-warn-700' in value)!

const hex = (value: string): Rgb => [1, 3, 5].map(at => Number.parseInt(value.slice(at, at + 2), 16)) as Rgb
function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(value => value / 255).map(unit => unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(ink: Rgb, ground: Rgb): number {
  const [low, high] = [luminance(ink), luminance(ground)].sort((a, b) => a - b)
  return (high + 0.05) / (low + 0.05)
}

// A severity's wash is 12% of its 500 step over the content background, and its 700 step is the text on it (ui-kit
// kx-tokens.css). The 700 step of the light theme is dark, so the dark theme names its own.
it.each([['danger', [239, 68, 68]], ['success', [34, 197, 94]], ['warn', [245, 158, 11]], ['info', [59, 130, 246]]] as [string, Rgb][])(
  'the dark %s ink reads at 4.5:1 on its wash', (severity, base) => {
    const page = hex(dark['--p-content-background'])
    const wash = page.map((channel, at) => channel * 0.88 + base[at] * 0.12) as Rgb
    expect(contrast(hex(dark[`--p-${severity}-700`]), wash)).toBeGreaterThanOrEqual(4.5)
  })
