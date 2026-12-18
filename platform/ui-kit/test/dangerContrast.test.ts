// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve as resolvePath } from 'node:path'
import { describe, expect, it } from 'vitest'

type Rgb = [number, number, number]

const css = readFileSync(resolvePath(__dirname, '../package/kx-controls.css'), 'utf8')

const hex = (value: string): Rgb => {
  const h = value.replace('#', '')
  const full = h.length === 3 ? h.replace(/./g, c => c + c) : h
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)) as Rgb
}
const mix = (a: Rgb, pct: number, b: Rgb): Rgb => a.map((v, i) => v * pct / 100 + b[i] * (100 - pct) / 100) as Rgb

// The theme ramp is the same in both colour schemes; the text and page colours differ.
const danger500 = hex('#ef4444')
const base: Record<string, Rgb> = {
  '--p-danger-500': danger500,
  '--p-danger-600': mix(danger500, 80, [0, 0, 0]),
  '--p-danger-700': mix(danger500, 70, [0, 0, 0]),
  '--p-danger-contrast-color': hex('#fff'),
}
const schemes: Record<string, Record<string, Rgb>> = {
  light: { ...base, '--p-text-color': hex('#1f1f1f'), '--p-content-background': hex('#fff') },
  dark: { ...base, '--p-text-color': hex('#f2f2f2'), '--p-content-background': hex('#0e0e10') },
}

function resolve(value: string, tokens: Record<string, Rgb>): Rgb {
  const v = value.trim()
  const variable = v.match(/^var\((--[\w-]+)\)$/)
  if (variable) return tokens[variable[1]]
  const mixed = v.match(/^color-mix\(in srgb, (.+?) (\d+)%, (.+)\)$/)
  if (mixed) return mix(resolve(mixed[1], tokens), Number(mixed[2]), resolve(mixed[3], tokens))
  if (v === 'black') return [0, 0, 0]
  if (v === 'white') return [255, 255, 255]
  return hex(v)
}

function declaration(selector: string, property: string): string {
  const rule = css.split('\n').find(line => line.startsWith(selector + ' {'))
  const match = rule?.match(new RegExp(`(?:^|[{;\\s])${property}:\\s*([^;}]+)`))
  if (!match) throw new Error(`${selector} has no ${property}`)
  return match[1]
}

const luminance = ([r, g, b]: Rgb) => {
  const f = (c: number) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const ratio = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe.each(Object.entries(schemes))('danger actions in the %s scheme', (_, tokens) => {
  it('solid danger button text reads at 4.5:1 at rest and on hover', () => {
    for (const selector of ['.kx-btn-danger', '.kx-btn-danger:hover:not(:disabled)']) {
      const bg = resolve(declaration(selector, 'background'), tokens)
      const fg = resolve(declaration('.kx-btn-danger', 'color'), tokens)
      expect(ratio(fg, bg), selector).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('quiet danger text reads at 4.5:1 on the page', () => {
    const fg = resolve(declaration('.kx-btn-quiet', 'color'), tokens)
    expect(ratio(fg, tokens['--p-content-background'])).toBeGreaterThanOrEqual(4.5)
  })

  it('danger context menu text reads at 4.5:1 on the page', () => {
    const fg = resolve(declaration('.kx-ctx-item.danger', 'color'), tokens)
    expect(ratio(fg, tokens['--p-content-background'])).toBeGreaterThanOrEqual(4.5)
  })
})

describe.each(Object.entries(schemes))('count chip in the %s scheme', (_, tokens) => {
  it('reads at 4.5:1 on its primary wash', () => {
    const primary = mix(hex('#d63a22'), tokens['--p-content-background'][0] > 128 ? 88 : 100, tokens['--p-content-background'][0] > 128 ? [0, 0, 0] : [0, 0, 0])
    const withPrimary = { ...tokens, '--p-primary-color': primary }
    const rule = css.split('\n')
    const start = rule.findIndex(line => line.startsWith('.kx-count {'))
    const block = rule.slice(start, start + 6).join(' ')
    const fg = resolve(block.match(/;\s*color:\s*(color-mix\([^;]+\));/)![1], withPrimary)
    const wash = mix(primary, 14, tokens['--p-content-background'])
    expect(ratio(fg, wash)).toBeGreaterThanOrEqual(4.5)
  })
})

describe.each(Object.entries(schemes))('PrimeVue danger button in the %s scheme', (_, tokens) => {
  it('paints white text on danger step 600 at rest and 700 on hover, at 4.5:1', () => {
    const rule = css.split('\n').filter(line => line.startsWith('.p-button.p-button-danger'))
    expect(rule.length).toBe(2)
    for (const line of rule) {
      const bg = resolve(line.match(/background:\s*(var\([^)]+\))/)![1], tokens)
      expect(ratio(tokens['--p-danger-contrast-color'], bg)).toBeGreaterThanOrEqual(4.5)
    }
  })
})
