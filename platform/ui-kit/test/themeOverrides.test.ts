// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'
import postcss from 'postcss'

const read = (name: string) => readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../package', name), 'utf8')

function specificityOf(selector: string): [number, number, number] {
  const clean = selector.replace(/::[\w-]+/g, '').trim()
  const ids = (clean.match(/#[\w-]+/g) ?? []).length
  const classes = (clean.match(/\.[\w-]+|\[[^\]]+\]|:[\w-]+/g) ?? []).length
  const types = (clean.replace(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|:[\w-]+/g, ' ').match(/[a-zA-Z][\w-]*/g) ?? []).length
  return [ids, classes, types]
}

function matchesClasses(selector: string, elementClasses: Set<string>): boolean {
  const clean = selector.trim()
  if (/[\s>+~#[:\]]/.test(clean)) return false
  const parts = clean.match(/\.[\w-]+/g)
  if (!parts || parts.join('') !== clean) return false
  return parts.every(part => elementClasses.has(part.slice(1)))
}

function resolveCascade(sheets: string[], elementClasses: string[]): Record<string, string> {
  const classSet = new Set(elementClasses)
  const winners = new Map<string, { value: string, spec: [number, number, number], order: number }>()
  let order = 0
  for (const css of sheets) {
    const root = postcss.parse(css)
    root.walkRules((rule) => {
      let best: [number, number, number] | null = null
      for (const selector of rule.selectors) {
        if (!matchesClasses(selector, classSet)) continue
        const spec = specificityOf(selector)
        if (!best || compareSpec(spec, best) > 0) best = spec
      }
      if (!best) return
      const spec = best
      rule.walkDecls((decl) => {
        order += 1
        const prev = winners.get(decl.prop)
        if (!prev || compareSpec(spec, prev.spec) > 0 || (compareSpec(spec, prev.spec) === 0 && order > prev.order)) {
          winners.set(decl.prop, { value: decl.value, spec, order })
        }
      })
    })
  }
  return Object.fromEntries([...winners.entries()].map(([k, v]) => [k, v.value]))
}

function compareSpec(a: [number, number, number], b: [number, number, number]): number {
  return (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2])
}

it.each(['before', 'after'])('keeps decorative tag colors when theme CSS loads %s', (order) => {
  const kit = document.createElement('style')
  kit.textContent = read('kx-tone.css')
  const theme = document.createElement('style')
  theme.textContent = '.p-tag { color: rgb(0, 0, 0); background: transparent; }'
  document.head.append(...(order === 'before' ? [theme, kit] : [kit, theme]))
  const root = document.createElement('div')
  root.style.cssText = '--p-text-muted-color: rgb(90, 90, 90); --p-text-color: rgb(30, 30, 30);'
  document.body.append(root)
  try {
    for (const tone of ['blue', 'violet', 'amber', 'neutral']) {
      root.innerHTML = `<span class="kx-tone-${tone}">Category</span><span class="p-tag kx-tone-${tone}">Category</span>`
      const [native, tag] = Array.from(root.children).map(el => getComputedStyle(el))
      expect(tag.color).toBe(native.color)
    }
  } finally {
    root.remove()
    kit.remove()
    theme.remove()
  }
})

// Happy DOM drops color-mix() declarations; keep the derived-fill contract here.
it.each(['blue', 'violet', 'amber', 'neutral'])('keeps the %s tone fill with its foreground override', (tone) => {
  const css = read('kx-tone.css')
  const selector = `.kx-tone-${tone}.kx-tone-${tone}`
  const rule = css.slice(css.indexOf(selector)).split('}')[0]
  expect(rule.startsWith(`${selector} {`)).toBe(true)
  const ink = tone === 'neutral' ? '--p-text-muted-color' : `--kx-tone-${tone}`
  const fill = tone === 'neutral' ? '--p-text-color' : ink
  const weight = tone === 'neutral' ? 10 : 13
  expect(rule).toContain(`color: var(${ink});`)
  expect(rule).toContain(`background-color: color-mix(in srgb, var(${fill}) ${weight}%, transparent);`)
})

it.each(['before', 'after'])('keeps small tag sizing when theme CSS loads %s', (order) => {
  const kit = read('kx-tag.css')
  const theme = '.p-tag { padding: 4px 10px; font-size: 14px; }'
  const sheets = order === 'before' ? [theme, kit] : [kit, theme]
  const resolved = resolveCascade(sheets, ['p-tag', 'kx-tag-sm'])
  expect(resolved.padding).toBe('1px 7px')
  expect(resolved['font-size']).toBe('10.5px')
})

it('declares focus-visible outline and halo overrides for PrimeVue buttons', () => {
  const css = read('focus.css')
  const block = (selector: string) => {
    const start = css.indexOf(selector)
    expect(start).toBeGreaterThanOrEqual(0)
    return css.slice(start).split('}')[0]
  }
  const halo = block('.p-button.kx-focus-halo:focus-visible')
  expect(halo).toContain('border-color: var(--p-focus-ring-color) !important;')
  expect(halo).toContain('outline: none !important;')
  expect(halo).toContain('box-shadow: var(--p-focus-ring-shadow) !important;')
  const outline = block('.p-button.kx-focus-outline:focus-visible')
  expect(outline).toContain('outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color) !important;')
  expect(outline).toContain('outline-offset: var(--p-focus-ring-offset) !important;')
  expect(outline).toContain('box-shadow: none !important;')
})
