// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { markRaw } from 'vue'
import type { PanelSlot, PanelTree } from '@wippy-fe/layout'
import { NARROW_BAR_HEIGHT, NAV_MIN_WIDTH, NAV_RAIL_WIDTH, NAV_WIDTH, buildShellLayout } from './shellLayout'

const components = { bar: markRaw({}), nav: markRaw({}), surface: markRaw({}), sessions: markRaw({}), chat: markRaw({}) }
const options = { sessionsRoute: false, horizontalNav: false, navCollapsed: false }

function navSlot(layout: ReturnType<typeof buildShellLayout>, name: 'md' | 'default') {
  const tree = layout.layouts[name] as { children: { panel?: string, size: string, fixed?: boolean, minSize?: string }[] }
  return tree.children.find(child => child.panel === 'nav')!
}

describe('buildShellLayout navigation width', () => {
  it('is a wide resizable column that cannot be dragged narrower than its labels need', () => {
    const slot = navSlot(buildShellLayout(options, components), 'md')
    expect(slot.size).toBe(NAV_WIDTH)
    expect(slot.minSize).toBe(NAV_MIN_WIDTH)
    expect(slot.fixed).toBeUndefined()
  })

  it('is a fixed rail when collapsed', () => {
    const slot = navSlot(buildShellLayout({ ...options, navCollapsed: true }, components), 'md')
    expect(slot.size).toBe(NAV_RAIL_WIDTH)
    expect(slot.fixed).toBe(true)
  })

  it('is a drawer on a narrow screen whatever the collapsed preference is', () => {
    const slot = navSlot(buildShellLayout({ ...options, navCollapsed: true }, components), 'default') as { display?: string }
    expect(slot.display).toBe('drawer-left')
  })
})

describe('buildShellLayout breakpoints', () => {
  it('declares a layout for every breakpoint the host knows, so no width falls back to a derived layout', () => {
    const layout = buildShellLayout(options, components)
    expect(layout.breakpoints).toBeDefined()
    for (const name of Object.keys(layout.breakpoints!)) {
      expect(layout.layouts[name], `layouts.${name}`).toBeDefined()
    }
    expect(layout.breakpoints).toHaveProperty('sm')
    expect(layout.layouts.sm).toEqual(layout.layouts.default)
  })
})

function slots(tree: PanelTree): PanelSlot[] {
  return tree.children.flatMap(child => 'panel' in child ? [child] : slots(child))
}

function inlineColumnOf(tree: PanelTree, panel: string): PanelTree | undefined {
  for (const child of tree.children) {
    if ('panel' in child) continue
    if (child.direction === 'vertical' && child.children.some(c => 'panel' in c && c.panel === panel)) return child
    const nested = inlineColumnOf(child, panel)
    if (nested) return nested
  }
  return undefined
}

describe('buildShellLayout narrow top bar', () => {
  for (const sessionsRoute of [false, true]) {
    it(`reserves a fixed row above the content for the menu button (${sessionsRoute ? 'sessions' : 'surface'})`, () => {
      const layout = buildShellLayout({ ...options, sessionsRoute }, components)
      for (const name of ['default', 'sm']) {
        const column = inlineColumnOf(layout.layouts[name], 'bar')
        expect(column, `layouts.${name}`).toBeDefined()
        const [bar, content] = column!.children
        expect(bar).toMatchObject({ panel: 'bar', size: NARROW_BAR_HEIGHT, fixed: true })
        expect('panel' in content).toBe(false)
      }
    })
  }

  it('is absent where the navigation is a column or a top band', () => {
    for (const opts of [options, { ...options, horizontalNav: true }]) {
      const layout = buildShellLayout(opts, components)
      for (const name of opts.horizontalNav ? ['default', 'sm', 'md', 'lg'] : ['md', 'lg'])
        expect(slots(layout.layouts[name]).some(slot => slot.panel === 'bar'), `layouts.${name}`).toBe(false)
    }
  })
})
