// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const tokens = readFileSync(new URL('../package/kx-tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const rgb = hex => [1, 3, 5].map(at => Number.parseInt(hex.slice(at, at + 2), 16))
const mix = (front, back, share) => front.map((channel, at) => channel * share + back[at] * (1 - share))
const linear = value => value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4
const byte = unit => Math.round(255 * (unit <= 0.0031308 ? 12.92 * unit : 1.055 * unit ** (1 / 2.4) - 0.055))
const luminance = color => color.map(linear).reduce((sum, unit, at) => sum + unit * [0.2126, 0.7152, 0.0722][at], 0)
function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

// The app's two schemes, with the step of the primary each one uses (app/static/css-variables.facade.json).
const SCHEMES = {
  light: { page: [255, 255, 255], text: [64, 64, 64], step: tone => mix(tone, [0, 0, 0], 0.88) },
  dark: { page: rgb('#0c0e12'), text: rgb('#c9d1d9'), step: tone => mix(tone, [255, 255, 255], 0.7) },
}
const supported = /@supports \(color: color\([^{]+\{\s*:host,\s*:root \{([^{}]+)\}\s*\}/.exec(tokens)?.[1] ?? ''
const rules = selector => [...tokens.matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(([, found]) => found.replace(/\s+/g, '') === selector).map(([, , body]) => body)
const LIGHT = rules(':host,:root')[0]
const DARK = [...rules(':host(:not(.w-theme-light)),:root:not(.w-theme-light)'), ...rules(':host(.w-theme-dark),:root.w-theme-dark')]
const value = (block, name) => new RegExp(`${name}: ([^;]+);`).exec(block)?.[1]
const LIMITS = ['--kx-primary-darkest', '--kx-primary-lightest', '--kx-tint-ground']

// The definition as CSS computes it on linear light: scaled down to the highest luminance, then mixed towards white up to the lowest.
function ink(color, scheme) {
  const [darkest, lightest] = LIMITS.slice(0, 2).map(name => Number(value(scheme === 'light' ? LIGHT : DARK[0], name)))
  const y = luminance(color)
  const down = Math.min(1, lightest / Math.max(y, 0.0001))
  const up = Math.min(1, (1 - darkest) / Math.max(1 - y, 0.0001))
  return color.map(linear).map(unit => 1 - (1 - unit * down) * up).map(byte)
}

test('the ink scales every axis of the primary by the same two factors', () => {
  const axis = (channel, white) => `calc(${white} - (${white} - ${channel} * min(1, var(--kx-primary-lightest) / max(y, .0001))) * min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))`
  const wanted = `color(from var(--p-primary-color) xyz-d65 ${axis('x', '.9505')} ${axis('y', '1')} ${axis('z', '1.0891')})`
  assert.equal(value(supported, '--kx-ink-primary')?.replace(/\s+/g, ' '), wanted)
  assert.equal(value(LIGHT, '--kx-ink-primary'), 'var(--p-primary-color)')
})

test('both dark switches set the same limits', () => {
  const [system, forced] = DARK.map(block => LIMITS.map(name => value(block, name)))
  assert.ok(system.every(Boolean))
  assert.deepEqual(system, forced)
})

test('the primary KickSide ships with is not changed', () => {
  for (const [scheme, { step }] of Object.entries(SCHEMES)) {
    const own = step(rgb('#d63a22')).map(Math.round)
    assert.deepEqual(ink(own, scheme), own, scheme)
  }
})

const STEPS = [0, 51, 102, 153, 204, 255]
const TONES = [...STEPS.flatMap(r => STEPS.flatMap(g => STEPS.map(b => [r, g, b]))), ...['#d63a22', '#fde047', '#1e3a8a'].map(rgb)]
for (const [scheme, { page, text, step }] of Object.entries(SCHEMES)) {
  test(`in ${scheme} the ink reads at 4.5:1 on the page, on every surface and on a tint up to 13%, whatever tone a person picks`, () => {
    const onPage = value(scheme === 'light' ? LIGHT : DARK[0], '--kx-tint-ground') === 'var(--p-content-background)'
    for (const tone of TONES) {
      const primary = step(tone).map(Math.round)
      const color = ink(primary, scheme)
      const grounds = [0, 0.04, 0.08, 0.14].map(tier => [`the ${tier * 100}% surface`, mix(text, page, tier)])
      for (const tint of [0.05, 0.1, 0.13]) for (const under of onPage ? [0] : [0, 0.04, 0.08]) grounds.push([`a ${tint * 100}% tint over the ${under * 100}% surface`, mix(primary, mix(text, page, under), tint)])
      for (const [where, ground] of grounds) assert.ok(contrast(color, ground) >= 4.5, `rgb(${tone}) on ${where}: ${contrast(color, ground).toFixed(2)}:1`)
    }
  })
}
