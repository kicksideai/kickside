// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RAIL_CATEGORIES_KEY, RAIL_COLLAPSED_KEY, RAIL_USER_KEY, useNavRail } from './navRail'

function memoryStore(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed))
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value) },
    data,
  }
}

function stubDrawer(matches: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: (_: string, listener: (event: MediaQueryListEvent) => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: (event: MediaQueryListEvent) => void) => listeners.delete(listener),
  }))
  return (next: boolean) => listeners.forEach(listener => listener({ matches: next } as MediaQueryListEvent))
}

function rail(store: ReturnType<typeof memoryStore>) {
  let api!: ReturnType<typeof useNavRail>
  const wrapper = mount(defineComponent({ setup() { api = useNavRail(store); return () => h('div') } }))
  return { api, wrapper }
}

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

describe('useNavRail', () => {
  it('starts in the saved state of the person who used the browser last', () => {
    stubDrawer(false)
    const store = memoryStore({ [RAIL_USER_KEY]: 'u-1', [`${RAIL_COLLAPSED_KEY}:u-1`]: '1', [`${RAIL_COLLAPSED_KEY}:u-2`]: '0' })
    expect(rail(store).api.railCollapsed.value).toBe(true)
  })

  it('keeps the choice saved before saving was per person', () => {
    stubDrawer(false)
    expect(rail(memoryStore({ [RAIL_COLLAPSED_KEY]: '1' })).api.railCollapsed.value).toBe(true)
  })

  it('saves a change under the person and gives another person their own state', () => {
    stubDrawer(false)
    const store = memoryStore({ [RAIL_USER_KEY]: 'u-1' })
    const { api } = rail(store)
    api.toggle()
    expect(store.data.get(`${RAIL_COLLAPSED_KEY}:u-1`)).toBe('1')
    api.bindPerson('u-2')
    expect(store.data.get(RAIL_USER_KEY)).toBe('u-2')
    expect(store.data.get(`${RAIL_COLLAPSED_KEY}:u-2`)).toBe('1')
    api.toggle()
    api.bindPerson('u-1')
    expect(api.collapsed.value).toBe(true)
    api.bindPerson('u-2')
    expect(api.collapsed.value).toBe(false)
  })

  it('shows the drawer expanded whatever the saved choice is', () => {
    const change = stubDrawer(true)
    const { api } = rail(memoryStore({ [RAIL_COLLAPSED_KEY]: '1' }))
    expect(api.collapsed.value).toBe(true)
    expect(api.railCollapsed.value).toBe(false)
    expect(api.drawer.value).toBe(true)
    change(false)
    expect(api.railCollapsed.value).toBe(true)
  })

  it('marks the width change as moving only while it runs', () => {
    stubDrawer(false)
    vi.useFakeTimers()
    const { api } = rail(memoryStore())
    api.toggle()
    expect(api.animating.value).toBe(true)
    vi.advanceTimersByTime(400)
    expect(api.animating.value).toBe(false)
  })

  it('remembers collapsed category groups per person', () => {
    stubDrawer(false)
    const store = memoryStore({ [RAIL_USER_KEY]: 'u-1' })
    const { api } = rail(store)
    api.toggleCategory('tools')
    expect([...api.collapsedCategories.value]).toEqual(['tools'])
    expect(store.data.get(`${RAIL_CATEGORIES_KEY}:u-1`)).toBe('["tools"]')
    api.toggleCategory('tools')
    expect(api.collapsedCategories.value.size).toBe(0)
    expect(rail(memoryStore({ [RAIL_USER_KEY]: 'u-1', [`${RAIL_CATEGORIES_KEY}:u-1`]: '["a","b"]' })).api.collapsedCategories.value).toEqual(new Set(['a', 'b']))
  })

  it('works without storage', () => {
    stubDrawer(false)
    let api!: ReturnType<typeof useNavRail>
    mount(defineComponent({ setup() { api = useNavRail(null); return () => h('div') } }))
    api.toggle()
    expect(api.railCollapsed.value).toBe(true)
  })
})
