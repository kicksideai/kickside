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

// The page and text colours of the app's two schemes (app/static/css-variables.facade.json and the theme's defaults).
const SCHEMES = {
  light: { page: [255, 255, 255], text: [64, 64, 64], towards: 'black', end: [0, 0, 0] },
  dark: { page: rgb('#0c0e12'), text: rgb('#c9d1d9'), towards: 'white', end: [255, 255, 255] },
}

function rules(selector) {
  return [...tokens.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(([, found]) => found.replace(/\s+/g, '') === selector).map(([, , body]) => body)
}
const BLOCKS = {
  light: rules(':host,:root'),
  dark: [...rules(':host(:not(.w-theme-light)),:root:not(.w-theme-light)'), ...rules(':host(.w-theme-dark),:root.w-theme-dark')],
}

function share(block, severity, towards) {
  const found = new RegExp(`--kx-ink-${severity}: color-mix\\(in srgb, var\\(--p-${severity}-500\\) (\\d+)%, ${towards}\\);`).exec(block)
  assert.ok(found, `--kx-ink-${severity} is the app's own colour mixed towards ${towards}`)
  return Number(found[1]) / 100
}

// Text stands on the page, on the surface ladder up to its third tier, and on its own severity's wash over the page or a card.
function grounds(base, { page, text }) {
  const list = [0, 0.04, 0.08, 0.14].map(tier => [`the ${tier * 100}% surface`, mix(text, page, tier)])
  for (const wash of [0.12, 0.18]) {
    for (const under of [0, 0.08]) list.push([`a ${wash * 100}% wash over the ${under * 100}% surface`, mix(base, mix(text, page, under), wash)])
  }
  return list
}

test('both dark switches declare the same inks', () => {
  assert.equal(BLOCKS.light.length, 1)
  assert.equal(BLOCKS.dark.length, 2)
  const [system, forced] = BLOCKS.dark.map(block => block.match(/--kx-ink-[^;]+;/g))
  assert.equal(system?.length, SEVERITIES.length)
  assert.deepEqual(system, forced)
})

for (const [scheme, look] of Object.entries(SCHEMES)) {
  test(`in ${scheme} an ink reads at 4.5:1 on every ground, whatever colour the app gives the severity`, () => {
    for (const severity of SEVERITIES) {
      const part = share(BLOCKS[scheme][0], severity, look.towards)
      for (let r = 0; r <= 255; r += 51) for (let g = 0; g <= 255; g += 51) for (let b = 0; b <= 255; b += 51) {
        const ink = mix([r, g, b], look.end, part)
        for (const [where, ground] of grounds([r, g, b], look)) {
          assert.ok(contrast(ink, ground) >= 4.5, `${severity} from rgb(${r}, ${g}, ${b}) on ${where}: ${contrast(ink, ground).toFixed(2)}:1`)
        }
      }
    }
  })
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
