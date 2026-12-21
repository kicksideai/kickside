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

type Tokens = Record<string, string>
const light = facade as Tokens
// The base colour of each severity: the app's own, else the theme's.
const THEME_BASE: Record<string, Rgb> = { danger: [239, 68, 68], success: [34, 197, 94], warn: [249, 115, 22], info: [14, 165, 233], help: [168, 85, 247] }
const mix = (front: Rgb, back: Rgb, share: number): Rgb => front.map((channel, at) => channel * share + back[at] * (1 - share)) as Rgb

function solid(value: string, base: Rgb): Rgb {
  if (value.startsWith('#')) return hex(value)
  if (value.startsWith('rgb')) return (value.match(/\d+/g) ?? []).slice(0, 3).map(Number) as Rgb
  const share = /^color-mix\(in srgb, var\(--p-[a-z]+(?:-500)?\) (\d+)%, black\)$/.exec(value)
  if (!share) throw new Error(`cannot read the colour ${value}`)
  return mix(base, [0, 0, 0], Number(share[1]) / 100)
}

function severity(tokens: Tokens, name: string): { base: Rgb; ink: Rgb } {
  const own = tokens[`--p-${name}-500`] ?? tokens[`--p-${name}`] ?? light[`--p-${name}-500`]
  const base = own ? solid(own, THEME_BASE[name]) : THEME_BASE[name]
  // The theme derives a step the app does not name as 70% of the base over black.
  const ink = tokens[`--p-${name}-700`]
  return { base, ink: ink ? solid(ink, base) : mix(base, [0, 0, 0], 0.7) }
}

// Pages that do not load the ui-kit take the 700 step for text. It stands on the page, on the surface ladder and on the
// severity's own wash over the page or a card; the washes in use are 8% to 18% of the 500 step.
const SCHEMES: [string, Tokens, Rgb, Rgb][] = [
  ['light', light, [255, 255, 255], [64, 64, 64]],
  ['dark', dark, hex(dark['--p-content-background']), hex(dark['--p-text-color'])],
]
it.each(SCHEMES.flatMap(([scheme, tokens, page, text]) => Object.keys(THEME_BASE).map(name => [scheme, name, tokens, page, text] as const)))(
  'in %s the %s ink reads at 4.5:1 on every ground', (_scheme, name, tokens, page, text) => {
    const { base, ink } = severity(tokens, name)
    const grounds: [string, Rgb][] = [0, 0.04, 0.08, 0.14].map(share => [`the ${share * 100}% surface`, mix(text, page, share)])
    for (const wash of [0.12, 0.18]) {
      for (const under of [0, 0.08]) grounds.push([`a ${wash * 100}% wash over the ${under * 100}% surface`, mix(base, mix(text, page, under), wash)])
    }
    for (const [where, ground] of grounds) expect(contrast(ink, ground), where).toBeGreaterThanOrEqual(4.5)
  })
