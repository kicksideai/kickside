// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import AppNavigation from './AppNavigation.vue'

vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: vi.fn() }))

const system = {
  id: 'system', path: '/system', label: 'System', icon: 'tabler:settings',
  route_name: 'system', category: '', order: 0, surface: 'system',
}

describe('New chat navigation', () => {
  it.each(['vertical', 'horizontal'] as const)('uses keyboard and DOM order in the %s layout', async (layout) => {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: { template: '<div />' } }] })
    await router.push('/')
    const wrapper = mount(AppNavigation, {
      global: { plugins: [router] },
      props: {
        layout, appTitle: 'Kickside', markUrl: '/logo.svg', isNewChatRoute: false,
        renderableCategories: [{ key: '', label: '', order: 0, collapsed: false, items: [system] }],
        navItems: [system], loaded: true, navError: null, railCollapsed: false,
        collapsedCats: new Set<string>(), currentUser: null, accountItems: [],
      },
    })
    const buttonLabels = () => wrapper.findAll('nav button').map(button => button.text())
    expect(buttonLabels()).toEqual(['New chat', 'System'])
    await wrapper.setProps({ newChat: { visible: true, placement: 'last' } })
    expect(buttonLabels()).toEqual(['System', 'New chat'])
    await wrapper.findAll('nav button')[1].trigger('click')
    expect(wrapper.emitted('new-chat')).toHaveLength(1)
    await wrapper.setProps({ newChat: { visible: false, placement: 'last' } })
    expect(buttonLabels()).toEqual(['System'])
    wrapper.unmount()
  })
})

describe('Chat entry', () => {
  const chat = {
    id: 'kickside.sessions:nav_item', path: '/sessions', label: 'Chat', icon: 'tabler:message-circle',
    route_name: 'sessions', category: '', order: 10, render: 'component', component_tag: 'kickside-sessions',
  }

  async function mountWith(layout: 'vertical' | 'horizontal', newChat: { visible: boolean, placement: 'first' | 'last' }, path = '/') {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:rest(.*)*', component: { template: '<div />' } }] })
    await router.push(path)
    return mount(AppNavigation, {
      global: { plugins: [router] },
      props: {
        layout, appTitle: 'Kickside', markUrl: '/logo.svg', isNewChatRoute: false, newChat,
        renderableCategories: [{ key: '', label: '', order: 0, collapsed: false, items: [chat, system] }],
        navItems: [chat, system], loaded: true, navError: null, railCollapsed: false,
        collapsedCats: new Set<string>(), currentUser: null, accountItems: [],
      },
    })
  }

  it.each(['vertical', 'horizontal'] as const)('is one entry with a "+" and no separate New chat row in the %s layout', async (layout) => {
    const wrapper = await mountWith(layout, { visible: true, placement: 'first' })
    const labels = wrapper.findAll('nav button').map(button => button.attributes('aria-label') || button.text())
    expect(labels).toEqual(['Chat', 'New chat', 'System'])
    expect(wrapper.findAll('nav button').filter(button => button.text() === 'New chat')).toHaveLength(0)
    await wrapper.find('button[aria-label="New chat"]').trigger('click')
    expect(wrapper.emitted('new-chat')).toHaveLength(1)
    expect(wrapper.emitted('navigate')).toBeUndefined()
    await wrapper.findAll('nav button')[0].trigger('click')
    expect(wrapper.emitted('navigate')).toEqual([['/sessions']])
    wrapper.unmount()
  })

  it.each(['vertical', 'horizontal'] as const)('has no "+" when New chat is hidden in Appearance (%s)', async (layout) => {
    const wrapper = await mountWith(layout, { visible: false, placement: 'first' })
    expect(wrapper.findAll('nav button').map(button => button.text())).toEqual(['Chat', 'System'])
    expect(wrapper.find('button[aria-label="New chat"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('marks Chat current on a conversation address and keeps the "+" out of the current state', async () => {
    const wrapper = await mountWith('vertical', { visible: true, placement: 'first' }, '/sessions/abc')
    const entry = wrapper.findAll('nav button')[0]
    expect(entry.attributes('aria-current')).toBe('page')
    expect(wrapper.find('button[aria-label="New chat"]').attributes('aria-current')).toBeUndefined()
    wrapper.unmount()
  })
})

describe('Collapsed menu', () => {
  const chat = {
    id: 'kickside.sessions:nav_item', path: '/sessions', label: 'Chat', icon: 'tabler:message-circle',
    route_name: 'sessions', category: '', order: -10, render: 'component', component_tag: 'kickside-sessions',
  }

  async function mountRail(railCollapsed: boolean, extra: Record<string, unknown> = {}) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:rest(.*)*', component: { template: '<div />' } }] })
    await router.push('/')
    return mount(AppNavigation, {
      global: { plugins: [router] },
      props: {
        layout: 'vertical', appTitle: 'Kickside', markUrl: '/logo.svg', isNewChatRoute: false,
        newChat: { visible: true, placement: 'first' },
        renderableCategories: [{ key: '', label: '', order: 0, collapsed: false, items: [chat, system] }],
        navItems: [chat, system], loaded: true, navError: null, railCollapsed,
        collapsedCats: new Set<string>(), currentUser: null, accountItems: [], ...extra,
      },
    })
  }

  it('renders the same rows and controls collapsed and expanded', async () => {
    const expanded = await mountRail(false)
    const collapsed = await mountRail(true)
    const shape = (wrapper: typeof expanded) => wrapper.findAll('aside button').map(button => button.attributes('aria-label') || button.text())
    expect(shape(collapsed)).toEqual(shape(expanded))
    expect(collapsed.find('aside').classes()).toContain('rail--collapsed')
    expect(expanded.find('aside').classes()).not.toContain('rail--collapsed')
    expanded.unmount()
    collapsed.unmount()
  })

  it('has one toggle that reports the state and asks the shell to change it', async () => {
    for (const railCollapsed of [false, true]) {
      const wrapper = await mountRail(railCollapsed)
      const toggle = wrapper.find('button.rail-toggle')
      expect(toggle.attributes('aria-expanded')).toBe(String(!railCollapsed))
      expect(toggle.attributes('aria-controls')).toBe('app-rail-nav')
      await toggle.trigger('click')
      expect(wrapper.emitted('toggle-collapsed')).toHaveLength(1)
      wrapper.unmount()
    }
  })

  it('has no toggle in the drawer', async () => {
    const wrapper = await mountRail(false, { collapsible: false })
    expect(wrapper.find('button.rail-toggle').exists()).toBe(false)
    wrapper.unmount()
  })

  it('keeps the "+" of the Chat entry in the row tooltip of the collapsed menu', async () => {
    const wrapper = await mountRail(true)
    const entry = wrapper.findAll('.rail-item')[0]
    expect(entry.find('.rail-peek button[aria-label="New chat"]').exists()).toBe(true)
    await entry.find('.rail-peek button').trigger('click')
    expect(wrapper.emitted('new-chat')).toHaveLength(1)
    expect(wrapper.findAll('.rail-item')[1].find('.rail-peek button').exists()).toBe(false)
    wrapper.unmount()
  })
})

describe('Entry of a host page', () => {
  const setup = {
    id: 'first_run_setup', path: '/setup/continue', label: 'Finish setup', icon: 'tabler:sparkles',
    route_name: 'first_run_setup', category: '', order: 5,
  }

  async function mountWith(hostOwns?: (path: string) => boolean) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:rest(.*)*', component: { template: '<div />' } }] })
    await router.push('/')
    return mount(AppNavigation, {
      global: { plugins: [router] },
      props: {
        layout: 'vertical', appTitle: 'Kickside', markUrl: '/logo.svg', isNewChatRoute: false,
        renderableCategories: [{ key: '', label: '', order: 0, collapsed: false, items: [setup, system] }],
        navItems: [setup, system], loaded: true, navError: null, railCollapsed: false,
        collapsedCats: new Set<string>(), currentUser: null, accountItems: [],
        ...(hostOwns ? { hostOwns } : {}),
      },
    })
  }

  const entry = (wrapper: Awaited<ReturnType<typeof mountWith>>) => wrapper.findAll('nav button').find(button => button.text().includes('Finish setup'))!

  it('opens the path a host page owns', async () => {
    const wrapper = await mountWith(path => path === '/setup/continue')
    expect(entry(wrapper).attributes('disabled')).toBeUndefined()
    await entry(wrapper).trigger('click')
    expect(wrapper.emitted('navigate')).toEqual([['/setup/continue']])
    wrapper.unmount()
  })

  it('stays unavailable when neither the bundle nor a host page renders it', async () => {
    const wrapper = await mountWith()
    expect(entry(wrapper).attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })
})
