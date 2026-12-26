// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'

const { api, listeners } = vi.hoisted(() => ({
  api: { get: vi.fn(), delete: vi.fn(), toast: vi.fn(), interceptors: { response: { use: vi.fn(() => 0), eject: vi.fn() } } },
  listeners: new Map<string, () => void>(),
}))
vi.mock('../composables/useWippy', () => ({
  useApi: () => api,
  useHost: () => ({
    toast: api.toast,
    layout: { broadcast: vi.fn(), on: () => () => {}, closeDrawer: vi.fn(), updatePanel: vi.fn(), snapshot: null },
    startChat: vi.fn(),
    openSession: vi.fn(),
  }),
  useWippy: () => ({ on: (topic: string, handler: () => void) => {
    listeners.set(topic, handler)
    return () => listeners.delete(topic)
  } }),
}))
vi.mock('@wippy-fe/proxy', () => ({ on: () => () => {} }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ path: '/system', fullPath: '/system', query: {} }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}))
vi.mock('./useShellBranding', () => ({ useShellBranding: () => ({
  markUrl: ref(''), appTitle: ref('Workspace'), applyBranding: vi.fn(),
}) }))
vi.mock('./useShellAccount', () => ({ useShellAccount: () => ({
  currentUser: ref({ email: 'admin@example.test', full_name: 'Administrator' }), accountItems: ref([]), profileOpen: ref(false), profileWcOpen: ref(false),
  profileWcHost: ref(null), toggleProfile: vi.fn(), openComponentModal: vi.fn(), openProfile: vi.fn(),
  closeProfile: vi.fn(), loadAccountItems: vi.fn(), fetchMe: vi.fn(), logout: vi.fn(),
}) }))
vi.mock('./useToneOverlay', () => ({ useToneOverlay: () => ({ start: vi.fn(), stop: vi.fn() }) }))
vi.mock('@wippy-fe/layout', () => ({
  LayoutManager: class { setLayout() {} },
  LayoutManagerView: defineComponent({ setup: () => () => h('div', [
    'nav', 'surface', 'sessions', 'chat',
  ].map(name => h('div', { id: 'kickside-layout-' + name }))) }),
}))
vi.mock('./BufferedSurfaceHost.vue', () => ({ default: { render: () => null } }))
vi.mock('./CommandPalette.vue', () => ({ default: { render: () => null } }))
vi.mock('./ChatPanel.vue', () => ({ default: { render: () => null } }))
vi.mock('./ArtifactsGalleryPanel.vue', () => ({ default: { render: () => null } }))
import { useSurfaces } from '../composables/useSurfaces'

const items = [
  { id: 'one', label: 'First tool', path: '/one', route_name: 'one', category: '', order: 0, icon: 'tabler:tool' },
  { id: 'two', label: 'Second tool', path: '/two', route_name: 'two', category: '', order: 10, icon: 'tabler:tool' },
]

import App from './app.vue'
import AppNavigation from './AppNavigation.vue'
import PrimeVue from 'primevue/config'

describe('shell navigation after appearance saves', () => {
  it('renders each saved category membership without replacing the shell', async () => {
    const surfaces = useSurfaces()
    surfaces.loaded.value = true
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    api.get.mockClear()
    const shell = wrapper.element
    for (const count of [1, 2]) {
      api.get.mockResolvedValueOnce({ data: {
        success: true, layout: 'horizontal', items,
        categories: [
          { key: '', label: '', order: 0, collapsed: false, items: items.slice(count) },
          { key: 'tools', label: 'Workspace tools', order: 10, collapsed: false, items: items.slice(0, count) },
        ],
      } })
      listeners.get('nav.changed')!()
      await vi.advanceTimersByTimeAsync(0)
      await flushPromises()
      expect(wrapper.element).toBe(shell)
      const nav = document.querySelector('header[aria-label="App navigation"]')!
      const category = Array.from(nav.querySelectorAll('button')).find(button => button.textContent?.includes('Workspace tools'))!
      if (category.getAttribute('aria-expanded') !== 'true') category.click()
      await flushPromises()
      const menu = document.getElementById('app-category-menu')!
      expect(menu.textContent).toContain('First tool')
      expect(menu.textContent?.includes('Second tool')).toBe(count === 2)
    }
    expect(api.get).toHaveBeenCalledTimes(2)
    wrapper.unmount()
    expect(listeners.has('nav.changed')).toBe(false)
  })

  it('draws no chat of its own off /sessions and releases its layout listener', async () => {
    // The chat there is the host's `chat` panel, with its own edge tab.
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()

    expect(document.querySelector('[aria-label="Open chat"]')).toBeNull()
    expect(document.querySelector('.chat-panel')).toBeNull()
    expect(document.getElementById('kickside-layout-chat')?.childElementCount).toBe(0)
    expect(listeners.has('@layout-change')).toBe(true)

    wrapper.unmount()
    expect(listeners.has('@layout-change')).toBe(false)
  })
})

describe('horizontal category popup', () => {
  const category = (key: string, label: string, entries: typeof items) =>
    ({ key, label, order: 0, collapsed: false, items: entries })
  const tools = category('tools', 'Workspace tools', [items[0]])
  const more = category('more', 'Secondary tools', [items[1]])

  async function open() {
    const wrapper = mount(AppNavigation, {
      attachTo: document.body,
      global: { plugins: [PrimeVue], stubs: { transition: false, Icon: true } },
      props: {
        layout: 'horizontal', appTitle: 'Workspace', markUrl: '', isNewChatRoute: false,
        renderableCategories: [tools, more], navItems: items, loaded: true, navError: null,
        railCollapsed: false, collapsedCats: new Set<string>(), currentUser: null, accountItems: [],
      },
    })
    const trigger = (label: string) => Array.from(document.querySelectorAll<HTMLButtonElement>('button[aria-controls="app-category-menu"]'))
      .find(button => button.textContent?.includes(label))!
    const menu = () => document.querySelector<HTMLElement>('#app-category-menu [role="menu"]')
    const settle = async () => { await flushPromises(); await vi.advanceTimersByTimeAsync(500); await flushPromises() }
    const press = async (label: string) => { trigger(label).click(); await settle() }
    await press('Workspace tools')
    return { wrapper, trigger, menu, settle, press }
  }

  it('closes on Escape and returns focus to its category button', async () => {
    const view = await open()
    expect(view.trigger('Workspace tools').getAttribute('aria-expanded')).toBe('true')
    view.menu()!.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape', bubbles: true }))
    await view.settle()
    expect(view.menu()).toBeNull()
    expect(view.trigger('Workspace tools').getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(view.trigger('Workspace tools'))
    view.wrapper.unmount()
  })

  it('closes on a click outside of it', async () => {
    const view = await open()
    document.body.click()
    await view.settle()
    expect(view.menu()).toBeNull()
    view.wrapper.unmount()
  })

  it('stays open and follows a live rename of its category', async () => {
    const view = await open()
    await view.wrapper.setProps({ renderableCategories: [{ ...tools, label: 'Updated workspace tools' }, more] })
    await view.settle()
    expect(view.menu()).not.toBeNull()
    expect(document.querySelector('#app-category-menu [aria-label="Updated workspace tools"]')).not.toBeNull()
    expect(view.menu()!.textContent).toContain('First tool')
    view.wrapper.unmount()
  })

  it('moves to the other category button when the person switches categories', async () => {
    const view = await open()
    await view.press('Secondary tools')
    expect(view.menu()!.textContent).toContain('Second tool')
    expect(view.menu()!.textContent).not.toContain('First tool')
    view.menu()!.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape', bubbles: true }))
    await view.settle()
    expect(document.activeElement).toBe(view.trigger('Secondary tools'))
    view.wrapper.unmount()
  })
})
