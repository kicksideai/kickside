// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { markRaw } from 'vue'
import { NAV_MIN_WIDTH, NAV_RAIL_WIDTH, NAV_WIDTH, buildShellLayout } from './shellLayout'

const components = { nav: markRaw({}), surface: markRaw({}), sessions: markRaw({}), chat: markRaw({}) }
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
    for (const name of Object.keys(layout.breakpoints)) {
      expect(layout.layouts[name], `layouts.${name}`).toBeDefined()
    }
    expect(layout.breakpoints).toHaveProperty('sm')
    expect(layout.layouts.sm).toEqual(layout.layouts.default)
  })
})
