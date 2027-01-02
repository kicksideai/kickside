// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import postcss from 'postcss'

const read = (name: string) => readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../package', name), 'utf8')

describe('shared checkbox', () => {
  const selectors: string[] = []
  const cursor = "input:where([type='checkbox']:not([role='switch'])):disabled"
  postcss.parse(read('kx-checkbox.css')).walkRules((rule) => {
    if (rule.selector !== cursor) selectors.push(...rule.selectors)
  })

  it('comes with the shared controls', () => {
    expect(read('kx-controls.css')).toContain('@import "./kx-checkbox.css";')
  })

  it('yields to any class and leaves switches alone', () => {
    expect(selectors.length).toBeGreaterThan(0)
    for (const selector of selectors) {
      expect(selector).toMatch(/^input:where\(\[type='checkbox'\]:not\(\[role='switch'\]\)[^)]*(?:\(:disabled\))?\)(?:::before)?$/)
    }
  })

  it('shows the blocked cursor on a disabled checkbox and sets nothing else there', () => {
    const declared: string[] = []
    postcss.parse(read('kx-checkbox.css')).walkRules(cursor, (rule) => { rule.walkDecls((decl) => { declared.push(`${decl.prop}: ${decl.value}`) }) })
    expect(declared).toEqual(['cursor: not-allowed'])
  })

  it('draws the checked, focused and disabled states', () => {
    for (const state of [':checked', ':focus-visible', ':disabled']) {
      expect(selectors.some(selector => selector.includes(state))).toBe(true)
    }
  })
})
