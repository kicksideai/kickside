// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = name => readFileSync(new URL(`../package/${name}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const tokens = read('kx-tokens.css')
const SEVERITIES = ['danger', 'warn', 'success', 'info', 'help']

const rgb = hex => [1, 3, 5].map(at => Number.parseInt(hex.slice(at, at + 2), 16))
const mix = (front, back, share) => front.map((channel, at) => channel * share + back[at] * (1 - share))
function luminance(color) {
  const [r, g, b] = color.map(value => value / 255).map(unit => unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

// Relative colours as browsers paint them: out-of-gamut channels are clipped.
function toOklch(color) {
  const [r, g, b] = color.map(value => value / 255).map(unit => unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}
function painted([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map(unit => Math.min(1, Math.max(0, unit))).map(unit => 255 * (unit <= 0.0031308 ? 12.92 * unit : 1.055 * unit ** (1 / 2.4) - 0.055))
}

// The page and text colours of the app's two schemes (app/static/css-variables.facade.json and the theme's defaults).
const SCHEMES = {
  light: { page: [255, 255, 255], text: [64, 64, 64] },
  dark: { page: rgb('#0c0e12'), text: rgb('#c9d1d9') },
}

const plain = tokens.replace(/@supports[^{]+\{[^{}]+\{([^{}]+)\}\s*\}/, '')
const limited = /@supports \(color: oklch\(from red clamp\(0, l, 1\) c h\)\) \{\s*:host,\s*:root \{([^{}]+)\}\s*\}/.exec(tokens)?.[1] ?? ''
function rules(selector) {
  return [...plain.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(([, found]) => found.replace(/\s+/g, '') === selector).map(([, , body]) => body)
}
const BLOCKS = {
  light: rules(':host,:root'),
  dark: [...rules(':host(:not(.w-theme-light)),:root:not(.w-theme-light)'), ...rules(':host(.w-theme-dark),:root.w-theme-dark')],
}
const value = (block, name) => new RegExp(`${name}: ([^;]+);`).exec(block)?.[1]
const LIMITS = ['--kx-ink-end', '--kx-ink-darkest', '--kx-ink-lightest']

// The two definitions of an ink, as functions of the app's colour in a scheme.
const DEFINITIONS = {
  'the mix every browser reads': (severity, limits) => {
    const share = new RegExp(`^color-mix\\(in srgb, var\\(--p-${severity}-500\\) (\\d+)%, var\\(--kx-ink-end\\)\\)$`).exec(value(BLOCKS.light[0], `--kx-ink-${severity}`))
    assert.ok(share, `--kx-ink-${severity} mixes the app's own colour`)
    return base => mix(base, { black: [0, 0, 0], white: [255, 255, 255] }[limits[0]], Number(share[1]) / 100)
  },
  'the lightness limit': (severity, limits) => {
    assert.equal(value(limited, `--kx-ink-${severity}`), `oklch(from var(--p-${severity}-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)`)
    const [darkest, lightest] = limits.slice(1).map(Number)
    return base => { const [L, a, b] = toOklch(base); return painted([Math.min(lightest, Math.max(darkest, L)), a, b]) }
  },
}

// Text stands on the page, on the surface ladder up to its third tier, and on its own severity's wash over the page or a card.
function grounds(base, { page, text }) {
  const list = [0, 0.04, 0.08, 0.14].map(tier => [`the ${tier * 100}% surface`, mix(text, page, tier)])
  for (const wash of [0.12, 0.18]) {
    for (const under of [0, 0.08]) list.push([`a ${wash * 100}% wash over the ${under * 100}% surface`, mix(base, mix(text, page, under), wash)])
  }
  return list
}
const STEPS = [0, 51, 102, 153, 204, 255]
const BASES = [...STEPS.flatMap(r => STEPS.flatMap(g => STEPS.map(b => [r, g, b]))), ...['#dc2626', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#fde047', '#fef08a', '#78350f'].map(rgb)]

test('both dark switches set the same limits', () => {
  assert.equal(BLOCKS.light.length, 1)
  assert.equal(BLOCKS.dark.length, 2)
  const [system, forced] = BLOCKS.dark.map(block => LIMITS.map(name => value(block, name)))
  assert.ok(system.every(Boolean))
  assert.deepEqual(system, forced)
})

for (const [scheme, look] of Object.entries(SCHEMES)) {
  for (const [name, define] of Object.entries(DEFINITIONS)) {
    test(`in ${scheme}, ${name} reads at 4.5:1 on every ground, whatever colour the app gives the severity`, () => {
      const limits = LIMITS.map(limit => value(BLOCKS[scheme][0], limit))
      for (const severity of SEVERITIES) {
        const ink = define(severity, limits)
        for (const base of BASES) {
          for (const [where, ground] of grounds(base, look)) {
            const found = contrast(ink(base), ground)
            assert.ok(found >= 4.5, `${severity} from rgb(${base}) on ${where}: ${found.toFixed(2)}:1`)
          }
        }
      }
    })
  }
}

test('a sheet that colours text with an ink brings the tokens along', () => {
  for (const sheet of ['kx-controls.css', 'kx-state.css']) {
    assert.match(read(sheet), /var\(--kx-ink-danger\)/)
    assert.match(read(sheet), /^\s*@import "\.\/kx-tokens\.css";/)
  }
})

test('the danger button keeps a dark fill under its white label on hover', () => {
  const hover = /\.kx-btn-danger:hover:not\(:disabled\) \{ background: color-mix\(in srgb, var\(--p-danger-600\) (\d+)%, var\(--p-surface-950\)\)/.exec(read('kx-controls.css'))
  assert.ok(hover, 'the fill darkens the resting fill in both schemes')
  // The theme's 600 step is 80% of the base over black.
  for (const base of ['#dc2626', '#ef4444']) {
    const resting = mix(rgb(base), [0, 0, 0], 0.8)
    assert.ok(contrast([255, 255, 255], mix(resting, rgb('#0a0a0a'), Number(hover[1]) / 100)) >= 4.5)
  }
})

test('a count reads at 4.5:1 on its tint, in a selected and an unselected segment', () => {
  // The app's primary colour: 88% of its base over black in light, 70% over white in dark.
  const base = rgb('#d63a22')
  const primary = { light: mix(base, [0, 0, 0], 0.88), dark: mix(base, [255, 255, 255], 0.7) }
  for (const name of ['kx-count', 'kx-seg-count']) {
    const rule = new RegExp(`\\.${name} \\{([^}]+)\\}`).exec(read('kx-controls.css'))[1]
    const tint = Number(/background: color-mix\(in srgb, var\(--p-primary-color\) (\d+)%, transparent\)/.exec(rule)[1]) / 100
    const share = Number(/[^-]color: color-mix\(in srgb, var\(--p-primary-color\) (\d+)%, var\(--p-text-color\)\)/.exec(rule)?.[1] ?? 100) / 100
    for (const [scheme, { page, text }] of Object.entries(SCHEMES)) {
      for (const under of [0, 0.08]) {
        const found = contrast(mix(primary[scheme], text, share), mix(primary[scheme], mix(text, page, under), tint))
        assert.ok(found >= 4.5, `${name} in ${scheme} over the ${under * 100}% surface: ${found.toFixed(2)}:1`)
      }
    }
  }
})
