// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { markRaw } from 'vue'
import { NAV_MIN_WIDTH, NAV_RAIL_WIDTH, NAV_WIDTH, buildShellLayout } from './shellLayout'

const components = { nav: markRaw({}), surface: markRaw({}), sessions: markRaw({}), chat: markRaw({}), mobilebar: markRaw({}) }
const options = { sessionsRoute: false, horizontalNav: false, navCollapsed: false }

type Node = { panel?: string, size: string, fixed?: boolean, minSize?: string, children?: Node[] }

function findPanel(node: Node, panel: string): Node | undefined {
  if (node.panel === panel) return node
  for (const child of node.children ?? []) {
    const found = findPanel(child, panel)
    if (found) return found
  }
}

function navSlot(layout: ReturnType<typeof buildShellLayout>, name: 'md' | 'default') {
  return findPanel(layout.layouts[name] as unknown as Node, 'nav')!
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

describe('buildShellLayout narrow screens', () => {
  type Tree = { direction: string, children: { panel?: string, size?: string, fixed?: boolean, children?: unknown[] }[] }
  const withBar = { ...components, mobilebar: markRaw({}) }

  it('gives the shell controls their own fixed row above the page', () => {
    const tree = buildShellLayout(options, withBar).layouts.default as Tree
    expect(tree.direction).toBe('vertical')
    expect(tree.children[0]).toMatchObject({ panel: 'mobilebar', fixed: true })
    expect(tree.children[1]).toMatchObject({ direction: 'horizontal' })
  })

  it('has no such row on a wide screen', () => {
    for (const name of ['md', 'lg'] as const) {
      const tree = buildShellLayout(options, withBar).layouts[name] as Tree
      expect(tree.direction).toBe('horizontal')
      expect(JSON.stringify(tree)).not.toContain('mobilebar')
    }
  })
})

describe('buildShellLayout phone breakpoint', () => {
  it('declares a layout for every breakpoint the host knows, so no width falls back to a derived layout', () => {
    const layout = buildShellLayout(options, components)
    for (const name of Object.keys(layout.breakpoints)) {
      expect(layout.layouts[name], `layouts.${name}`).toBeDefined()
    }
    expect(layout.breakpoints).toHaveProperty('sm')
  })

  it('declares the small layout itself, the same as the default, so the layout engine derives none', () => {
    const layout = buildShellLayout(options, components)
    expect(layout.layouts.sm).toBeDefined()
    expect(layout.layouts.sm).toEqual(layout.layouts.default)
  })
})
