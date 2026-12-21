// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, reactive, ref } from 'vue'

const state = vi.hoisted(() => ({
  route: null as any,
  push: vi.fn(),
  broadcast: vi.fn(),
  closeDrawer: vi.fn(),
  updatePanel: vi.fn(),
  startChat: vi.fn(),
  openSession: vi.fn(),
  snapshot: null as unknown,
  layouts: [] as any[],
  wippyHandlers: new Map<string, (payload: any) => void>(),
}))
vi.mock('vue-router', () => ({ useRoute: () => state.route, useRouter: () => ({ push: state.push, replace: state.push }) }))
vi.mock('../composables/useWippy', () => ({
  useApi: () => ({ interceptors: { response: { use: vi.fn(() => 0), eject: vi.fn() } } }),
  useHost: () => ({
    layout: {
      broadcast: state.broadcast,
      on: () => () => {},
      closeDrawer: state.closeDrawer,
      updatePanel: state.updatePanel,
      get snapshot() { return state.snapshot },
    },
    startChat: state.startChat,
    openSession: state.openSession,
  }),
  useWippy: () => ({
    on: (topic: string, handler: (payload: any) => void) => {
      state.wippyHandlers.set(topic, handler)
      return vi.fn()
    },
    loadByTagName: async () => undefined,
  }),
}))
vi.mock('../composables/useSurfaces', () => ({ useSurfaces: () => ({
  renderableCategories: ref([]), navItems: ref([]), layout: ref('vertical'), home: ref(''),
  splash: ref(null), splashError: ref(''), splashSaving: ref(false), loaded: ref(true), error: ref(''),
  loadNav: async () => undefined, reloadNav: async () => undefined,
  dismissSplash: vi.fn(), advanceSplash: vi.fn(),
}) }))
vi.mock('./useShellBranding', () => ({ useShellBranding: () => ({
  markUrl: ref(''), appTitle: ref('KickSide'), applyBranding: vi.fn(),
}) }))
vi.mock('./useShellAccount', () => ({ useShellAccount: () => ({
  currentUser: ref(null), accountItems: ref([]), profileOpen: ref(false), profileWcOpen: ref(false),
  profileWcHost: ref(null), toggleProfile: vi.fn(), openComponentModal: vi.fn(), openProfile: vi.fn(),
  closeProfile: vi.fn(), loadAccountItems: vi.fn(), userInitials: vi.fn(), fetchMe: vi.fn(), logout: vi.fn(),
}) }))
vi.mock('./useToneOverlay', () => ({ useToneOverlay: () => ({ start: vi.fn(), stop: vi.fn() }) }))
vi.mock('@wippy-fe/layout', () => ({
  LayoutManager: class {
    constructor(layout: unknown) { state.layouts.push(layout) }
    setLayout(layout: unknown) { state.layouts.push(layout) }
  },
  LayoutManagerView: defineComponent({ setup: () => () => h('div', [
    h('div', { id: 'kickside-layout-bar' }, [h(ShellBar)]),
    ...['nav', 'surface', 'sessions', 'chat'].map(name => h('div', { id: 'kickside-layout-' + name })),
  ]) }),
}))
vi.mock('./BufferedSurfaceHost.vue', () => ({ default: defineComponent({
  setup: () => () => h('section', { class: 'generic-component-page' }, [h('kickside-sessions')]),
}) }))
vi.mock('./ChatPanel.vue', () => ({ default: defineComponent({
  name: 'ChatPanel', props: ['generation', 'sessionId', 'startToken'],
  setup: () => () => h('div', { class: 'chat-test-panel' }),
}) }))
vi.mock('./CommandPalette.vue', () => ({ default: { render: () => null } }))
vi.mock('./AppNavigation.vue', () => ({ default: { render: () => null } }))
vi.mock('./ArtifactsGalleryPanel.vue', () => ({ default: { render: () => null } }))

import App from './app.vue'
import ChatPanel from './ChatPanel.vue'
import ShellBar from './ShellBar.vue'

function intent(element: Element, name: string, detail?: unknown) {
  element.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }))
}

const lastLayout = () => state.layouts.at(-1)

/** A host layout snapshot whose `chat` panel is a drawer, open or closed. */
function chatDrawerSnapshot(open: boolean) {
  return {
    activeBreakpoint: 'default',
    layouts: { default: { children: [{ panel: 'main' }, { panel: 'chat', display: 'drawer-right' }] } },
    panels: { chat: { drawerOpen: open } },
  }
}

describe('chat actions from mounted components', () => {
  beforeAll(() => {
    if (!customElements.get('kickside-sessions')) customElements.define('kickside-sessions', class extends HTMLElement {})
  })
  beforeEach(() => {
    state.route = reactive({ path: '/session-manager', fullPath: '/session-manager', query: {} })
    state.push.mockReset().mockImplementation(async (path: string) => {
      state.route.path = path
      state.route.fullPath = path
    })
    state.broadcast.mockClear()
    state.closeDrawer.mockClear()
    state.updatePanel.mockClear()
    state.startChat.mockClear()
    state.openSession.mockClear()
    state.snapshot = null
    state.layouts = []
    state.wippyHandlers.clear()
  })
  afterEach(() => vi.restoreAllMocks())

  it('resets chat once when New chat comes from a generic component page', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const element = wrapper.get('.generic-component-page kickside-sessions').element
    intent(element, 'kickside-chat-open', { kind: 'session', sessionId: 'saved-session' })
    await flushPromises()
    // Off /sessions the chat is the host panel: the request goes to the host,
    // and this page mounts no chat of its own.
    expect(state.openSession).toHaveBeenCalledWith('saved-session', { sidebar: true })
    expect(wrapper.findComponent(ChatPanel).exists()).toBe(false)
    expect(state.push).not.toHaveBeenCalled()

    intent(element, 'new-chat')
    await flushPromises()
    expect(state.updatePanel).toHaveBeenCalledTimes(1)
    expect(state.updatePanel).toHaveBeenCalledWith('chat', { props: { sessionId: null, startRequest: null } })
    expect(state.route.path).toBe('/sessions')
    expect(wrapper.findComponent(ChatPanel).props('sessionId')).toBe('')
    expect(wrapper.findComponent(ChatPanel).props('generation')).toBe(1)
  })

  it('resets chat once when New chat comes from the Sessions panel', async () => {
    state.route.path = state.route.fullPath = '/sessions/saved-session'
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const element = wrapper.get('.sessions-panel kickside-sessions').element
    expect(wrapper.findComponent(ChatPanel).props('sessionId')).toBe('saved-session')
    intent(element, 'new-chat')
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).props('sessionId')).toBe('')
    expect(wrapper.findComponent(ChatPanel).props('generation')).toBe(1)
    expect(state.route.path).toBe('/sessions')
    expect(state.updatePanel).toHaveBeenCalledTimes(1)
    expect(state.updatePanel).toHaveBeenCalledWith('chat', { props: { sessionId: null, startRequest: null } })
  })

  it('mounts the inline chat only on /sessions', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).exists()).toBe(false)

    state.route.path = state.route.fullPath = '/sessions'
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).exists()).toBe(true)
    expect(document.querySelector('#kickside-layout-chat .chat-test-panel')).not.toBeNull()

    state.route.path = state.route.fullPath = '/agents'
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).exists()).toBe(false)
  })

  it('relays the host bringing the page back to the mounted surface as a visibility edge', async () => {
    state.route.path = state.route.fullPath = '/sessions'
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const surface = wrapper.get('.sessions-panel kickside-sessions').element
    const values: string[] = []
    const record = surface.setAttribute.bind(surface)
    surface.setAttribute = (name: string, value: string) => {
      if (name === 'data-wippy-visible') values.push(value)
      record(name, value)
    }
    expect(surface.getAttribute('data-wippy-visible')).toBe('true')
    const visibility = state.wippyHandlers.get('@visibility')!

    visibility(false)
    visibility(true)
    await flushPromises()

    expect(values).toEqual(['false', 'true'])
    expect(surface.getAttribute('data-wippy-visible')).toBe('true')
  })

  it('sends a start request to the host panel off /sessions, with sidebar true', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const element = wrapper.get('.generic-component-page kickside-sessions').element
    intent(element, 'kickside-chat-open', { kind: 'start', startToken: 'agent:one' })
    await flushPromises()

    expect(state.startChat).toHaveBeenCalledWith('agent:one', { sidebar: true })
    expect(state.openSession).not.toHaveBeenCalled()
    expect(wrapper.findComponent(ChatPanel).exists()).toBe(false)
    expect(state.push).not.toHaveBeenCalled()
  })

  it('opens a session and starts a chat in the inline chat on /sessions, not through the host', async () => {
    state.route.path = state.route.fullPath = '/sessions'
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const element = wrapper.get('.sessions-panel kickside-sessions').element

    intent(element, 'kickside-chat-open', { kind: 'session', sessionId: 'saved-session' })
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).props('sessionId')).toBe('saved-session')

    intent(element, 'kickside-chat-open', { kind: 'start', startToken: 'agent:one' })
    await flushPromises()
    expect(wrapper.findComponent(ChatPanel).props('sessionId')).toBe('')
    expect(wrapper.findComponent(ChatPanel).props('startToken')).toBe('agent:one')
    expect(wrapper.findComponent(ChatPanel).props('generation')).toBe(1)

    expect(state.startChat).not.toHaveBeenCalled()
    expect(state.openSession).not.toHaveBeenCalled()
    expect(state.push).not.toHaveBeenCalled()
  })

  it('ignores an invalid chat intent and says so', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const element = wrapper.get('.generic-component-page kickside-sessions').element
    intent(element, 'kickside-chat-open', { kind: 'session', sessionId: '' })
    intent(element, 'kickside-chat-open', undefined)
    await flushPromises()

    expect(warn).toHaveBeenCalledTimes(2)
    expect(state.startChat).not.toHaveBeenCalled()
    expect(state.openSession).not.toHaveBeenCalled()
  })

  it('closes the mobile drawers when a chat request is sent to the host', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    expect(lastLayout().panels.nav.drawerOpen).toBe(true)

    intent(wrapper.get('.generic-component-page kickside-sessions').element, 'kickside-chat-open', { kind: 'start', startToken: 'agent:one' })
    await flushPromises()

    expect(lastLayout().panels.nav.drawerOpen).toBe(false)
  })
})

describe('mobile drawers and the host chat drawer exclude each other', () => {
  beforeEach(() => {
    state.route = reactive({ path: '/agents', fullPath: '/agents', query: {} })
    state.push.mockReset()
    state.broadcast.mockClear()
    state.closeDrawer.mockClear()
    state.snapshot = null
    state.layouts = []
    state.wippyHandlers.clear()
  })

  it('opening the navigation drawer closes the chat drawer', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await flushPromises()

    expect(state.closeDrawer).toHaveBeenCalledWith('chat')
    expect(lastLayout().panels.nav.drawerOpen).toBe(true)
    expect(lastLayout().panels.sessions.drawerOpen).toBe(false)
  })

  it('opening the Sessions drawer closes the chat drawer and the navigation drawer', async () => {
    state.route.path = state.route.fullPath = '/sessions'
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await wrapper.get('button[aria-label="Open sessions"]').trigger('click')
    await flushPromises()

    expect(state.closeDrawer).toHaveBeenCalledTimes(2)
    expect(state.closeDrawer).toHaveBeenLastCalledWith('chat')
    expect(lastLayout().panels.sessions.drawerOpen).toBe(true)
    expect(lastLayout().panels.nav.drawerOpen).toBe(false)
  })

  it('offers the Sessions drawer only on /sessions', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()

    expect(wrapper.find('button[aria-label="Open sessions"]').exists()).toBe(false)
  })

  it('the chat drawer opening closes both shell drawers', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await flushPromises()
    expect(lastLayout().panels.nav.drawerOpen).toBe(true)

    state.wippyHandlers.get('@layout-change')!(chatDrawerSnapshot(true))
    await flushPromises()

    expect(lastLayout().panels.nav.drawerOpen).toBe(false)
    expect(lastLayout().panels.sessions.drawerOpen).toBe(false)
  })

  it('a chat drawer that stays open leaves the shell drawers alone', async () => {
    state.snapshot = chatDrawerSnapshot(true)
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await flushPromises()

    // Already open at mount: another layout change is not a new opening.
    state.wippyHandlers.get('@layout-change')!(chatDrawerSnapshot(true))
    await flushPromises()

    expect(lastLayout().panels.nav.drawerOpen).toBe(true)
  })

  it('a closed chat drawer, or the chat column on a wide screen, leaves the shell drawers alone', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await flushPromises()

    state.wippyHandlers.get('@layout-change')!(chatDrawerSnapshot(false))
    state.wippyHandlers.get('@layout-change')!({
      activeBreakpoint: 'lg',
      layouts: { lg: { children: [{ panel: 'chat', collapsible: true, collapsed: false }] } },
      panels: { chat: { drawerOpen: true } },
    })
    await flushPromises()

    expect(lastLayout().panels.nav.drawerOpen).toBe(true)
  })

  it('notices a chat drawer that opens again after it closed', async () => {
    state.snapshot = chatDrawerSnapshot(true)
    const wrapper = mount(App, { attachTo: document.body })
    await flushPromises()
    const change = state.wippyHandlers.get('@layout-change')!

    change(chatDrawerSnapshot(false))
    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await flushPromises()
    expect(lastLayout().panels.nav.drawerOpen).toBe(true)

    change(chatDrawerSnapshot(true))
    await flushPromises()
    expect(lastLayout().panels.nav.drawerOpen).toBe(false)
  })
})
