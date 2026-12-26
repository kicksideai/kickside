// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Routing contract for the chat coordinator.
 *
 * The coordinator owns every decision about the host `chat` panel: where a chat
 * request goes, how `/sessions` (which keeps an inline chat of its own) and the
 * drawer hand a session to each other, and how the panel behaves across
 * breakpoints. The tests run it against a small stateful fake of the host
 * layout (snapshot, panel patches, drawers, columns, floating tabs, the layout
 * bus and the route signals) so a flow is asserted end to end: the request in,
 * the panel patch and reveal out, and the Host's private WebSocket completion.
 * Layout commands apply only on `await world.flush()`, as on the Web Host.
 */
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ChatCoordinator from './ChatCoordinator.vue'

type Json = Record<string, any>
type BusEvent = { channel?: string, payload?: unknown, sourcePanelId?: string | null }

const hooks = vi.hoisted(() => ({
  world: null as null | {
    manager: unknown
    host: unknown
    bus: unknown
    exchange: (command: Json) => Promise<Json>
    close: (command: Json) => void
    onTopic: (topic: string, handler: (arg: any) => void) => () => void
    apiGet: (url: string) => Promise<Json>
  },
}))

vi.mock('@wippy-fe/proxy', () => ({
  config: { auth: { token: 'signed-in' } },
  api: {
    get: (url: string) => hooks.world!.apiGet(url),
  },
  ws: {
    sendWithResponse: (command: Json) => hooks.world!.exchange(command),
    send: (command: Json) => hooks.world!.close(command),
  },
  getLayoutManager: () => hooks.world!.manager,
  on: (topic: string, handler: (arg: any) => void) => hooks.world!.onTopic(topic, handler),
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHost: () => hooks.world!.host,
  useLayoutBus: () => hooks.world!.bus,
}))

const APP_PAGE = 'app.views:main'
const KEEPER_PAGE = 'keeper:main'
const TAB = { kind: 'builtin', id: '@HOST/panel-tab', props: { target: 'chat', mode: 'auto', label: 'Open chat' } }
const OTHER_TAB = { kind: 'builtin', id: '@HOST/panel-tab', props: { target: 'artifact', mode: 'auto' } }

/** The layouts of the Kickside host config: chat is a drawer below `md`, a collapsed column from `md`. */
function layouts(): Json {
  const column = (size: string) => ({
    size, minSize: '320px', maxSize: '800px', collapsible: true, collapsed: true, collapseSize: '0px',
  })
  return {
    default: {
      direction: 'horizontal',
      children: [
        { panel: 'main', size: '1fr', main: true, fixed: true },
        { panel: 'chat', display: 'drawer-right', drawerSize: { width: '480px' } },
        { panel: 'artifact', size: '0px', display: 'drawer-right', drawerSize: { width: '320px' } },
      ],
    },
    md: {
      direction: 'horizontal',
      children: [
        { panel: 'main', size: '1fr', main: true, fixed: true },
        { panel: 'chat', ...column('416px') },
        { panel: 'artifact', ...column('42%') },
      ],
    },
    lg: {
      direction: 'horizontal',
      children: [
        { panel: 'main', size: '1fr', main: true, fixed: true },
        { panel: 'chat', ...column('416px') },
        { panel: 'artifact', ...column('520px') },
      ],
    },
  }
}

interface WorldOptions {
  /** Which page `main` shows. The app page reports its full route; Keeper does not. */
  page?: 'app' | 'keeper'
  route?: string
  breakpoint?: string
  /** The address bar, when it should differ from the route. */
  hostPath?: string
  chatProps?: Json
  withTabs?: boolean
  manager?: boolean
  hasAgent?: boolean
}

// The suite fakes setTimeout (src/test-setup.ts) and keeps setImmediate real.
const macrotask = () => new Promise<void>(resolve => setImmediate(resolve))

/**
 * A stateful stand-in for the host layout, with the timing of the real host:
 *  - `host.layout.updatePanel`, `addFloating` and `removeFloating` are
 *    window.postMessage commands. They are queued and applied by `flush()`,
 *    in order, each in a task of its own after the call returned;
 *  - the manager's own commands (`openDrawer`, `expandPanel`, ...) apply at
 *    once, and every change to the layout they or a queued command make fires
 *    the manager's `change` once, in a microtask;
 *  - a panel recording its own state (`complete`, `pick`, the app page's route)
 *    changes the snapshot at once and fires no `change`;
 *  - `@history` fires only when the host path changes.
 * A test calls `await world.flush()` wherever the real host would have caught up.
 */
class World {
  breakpoint: string
  snapshot: Json
  unsubscribed = 0
  hostPath: string
  private commands: Array<() => void> = []
  private changeScheduled = false
  busHandlers = new Set<(event: BusEvent) => void>()
  topics = new Map<string, Set<(arg: any) => void>>()
  listeners: Record<'change' | 'breakpoint', Set<() => void>> = { change: new Set(), breakpoint: new Set() }
  manager: Json | null
  host: Json
  bus: Json
  hasAgent: boolean
  responses: Array<{ resolve: (result: Json) => void, reject: (error: Error) => void }> = []
  exchange = vi.fn((_command: Json) => new Promise<Json>((resolve, reject) => this.responses.push({ resolve, reject })))
  close = vi.fn()
  apiGet = vi.fn(async () => ({
    data: {
      success: true,
      agents: this.hasAgent ? [{ name: 'assistant', title: 'Assistant', start_token: 'tok-agent' }] : [],
    },
  }))

  constructor(options: WorldOptions = {}) {
    const world = this
    this.hasAgent = options.hasAgent ?? true
    const route = options.route ?? '/keeper'
    this.breakpoint = options.breakpoint ?? 'lg'
    this.snapshot = {
      layouts: layouts(),
      panels: {
        main: options.page === 'app'
          ? { kind: 'page', id: APP_PAGE, route }
          : { kind: 'page', id: KEEPER_PAGE },
        chat: { kind: 'builtin', id: '@HOST/chat-wrapper', props: { showSelector: true, ...options.chatProps }, drawerOpen: false },
        artifact: { kind: 'component', tagName: 'kickside-artifact-panel', drawerOpen: false },
      },
      floating: options.withTabs === false ? {} : { 'chat-tab': structuredClone(TAB), 'artifact-tab': structuredClone(OTHER_TAB) },
    }
    this.hostPath = options.hostPath ?? route.split(/[?#]/)[0]
    window.history.pushState({}, '', this.hostPath)

    this.manager = options.manager === false
      ? null
      : {
          get activeBreakpoint() { return world.breakpoint },
          openDrawer: vi.fn((id: string) => { world.panel(id).drawerOpen = true; world.changed() }),
          closeDrawer: vi.fn((id: string) => { world.panel(id).drawerOpen = false; world.changed() }),
          expandPanel: vi.fn((id: string) => { world.setCollapsed(id, false); world.changed() }),
          collapsePanel: vi.fn((id: string) => { world.setCollapsed(id, true); world.changed() }),
          on: vi.fn((event: 'change' | 'breakpoint', handler: () => void) => {
            world.listeners[event].add(handler)
            return () => { world.listeners[event].delete(handler); world.unsubscribed++ }
          }),
        }

    this.host = {
      layout: {
        // A fresh copy per read, like an immutable snapshot: code that keeps a
        // snapshot across a patch sees the old state.
        get snapshot() { return structuredClone(world.snapshot) },
        updatePanel: vi.fn((id: string, patch: Json) => world.post(() => world.applyProps(id, patch.props))),
        removeFloating: vi.fn((id: string) => world.post(() => { delete world.snapshot.floating[id] })),
        addFloating: vi.fn((id: string, def: Json) => world.post(() => { world.snapshot.floating[id] = def })),
      },
      navigate: vi.fn(),
      setContext: vi.fn(),
      toast: vi.fn(),
    }

    this.bus = {
      broadcast: vi.fn(),
      send: vi.fn(),
      subscribe: vi.fn((handler: (event: BusEvent) => void) => {
        world.busHandlers.add(handler)
        return () => { world.busHandlers.delete(handler); world.unsubscribed++ }
      }),
    }
  }

  onTopic(topic: string, handler: (arg: any) => void) {
    const set = this.topics.get(topic) ?? new Set()
    set.add(handler)
    this.topics.set(topic, set)
    return () => { set.delete(handler); this.unsubscribed++ }
  }

  panel(id: string): Json {
    return (this.snapshot.panels[id] ??= { kind: 'component' })
  }

  layoutName(): string {
    return this.snapshot.layouts[this.breakpoint] ? this.breakpoint : 'default'
  }

  slot(id: string): Json | undefined {
    return this.snapshot.layouts[this.layoutName()].children.find((child: Json) => child.panel === id)
  }

  setCollapsed(id: string, collapsed: boolean) {
    const slot = this.slot(id)
    if (slot && slot.display === undefined) slot.collapsed = collapsed
  }

  /** Queue a host-realm command for the next `flush()`. */
  post(command: () => void) {
    this.commands.push(command)
  }

  /** The layout changed structurally: the manager fires `change` once, in a microtask. */
  changed() {
    if (this.changeScheduled) return
    this.changeScheduled = true
    queueMicrotask(() => {
      this.changeScheduled = false
      this.notify()
    })
  }

  /** Fire `change` now, as for a change that is not a queued command or a manager call. */
  notify() {
    for (const handler of [...this.listeners.change]) handler()
  }

  /**
   * Let the host catch up: apply every queued command, each in a task of its
   * own, and let the `change` each one fires reach the coordinator. Commands
   * the coordinator queues while reacting are applied too.
   */
  async flush() {
    await macrotask()
    while (this.commands.length) {
      this.commands.shift()!()
      this.changed()
      await macrotask()
    }
  }

  applyProps(id: string, props: Json | undefined) {
    if (!props) return
    const panel = this.panel(id)
    panel.props = { ...(panel.props ?? {}), ...props }
  }

  setBreakpoint(name: string) {
    this.breakpoint = name
    for (const handler of [...this.listeners.breakpoint]) handler()
  }

  /** Put the panel in a state the user could have left it in. */
  open(id = 'chat') {
    if (this.slot(id)?.display) this.panel(id).drawerOpen = true
    else this.setCollapsed(id, false)
  }

  isOpen(id = 'chat'): boolean {
    const slot = this.slot(id)
    return slot?.display ? this.panel(id).drawerOpen === true : slot?.collapsed === false
  }

  chatProps(): Json {
    return this.panel('chat').props ?? {}
  }

  /** The chat panel records its own state (`updatePanelLiveState`): no `change`. */
  setChatProps(props: Json) {
    this.applyProps('chat', props)
  }

  emit(event: BusEvent) {
    for (const handler of [...this.busHandlers]) handler(event)
  }

  intent(payload: Json, source: string | null = 'main') {
    this.emit({ channel: '@HOST/intent', payload, sourcePanelId: source })
  }

  startChat(token: string, extra: Json = {}, source: string | null = 'main') {
    this.intent({ intent: 'startChat', startToken: token, sidebar: true, ...extra }, source)
  }

  openSession(id: string, extra: Json = {}, source: string | null = 'main') {
    this.intent({ intent: 'openSession', uuid: id, sidebar: true, ...extra }, source)
  }

  /** Complete the oldest in-flight exchange, including a superseded request. */
  async complete(id: string) {
    const response = this.responses.shift()
    if (!response) throw new Error('No token exchange in flight')
    response.resolve({ topic: 'session.opened', data: { session_id: id } })
    await this.flush()
  }

  /** The reader picked an existing session from the Host's selector. */
  pick(id: string) {
    this.setChatProps({ sessionId: id })
    this.intent({ intent: 'openSession', uuid: id }, 'chat')
  }

  failStart() {
    const response = this.responses.shift()
    if (!response) throw new Error('No token exchange in flight')
    response.reject(new Error('Token exchange failed'))
  }

  /** "New chat" on the app page clears the panel through the layout. */
  clearChat() {
    this.post(() => this.applyProps('chat', { sessionId: null, startRequest: null }))
  }

  /**
   * The reader (or `host.navigate`) moves the host to a route. The app page
   * reports its route to the snapshot without a `change`; another page replacing
   * `main` is a structural change. `@history` fires only when the path changes.
   */
  go(url: string, page: 'app' | 'keeper' = 'app') {
    const swapsMain = page === 'keeper' || this.snapshot.panels.main.id !== APP_PAGE
    this.snapshot.panels.main = page === 'app'
      ? { kind: 'page', id: APP_PAGE, route: url }
      : { kind: 'page', id: KEEPER_PAGE }
    if (swapsMain) this.changed()
    const path = url.split(/[?#]/)[0]
    window.history.pushState({}, '', url)
    if (path !== this.hostPath) {
      this.hostPath = path
      for (const handler of [...(this.topics.get('@history') ?? [])]) handler({ path })
    }
    if (page === 'app') this.intent({ intent: 'routeChanged', route: url }, 'main')
  }

  /** Forget everything mounting did. */
  clear() {
    const mocks = [
      ...Object.values(this.manager ?? {}),
      ...Object.values(this.host.layout),
      this.host.navigate,
      this.host.setContext,
      this.bus.broadcast,
    ]
    for (const mock of mocks) if (vi.isMockFunction(mock)) mock.mockClear()
  }

  get updatePanel() { return this.host.layout.updatePanel as ReturnType<typeof vi.fn> }
  get navigate() { return this.host.navigate as ReturnType<typeof vi.fn> }
  get setContext() { return this.host.setContext as ReturnType<typeof vi.fn> }
  get broadcast() { return this.bus.broadcast as ReturnType<typeof vi.fn> }
  get addFloating() { return this.host.layout.addFloating as ReturnType<typeof vi.fn> }
  get removeFloating() { return this.host.layout.removeFloating as ReturnType<typeof vi.fn> }
  get openDrawer() { return this.manager!.openDrawer as ReturnType<typeof vi.fn> }
  get closeDrawer() { return this.manager!.closeDrawer as ReturnType<typeof vi.fn> }
  get expandPanel() { return this.manager!.expandPanel as ReturnType<typeof vi.fn> }
  get collapsePanel() { return this.manager!.collapsePanel as ReturnType<typeof vi.fn> }
}

function start(options: WorldOptions = {}, { keepMountCalls = false } = {}) {
  const world = new World(options)
  hooks.world = world
  const wrapper = mount(ChatCoordinator)
  if (!keepMountCalls) world.clear()
  return { world, wrapper }
}

function patches(world: World): Json[] {
  return world.updatePanel.mock.calls.map(([id, patch]) => {
    expect(id).toBe('chat')
    return patch.props
  })
}

const PENDING = ['kickside:chat-start', { ready: true, pending: true }]
const SETTLED = ['kickside:chat-start', { ready: true, pending: false }]
const STOPPED = ['kickside:chat-start', { ready: false, pending: false }]
const CANCEL = (sessionId: string | null) => ({ startRequest: null, sessionId })

beforeEach(() => {
  hooks.world = null
})

afterEach(() => {
  window.history.pushState({}, '', '/')
})

describe('the child layout boundary', () => {
  it('keeps a synthetic token out of child boot, full layout and panel updates', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    const token = 'synthetic-private-start-token'
    world.startChat(token)
    await world.flush()
    expect(world.exchange).toHaveBeenCalledWith({ type: 'session_open', start_token: token })
    const childBoot = JSON.stringify(world.host.layout.snapshot)
    const childLayout = JSON.stringify(world.snapshot)
    const childDeltas = JSON.stringify(world.updatePanel.mock.calls)
    for (const wire of [childBoot, childLayout, childDeltas])
      expect(wire).not.toContain(token)
  })
})

describe('starting a chat off /sessions', () => {
  it('delivers a start once when the Host WebSocket becomes ready', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    world.exchange.mockRejectedValueOnce(new Error('WebSocket is not connected'))
    world.startChat('t-1')
    await world.flush()

    expect(world.host.toast).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    expect(world.responses).toHaveLength(0)

    for (const handler of [...world.topics.get('welcome') ?? []]) handler({ topic: 'welcome' })
    for (const handler of [...world.topics.get('welcome') ?? []]) handler({ topic: 'welcome' })
    await world.flush()
    await world.complete('s-new')

    expect(world.exchange.mock.calls).toEqual([
      [{ type: 'session_open', start_token: 't-1' }],
      [{ type: 'session_open', start_token: 't-1' }],
    ])
    // One listener stays: the coordinator's own welcome check for chat agents.
    expect(world.topics.get('welcome')?.size).toBe(1)
    expect(world.chatProps().sessionId).toBe('s-new')
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('discards a start waiting for the socket when its coordinator unmounts', async () => {
    const { world, wrapper } = start({ page: 'app', route: '/agents' })
    world.exchange.mockRejectedValueOnce(new Error('WebSocket is not connected'))
    world.startChat('t-1')
    await world.flush()
    // One for waitForWelcome, one for the coordinator's own agent check.
    expect(world.topics.get('welcome')?.size).toBe(2)

    wrapper.unmount()
    expect(world.topics.get('welcome')?.size).toBe(0)
    await world.flush()
    expect(world.exchange).toHaveBeenCalledTimes(1)
  })

  it('opens the chat column on a wide screen and keeps the new session there', async () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'keeper' }, source: { type: 'page', uuid: 'p-1' } } })
    await world.flush()

    expect(patches(world)).toEqual([{ startRequest: 1, sessionId: null }])
    expect(world.expandPanel).toHaveBeenCalledWith('chat')
    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    // The context belongs to the session, which does not exist yet.
    expect(world.setContext).not.toHaveBeenCalled()

    await world.complete('s-new')

    expect(world.setContext).toHaveBeenCalledWith({ page: 'keeper' }, 's-new', { type: 'page', uuid: 'p-1' })
    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
    expect(patches(world)).toEqual([{ startRequest: 1, sessionId: null }, CANCEL('s-new')])
  })

  it('opens the chat drawer on a narrow screen', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.startChat('t-1')
    await world.flush()

    expect(world.openDrawer).toHaveBeenCalledWith('chat')
    expect(world.expandPanel).not.toHaveBeenCalled()
    expect(world.isOpen()).toBe(true)
  })

  it('treats an omitted sidebar flag as a drawer start', () => {
    // Only an explicit `sidebar: false` asks for the full page.
    const { world } = start({ route: '/keeper' })
    world.intent({ intent: 'startChat', startToken: 't-1' })

    expect(world.expandPanel).toHaveBeenCalledWith('chat')
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('applies no context when the intent has none, or one without a context object', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { context: { source: { type: 'page', uuid: 'p-1' } } })
    await world.flush()
    await world.complete('s-1')

    expect(world.setContext).not.toHaveBeenCalled()
  })

  it('a request with the pending start\'s own token merges into it and posts no second patch', async () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'first' } } })
    await world.flush()
    world.clear()
    // Same token, new destination: the full page, with its own context. The
    // panel already carries the token, and the first start finishes before
    // anything else reaches it.
    world.startChat('t-1', { sidebar: false, context: { context: { page: 'second' } } })

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.collapsePanel).toHaveBeenCalledWith('chat')
    expect(world.broadcast).not.toHaveBeenCalled()

    await world.complete('s-1')
    await world.flush()

    expect(world.setContext.mock.calls).toEqual([[{ page: 'second' }, 's-1', undefined]])
    expect(world.navigate.mock.calls).toEqual([['/sessions/s-1']])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
    expect(world.exchange).toHaveBeenCalledTimes(1)
    expect(patches(world)).toEqual([CANCEL(null)])
  })

  it('a merged request keeps the first start\'s restore baseline', async () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    await world.flush()
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([CANCEL('s-old')])
  })

  it('does not broadcast a second pending state for a start that replaces a start', () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    world.startChat('t-2')

    expect(world.broadcast.mock.calls).toEqual([PENDING])
    expect(patches(world)).toEqual([
      { startRequest: 1, sessionId: null },
      { startRequest: 2, sessionId: null },
    ])
  })
})

describe('opening a session off /sessions', () => {
  it('applies the context at once and shows the session in the panel', () => {
    const { world } = start({ route: '/keeper' })
    world.openSession('s-9', { context: { context: { page: 'keeper' }, source: { type: 'page', uuid: 'p-1' } } })

    expect(world.setContext).toHaveBeenCalledWith({ page: 'keeper' }, 's-9', { type: 'page', uuid: 'p-1' })
    expect(patches(world)).toEqual([{ sessionId: 's-9', startRequest: null }])
    expect(world.expandPanel).toHaveBeenCalledWith('chat')
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('opens the drawer on a narrow screen', () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.openSession('s-9')

    expect(world.openDrawer).toHaveBeenCalledWith('chat')
  })

  it('goes to the full page when the caller sets sidebar to false', () => {
    const { world } = start({ route: '/keeper' })
    world.openSession('s-9', { sidebar: false })

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-9')
    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.expandPanel).not.toHaveBeenCalled()
  })

  it('ignores an intent with no session and an intent with no token', () => {
    const { world } = start({ route: '/keeper' })
    world.intent({ intent: 'openSession' })
    world.intent({ intent: 'startChat' })
    world.intent({ intent: 'openArtifact', uuid: 'a-1' })
    world.emit({ channel: 'kickside:artifact-session', payload: { sessionId: 's-1' } })
    world.emit({ channel: '@HOST/intent', payload: 'oops' })

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })
})

describe('on /sessions, where the page keeps its own inline chat', () => {
  it('opens a session on the full page, never in the panel', () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.openSession('s-9', { context: { context: { page: 'sessions' } } })

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-9')
    expect(world.setContext).toHaveBeenCalledWith({ page: 'sessions' }, 's-9', undefined)
    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.expandPanel).not.toHaveBeenCalled()
  })

  it('encodes the session id in the route', () => {
    const { world } = start({ page: 'app', route: '/sessions/s-1' })
    world.openSession('a b/c')

    expect(world.navigate).toHaveBeenCalledWith('/sessions/a%20b%2Fc')
  })

  it('starts a chat through the panel and shows the new session on the full page', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1', { context: { context: { page: 'sessions' } } })
    await world.flush()

    expect(patches(world)).toEqual([{ startRequest: 1, sessionId: null }])
    // Hidden panel: nothing is revealed and nothing is navigated yet.
    expect(world.expandPanel).not.toHaveBeenCalled()
    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([PENDING])

    await world.complete('s-new')

    expect(world.setContext).toHaveBeenCalledWith({ page: 'sessions' }, 's-new', undefined)
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('starts a chat on the full page when the caller sets sidebar to false off /sessions', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { sidebar: false })
    await world.flush()

    expect(world.expandPanel).not.toHaveBeenCalled()
    await world.complete('s-new')
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
  })

  it('hides an open chat panel before a full-page start', () => {
    const { world } = start({ breakpoint: 'default', page: 'app', route: '/sessions' })
    world.open()
    world.clear()
    world.startChat('t-1')

    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
    expect(world.isOpen()).toBe(false)
    // The panel is hidden before the request marker is published.
    expect(world.closeDrawer.mock.invocationCallOrder[0]).toBeLessThan(world.updatePanel.mock.invocationCallOrder[0])
  })

  it('collapses an open chat column before a full-page start', () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.open()
    world.clear()
    world.startChat('t-1', { sidebar: false })

    expect(world.collapsePanel).toHaveBeenCalledWith('chat')
    expect(world.collapsePanel.mock.invocationCallOrder[0]).toBeLessThan(world.updatePanel.mock.invocationCallOrder[0])
  })

  it('leaves a closed chat panel alone for a full-page start', () => {
    const { world } = start({ breakpoint: 'lg', page: 'app', route: '/sessions' })
    world.startChat('t-1')

    expect(world.collapsePanel).not.toHaveBeenCalled()
    expect(world.closeDrawer).not.toHaveBeenCalled()
  })
})

describe('the panel announcing itself', () => {
  it('handles its own announcement before generic requests, so it never loops', () => {
    // On /sessions a generic openSession navigates. The panel announcing the
    // session it already shows must not.
    const { world } = start({ page: 'app', route: '/sessions' })
    world.pick('s-2')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.broadcast).not.toHaveBeenCalled()
    // Only the fake's own prop write is on record: the coordinator patched nothing.
    expect(world.updatePanel).not.toHaveBeenCalled()
  })

  it('does not loop off /sessions either', () => {
    const { world } = start({ route: '/keeper' })
    world.pick('s-2')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.expandPanel).not.toHaveBeenCalled()
  })

  it('clears start state and navigates once after an exchange', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1')
    await world.flush()
    world.clear()
    await world.complete('s-new')

    expect(world.navigate).toHaveBeenCalledTimes(1)
    expect(patches(world)).toEqual([CANCEL(null)])
    // A second announcement of the same session finds nothing pending.
    world.intent({ intent: 'openSession', uuid: 's-new' }, 'chat')
    expect(world.navigate).toHaveBeenCalledTimes(1)
  })

  it('a selector pick supersedes a full-page start: no context, no navigation', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1', { context: { context: { page: 'sessions' } } })
    await world.flush()
    world.clear()
    world.pick('s-picked')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
    expect(patches(world)).toEqual([CANCEL('s-picked')])
    await world.complete('s-abandoned')
    expect(world.close).toHaveBeenCalledWith({ type: 'session_close', session_id: 's-abandoned' })
  })

  it('a selector pick supersedes a drawer start: no context applied', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'keeper' } } })
    await world.flush()
    world.clear()
    world.pick('s-picked')

    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('settles only the private exchange following a malformed panel announcement', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1', { context: { context: { page: 'sessions' } } })
    await world.flush()
    world.clear()
    world.intent({ intent: 'openSession' }, 'chat')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.broadcast).not.toHaveBeenCalled()
    await world.complete('s-new')
    expect(world.setContext).toHaveBeenCalledWith({ page: 'sessions' }, 's-new', undefined)
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('an older start finishing before the newer token reaches the panel does not end the newer start', async () => {
    // Patches reach the panel in a later task. Token A is on the panel, token B
    // is queued, and A completes first: the announcement is A's, not B's.
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-A', { context: { context: { page: 'A' } } })
    await world.flush()
    world.startChat('t-B', { context: { context: { page: 'B' } } })
    world.clear()
    await world.complete('s-A')
    expect(world.close).toHaveBeenCalledWith({ type: 'session_close', session_id: 's-A' })

    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
    // Still pending: the empty state stays locked.
    expect(world.broadcast).not.toHaveBeenCalled()

    await world.flush()
    expect(world.chatProps()).toMatchObject({ startRequest: 2, sessionId: null })
    await world.complete('s-B')

    expect(world.setContext).toHaveBeenCalledTimes(1)
    expect(world.setContext).toHaveBeenCalledWith({ page: 'B' }, 's-B', undefined)
    expect(world.navigate.mock.calls).toEqual([['/sessions/s-B']])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('a pick still supersedes a start whose token is queued behind an older one', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-A')
    await world.flush()
    world.startChat('t-B')
    world.clear()
    world.pick('s-picked')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
    // The pick is put in again behind the queued start patch, which would
    // otherwise clear it and start B.
    expect(patches(world)).toEqual([{ sessionId: 's-picked', startRequest: null }])

    await world.flush()

    expect(world.chatProps()).toMatchObject({ sessionId: 's-picked', startRequest: null })
    expect(world.updatePanel.mock.calls.at(-1)![1].props).toEqual({ sessionId: 's-picked', startRequest: null })
  })

  it('rejects a completion that arrives after the start was replaced by a session request', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'keeper' } } })
    world.openSession('s-direct')
    await world.flush()
    world.clear()
    await world.complete('s-late')

    expect(world.close).toHaveBeenCalledWith({ type: 'session_close', session_id: 's-late' })
    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('ignores an announcement with no session', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.clear()
    world.intent({ intent: 'openSession' }, 'chat')

    expect(world.broadcast).not.toHaveBeenCalled()
  })
})

describe('cancelling a start', () => {
  it('a newer start keeps the session the panel held before the first start', () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    world.startChat('t-2', { sidebar: false })
    world.clear()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([CANCEL('s-old')])
  })

  it('a session request replaces a full-page start on the full page: patch back, then navigate', () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.openSession('s-direct', { sidebar: false })

    expect(patches(world)).toEqual([CANCEL('s-old')])
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-direct')
    expect(world.updatePanel.mock.invocationCallOrder[0]).toBeLessThan(world.navigate.mock.invocationCallOrder[0])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('a session request replaces a start in the panel: one patch carries the new session', () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.openSession('s-direct')

    expect(patches(world)).toEqual([{ sessionId: 's-direct', startRequest: null }])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('a full-page start is cancelled by a change of page section', async () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([CANCEL('s-old')])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
    // Its completion, if it still arrives, finds nothing pending.
    await world.complete('s-late')
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('cancels with a null session when the panel held none', () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([CANCEL(null)])
  })

  it('a start requested on /sessions is cancelled by leaving the Sessions section', () => {
    const { world } = start({ page: 'app', route: '/sessions', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1')
    world.clear()
    world.go('/agents')

    expect(patches(world)).toEqual([CANCEL('s-old')])
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })

  it('leaving a session route with a start in flight cancels it, then loads the left session', async () => {
    const { world } = start({ page: 'app', route: '/sessions/s-1' })
    world.startChat('t-1')
    world.clear()
    world.go('/agents')

    expect(patches(world)).toEqual([CANCEL(null), { sessionId: 's-1', startRequest: null }])
  })

  it.each([
    ['a query change', '/sessions?view=artifacts'],
    ['a hash change', '/sessions#top'],
    ['a query and a hash change', '/sessions?view=artifacts#top'],
    ['a sub-route change', '/sessions/s-open'],
  ])('a full-page start survives %s inside the section', async (_label, next) => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1', { context: { context: { page: 'sessions' } } })
    await world.flush()
    world.clear()
    world.go(next)

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.broadcast).not.toHaveBeenCalled()

    await world.complete('s-new')

    expect(world.setContext).toHaveBeenCalledWith({ page: 'sessions' }, 's-new', undefined)
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
  })

  it('a full-page start survives a sub-route change in another section', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    world.startChat('t-1', { sidebar: false })
    await world.flush()
    world.clear()
    world.go('/agents/agent-1')

    expect(world.updatePanel).not.toHaveBeenCalled()
    await world.complete('s-new')
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
  })

  it('/sessions to /sessions?view=artifacts keeps the start and the completion opens the new chat', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions?view=artifacts')
    await world.complete('s-new')

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new')
    expect(patches(world)).toEqual([{ startRequest: 1, sessionId: null }, CANCEL(null)])
  })

  it('New chat on the app page cancels the start: it clears both props', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-1', { context: { context: { page: 'sessions' } } })
    await world.flush()
    world.clear()
    world.clearChat()
    await world.flush()

    // Released by the clear itself, not by a later announcement.
    expect(world.broadcast.mock.calls).toEqual([SETTLED])

    await world.complete('s-late')

    expect(world.broadcast.mock.calls).toEqual([SETTLED])
    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.setContext).not.toHaveBeenCalled()
  })

  it('entering /sessions cancels a full-page start and carries the session the panel held before it', () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { sidebar: false })
    world.clear()
    world.go('/sessions')

    expect(patches(world)).toEqual([CANCEL('s-old')])
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-old', { replace: true })
  })

  it('teardown cancels the start in flight', () => {
    const { world, wrapper } = start({ route: '/keeper', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1')
    world.clear()
    wrapper.unmount()

    expect(patches(world)).toEqual([CANCEL('s-old')])
    expect(world.broadcast.mock.calls).toEqual([STOPPED])
  })

  it('teardown without a start announces not ready and patches nothing', () => {
    const { world, wrapper } = start({ route: '/keeper' })
    wrapper.unmount()

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.broadcast.mock.calls).toEqual([STOPPED])
  })
})

describe('a drawer start is never cancelled by navigation', () => {
  it('survives a change of page section and still opens the panel session', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'keeper' } } })
    await world.flush()
    world.clear()
    world.go('/git', 'keeper')

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.broadcast).not.toHaveBeenCalled()

    await world.complete('s-new')

    expect(world.setContext).toHaveBeenCalledWith({ page: 'keeper' }, 's-new', undefined)
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('completing on bare /sessions takes the usual carry-in, with query and hash', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions?x=1#h')
    world.clear()
    await world.complete('s-new')

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new?x=1#h', { replace: true })
  })

  it('completing on bare /sessions without query or hash navigates to the plain route', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions')
    world.clear()
    await world.complete('s-new')

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-new', { replace: true })
  })

  it('completing on the artifacts gallery does not navigate', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions?view=artifacts')
    world.clear()
    await world.complete('s-new')

    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('completing on a session route does not navigate', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions/s-other')
    world.clear()
    await world.complete('s-new')

    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('leaving a session route pins the left session on the panel, which ends the start', async () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1', { context: { context: { page: 'agents' } } })
    await world.flush()
    world.go('/sessions/s-1')
    await world.flush()
    world.clear()
    world.go('/agents')
    await world.flush()

    expect(patches(world)).toEqual([{ sessionId: 's-1', startRequest: null }])
    // Released by the patch, not by an announcement the panel never makes.
    expect(world.broadcast.mock.calls).toEqual([SETTLED])

    // The panel closed the late session without announcing it; if it did, nothing is pending.
    world.clear()
    await world.complete('s-late')
    expect(world.setContext).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('a start cancelled after leaving a session route restores that session, not the one before the ended start', async () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-old' } })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions/s-1')
    await world.flush()
    world.go('/agents')
    await world.flush()
    world.clear()

    world.startChat('t-2', { sidebar: false })
    await world.flush()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([{ startRequest: 2, sessionId: null }, CANCEL('s-1')])
  })

  it('a start requested before the carry-out patch lands restores the carried session', async () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-old' } })
    world.startChat('t-A')
    await world.flush()
    world.go('/sessions/left')
    await world.flush()
    world.go('/agents')
    // The carry-out patch is queued; the snapshot still holds no session.
    world.startChat('t-B', { sidebar: false })
    await world.flush()
    expect(world.chatProps()).toMatchObject({ sessionId: null, startRequest: 2 })
    world.clear()
    world.go('/git', 'keeper')

    expect(patches(world)).toEqual([CANCEL('left')])
  })

  it('leaving the blank /sessions leaves a drawer start alone: the panel is not touched', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    world.startChat('t-1')
    await world.flush()
    world.go('/sessions')
    await world.flush()
    world.clear()
    world.go('/agents')
    await world.flush()

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.broadcast).not.toHaveBeenCalled()
    await world.complete('s-new')
    expect(world.broadcast.mock.calls).toEqual([SETTLED])
  })
})

describe('the chat empty state lock', () => {
  it('broadcasts pending on a start and settled when it completes', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    await world.complete('s-1')

    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('broadcasts settled when the start is cancelled', () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1', { sidebar: false })
    world.go('/git', 'keeper')

    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('a failed private exchange clears the start marker and unlocks the picker', async () => {
    const { world, wrapper } = start({ route: '/keeper' })
    world.startChat('t-1', { context: { context: { page: 'keeper' } } })
    await world.flush()
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    expect(world.chatProps()).toMatchObject({ startRequest: 1, sessionId: null })

    world.failStart()
    await world.flush()

    expect(world.chatProps()).toMatchObject({ startRequest: null, sessionId: null })
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
    expect(patches(world)).toEqual([{ startRequest: 1, sessionId: null }, CANCEL(null)])
    expect(world.host.toast).toHaveBeenCalledWith({ severity: 'error', summary: 'Could not start chat' })
    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.setContext).not.toHaveBeenCalled()

    // A new start locks it again, and teardown has nothing left to cancel.
    world.startChat('t-2')
    await world.flush()
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED, PENDING])
    await world.complete('s-2')
    wrapper.unmount()
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED, PENDING, SETTLED, STOPPED])
    expect(patches(world)).toEqual([
      { startRequest: 1, sessionId: null },
      CANCEL(null),
      { startRequest: 2, sessionId: null },
      CANCEL('s-2'),
    ])
  })

  it('an older start failing does not end a newer start whose patch is still queued', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    world.startChat('t-A', { context: { context: { page: 'A' } } })
    await world.flush()
    expect(world.broadcast.mock.calls).toEqual([PENDING])

    // A fails: the Host clears its token at once and queues an empty update. B's
    // request arrives before that update is applied, so B's patch queues behind it.
    world.failStart()
    world.startChat('t-B', { context: { context: { page: 'B' } } })
    await world.flush()

    // The empty update's change showed a cleared panel; that was A's, not B's.
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    expect(world.chatProps()).toMatchObject({ startRequest: 2, sessionId: null })

    await world.complete('s-B')

    expect(world.setContext.mock.calls).toEqual([[{ page: 'B' }, 's-B', undefined]])
    expect(world.navigate.mock.calls).toEqual([['/sessions/s-B']])
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('a start is not taken as seen from an earlier finished start that left the same token', async () => {
    const { world } = start({ route: '/keeper' })
    // An earlier start with t-1 finished: the panel shows its session and keeps the token.
    world.setChatProps({ sessionId: 's-old', startRequest: null })
    // A New chat clear is queued, then a drawer start with the same token. The
    // reveal fires a change while the panel still shows the earlier start.
    world.clearChat()
    world.startChat('t-1', { context: { context: { page: 'new' } } })
    await world.flush()

    // The clear landed before the start's patch; it ends nothing.
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    expect(world.chatProps()).toMatchObject({ startRequest: 1, sessionId: null })

    await world.complete('s-new')

    expect(world.setContext.mock.calls).toEqual([[{ page: 'new' }, 's-new', undefined]])
    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('a failed start still unlocks it when the clear is the only thing queued', async () => {
    const { world } = start({ route: '/keeper' })
    world.startChat('t-1')
    await world.flush()
    world.failStart()

    // The Host recorded the clear at once; the coordinator hears of it with the update.
    expect(world.broadcast.mock.calls).toEqual([PENDING])
    await world.flush()

    expect(world.broadcast.mock.calls).toEqual([PENDING, SETTLED])
  })

  it('broadcasts nothing when no start was pending', () => {
    const { world } = start({ route: '/keeper' })
    world.openSession('s-1')
    world.pick('s-2')

    expect(world.broadcast).not.toHaveBeenCalled()
  })
})

describe('entering /sessions', () => {
  it('waits for the app route report before replacing a host-driven blank route', () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-held' } })
    world.snapshot.panels.main.route = '/sessions?foo=1#top'
    window.history.pushState({}, '', '/sessions?foo=1#top')
    world.notify()
    expect(world.navigate).not.toHaveBeenCalled()

    world.intent({ intent: 'routeChanged', route: '/sessions?foo=1#top' }, 'main')
    expect(world.navigate).toHaveBeenCalledExactlyOnceWith('/sessions/s-held?foo=1#top', { replace: true })
  })

  it('moves a session held in the panel inline, keeping the query and the hash', () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-held' } })
    world.go('/sessions?foo=1#top')

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-held?foo=1#top', { replace: true })
  })

  it('hides the panel and removes the chat tab', async () => {
    const { world } = start({ breakpoint: 'default', page: 'app', route: '/agents' })
    await world.flush()
    world.clear()
    world.open()
    world.go('/sessions/s-1')

    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
    // Only the tab that opens the chat: any other tab stays.
    expect(world.removeFloating).not.toHaveBeenCalledWith('artifact-tab')
    expect(world.isOpen()).toBe(false)
    expect(world.snapshot.floating['artifact-tab']).toBeDefined()
  })

  it('collapses the column on a wide screen', () => {
    const { world } = start({ breakpoint: 'lg', page: 'app', route: '/agents' })
    world.open()
    world.go('/sessions')

    expect(world.collapsePanel).toHaveBeenCalledWith('chat')
  })

  it('leaves a panel that "New chat" cleared blank', async () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-held' } })
    world.clearChat()
    await world.flush()
    world.go('/sessions')

    expect(world.navigate).not.toHaveBeenCalled()
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
  })

  it('does not carry a session in when the panel holds none', () => {
    const { world } = start({ page: 'app', route: '/agents' })
    world.go('/sessions')

    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('does not carry a session into the artifacts gallery', async () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-held' } })
    await world.flush()
    world.clear()
    world.go('/sessions?view=artifacts')

    expect(world.navigate).not.toHaveBeenCalled()
    // The gallery still has its own surface: the panel and the tab step aside.
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
  })

  it('does not carry a session into a session route', () => {
    const { world } = start({ page: 'app', route: '/agents', chatProps: { sessionId: 's-held' } })
    world.go('/sessions/s-other')

    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('does not run again for a move inside /sessions', () => {
    const { world } = start({ page: 'app', route: '/sessions/s-1' })
    world.go('/sessions/s-2')
    world.go('/sessions?view=artifacts')

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.removeFloating).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('starts hidden when the app boots on /sessions', () => {
    const { world } = start({ breakpoint: 'default', page: 'app', route: '/sessions/s-1' }, { keepMountCalls: true })

    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
  })

  it('starts visible when the app boots elsewhere and offers the tab once agents load', async () => {
    const { world } = start({ page: 'app', route: '/agents' }, { keepMountCalls: true })

    expect(world.collapsePanel).not.toHaveBeenCalled()
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
    await world.flush()
    expect(world.addFloating).toHaveBeenCalledWith('chat-tab', expect.objectContaining({ id: '@HOST/panel-tab' }))
  })
})

describe('leaving /sessions', () => {
  it('puts the session the reader was on in the closed panel', () => {
    const { world } = start({ breakpoint: 'default', page: 'app', route: '/sessions/s-1' })
    world.go('/agents')

    expect(patches(world)).toEqual([{ sessionId: 's-1', startRequest: null }])
    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.expandPanel).not.toHaveBeenCalled()
    expect(world.isOpen()).toBe(false)
  })

  it('keeps the column closed on a wide screen', () => {
    const { world } = start({ breakpoint: 'lg', page: 'app', route: '/sessions/s-1' })
    world.go('/agents')

    expect(world.collapsePanel).toHaveBeenCalledWith('chat')
    expect(world.expandPanel).not.toHaveBeenCalled()
  })

  it('also works when the destination is another page (Keeper)', async () => {
    const { world } = start({ page: 'app', route: '/sessions/s-1' })
    await world.flush()
    world.clear()
    world.go('/keeper', 'keeper')

    expect(patches(world)).toEqual([{ sessionId: 's-1', startRequest: null }])
    expect(world.addFloating).toHaveBeenCalledTimes(1)
  })

  it('passes a malformed encoded id through as written', () => {
    const { world } = start({ page: 'app', route: '/sessions/%E0%A4%A' })
    world.go('/agents')

    expect(patches(world)).toEqual([{ sessionId: '%E0%A4%A', startRequest: null }])
  })

  it('leaving the blank chat carries no session', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    await world.flush()
    world.clear()
    world.go('/agents')

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.addFloating).toHaveBeenCalledTimes(1)
  })

  it('leaving the artifacts gallery carries no session', () => {
    const { world } = start({ page: 'app', route: '/sessions?view=artifacts' })
    world.go('/agents')

    expect(world.updatePanel).not.toHaveBeenCalled()
  })
})

describe('the chat tab', () => {
  it('is removed under /sessions and put back, unchanged, outside it', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    const before = structuredClone(world.snapshot.floating['chat-tab'])
    world.go('/sessions')
    // The command is on its way; the host has not applied it yet.
    expect(world.snapshot.floating['chat-tab']).toBeDefined()
    await world.flush()
    expect(world.snapshot.floating['chat-tab']).toBeUndefined()

    world.go('/agents')
    await world.flush()

    expect(world.addFloating).toHaveBeenCalledWith('chat-tab', before)
    expect(world.snapshot.floating['chat-tab']).toEqual(before)
  })

  it('survives repeated round trips', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    await world.flush()
    world.clear()
    for (let round = 0; round < 3; round++) {
      world.go('/sessions')
      await world.flush()
      world.go('/agents')
      await world.flush()
    }

    expect(world.removeFloating).toHaveBeenCalledTimes(3)
    expect(world.addFloating).toHaveBeenCalledTimes(3)
    expect(world.snapshot.floating['chat-tab']).toBeDefined()
  })

  it('installs the chat tab after leaving Sessions when it was absent at boot', async () => {
    const { world } = start({ page: 'app', route: '/sessions', withTabs: false })
    await world.flush()
    world.clear()
    world.go('/agents')

    expect(world.addFloating).toHaveBeenCalledWith('chat-tab', {
      ...TAB, chrome: false, anchor: { right: 0, top: '50%' },
      position: { x: 0, y: 0 }, size: { width: 48, height: 80 },
    })
  })

  it('leaves tabs for other panels alone in both directions', async () => {
    const { world } = start({ page: 'app', route: '/agents' })
    await world.flush()
    world.clear()
    world.go('/sessions')
    await world.flush()
    world.go('/agents')
    await world.flush()

    expect(world.removeFloating.mock.calls.map(([id]) => id)).toEqual(['chat-tab'])
    expect(world.addFloating.mock.calls.map(([id]) => id)).toEqual(['chat-tab'])
    expect(world.snapshot.floating['artifact-tab']).toEqual(OTHER_TAB)
  })

  it('is restored on teardown under /sessions when an agent exists', async () => {
    const { world, wrapper } = start({ page: 'app', route: '/sessions/s-1' })
    await world.flush()
    world.clear()
    wrapper.unmount()

    expect(world.addFloating).toHaveBeenCalledWith('chat-tab', expect.objectContaining({ id: '@HOST/panel-tab' }))
  })

  it('is not added on teardown when no agent is available', async () => {
    const { world, wrapper } = start({ page: 'app', route: '/sessions/s-1', hasAgent: false })
    await world.flush()
    world.clear()
    wrapper.unmount()

    expect(world.addFloating).not.toHaveBeenCalled()
  })

  it('is not added on teardown outside /sessions', () => {
    const { world, wrapper } = start({ page: 'app', route: '/agents' })
    wrapper.unmount()

    expect(world.addFloating).not.toHaveBeenCalled()
  })
})

describe('route signals', () => {
  it('follows the host path from @history while another page is in main', async () => {
    const { world } = start({ route: '/keeper', chatProps: { sessionId: 's-held' } })
    await world.flush()
    world.clear()
    // Keeper does not report a route; the host path is all there is.
    for (const handler of world.topics.get('@history')!) handler({ path: '/sessions' })

    // Another page in main is not the app page, so /sessions here is the host
    // path alone: the panel and tab step aside, then carry-in waits for
    // the app page to take ownership of the blank route.
    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
    expect(world.navigate).not.toHaveBeenCalled()
    world.go('/sessions')
    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-held', { replace: true })
  })

  it('reads the app page route over a stale host path', () => {
    const { world } = start({ page: 'app', route: '/sessions/s-1', hostPath: '/agents' }, { keepMountCalls: true })

    expect(world.removeFloating).toHaveBeenCalledWith('chat-tab')
  })

  it('ignores layout changes that touch neither the route, the props nor the drawer', () => {
    // A splitter drag changes the layout many times without touching these.
    const { world } = start({ breakpoint: 'lg', page: 'app', route: '/agents' })
    world.snapshot.layouts.lg.children[0].size = '900px'
    world.notify()
    world.notify()

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.closeDrawer).not.toHaveBeenCalled()
    expect(world.collapsePanel).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })

  it('does nothing before the layout has a snapshot to read', () => {
    const { world } = start({ route: '/keeper' })
    // A change that arrives while the snapshot is gone is skipped, not thrown.
    Object.defineProperty(world.host.layout, 'snapshot', { get: () => null })
    expect(() => world.notify()).not.toThrow()
    expect(() => world.intent({ intent: 'startChat', startToken: 't-1' })).not.toThrow()
  })
})

describe('breakpoint continuity', () => {
  it('keeps an open column open as a drawer', () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.open()
    world.clear()
    world.setBreakpoint('default')

    expect(world.openDrawer).toHaveBeenCalledWith('chat')
    expect(world.isOpen()).toBe(true)
  })

  it('keeps an open drawer open as a column', () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open()
    world.clear()
    world.setBreakpoint('lg')

    expect(world.expandPanel).toHaveBeenCalledWith('chat')
    expect(world.isOpen()).toBe(true)
  })

  it('keeps a closed drawer closed as a column, not at the column default', () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.setBreakpoint('lg')

    expect(world.expandPanel).not.toHaveBeenCalled()
    expect(world.collapsePanel).toHaveBeenCalledWith('chat')
    expect(world.isOpen()).toBe(false)
  })

  it('keeps a closed column closed as a drawer', () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.setBreakpoint('default')

    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
  })

  it('carries an open column between two column breakpoints', () => {
    const { world } = start({ breakpoint: 'md', route: '/keeper' })
    world.open()
    world.clear()
    world.setBreakpoint('lg')

    expect(world.expandPanel).toHaveBeenCalledWith('chat')
  })

  it('does nothing when the new breakpoint resolves to the same layout', () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open()
    world.clear()
    world.setBreakpoint('unknown')

    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.closeDrawer).not.toHaveBeenCalled()
    expect(world.expandPanel).not.toHaveBeenCalled()
    expect(world.collapsePanel).not.toHaveBeenCalled()
  })

  it('never reveals the panel under /sessions', () => {
    const { world } = start({ breakpoint: 'lg', page: 'app', route: '/sessions/s-1' })
    world.open()
    world.clear()
    world.setBreakpoint('default')

    expect(world.openDrawer).not.toHaveBeenCalled()
    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
  })

  it('a flag left for one slot type does not leak into the other', () => {
    // The drawer was open on a narrow screen; on a wide one the column state decides.
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open()
    world.setBreakpoint('lg')
    world.setBreakpoint('default')
    expect(world.isOpen()).toBe(true)
    world.manager!.closeDrawer('chat')
    world.setBreakpoint('lg')
    expect(world.isOpen()).toBe(false)
  })
})

describe('mobile exclusivity', () => {
  it('opening the chat drawer closes the artifact drawer', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open('artifact')
    world.clear()
    world.startChat('t-1')
    await world.flush()

    expect(world.closeDrawer).toHaveBeenCalledWith('artifact')
    expect(world.isOpen('artifact')).toBe(false)
    expect(world.isOpen('chat')).toBe(true)
  })

  it('opening the chat drawer by hand closes the artifact drawer too', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open('artifact')
    world.clear()
    world.manager!.openDrawer('chat')
    await world.flush()

    expect(world.closeDrawer).toHaveBeenCalledWith('artifact')
  })

  it('leaves a closed artifact drawer alone', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.startChat('t-1')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalledWith('artifact')
  })

  it('does not touch the artifact column beside an open chat column', async () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.open('artifact')
    world.clear()
    world.startChat('t-1')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalled()
    expect(world.collapsePanel).not.toHaveBeenCalled()
    expect(world.isOpen('artifact')).toBe(true)
  })

  it('closing the chat drawer leaves the artifact drawer as it is', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.open()
    world.open('artifact')
    world.clear()
    world.manager!.closeDrawer('chat')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalledWith('artifact')
  })

  it('opening the artifact drawer over an open chat drawer closes the chat drawer', async () => {
    // Whoever opens it: the artifact coordinator, a tab, or any panel calling
    // `host.layout.openDrawer('artifact')`. The coordinator reads the layout.
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.manager!.openDrawer('chat')
    await world.flush()
    world.clear()
    world.manager!.openDrawer('artifact')
    await world.flush()

    expect(world.closeDrawer).toHaveBeenCalledWith('chat')
    expect(world.closeDrawer).not.toHaveBeenCalledWith('artifact')
    expect(world.isOpen('chat')).toBe(false)
    expect(world.isOpen('artifact')).toBe(true)
  })

  it('leaves a closed chat drawer alone when the artifact drawer opens', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.manager!.openDrawer('artifact')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalledWith('chat')
    expect(world.isOpen('artifact')).toBe(true)
  })

  it('does not touch the chat column when the artifact column opens', async () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.open()
    world.clear()
    world.open('artifact')
    world.notify()
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalled()
    expect(world.collapsePanel).not.toHaveBeenCalled()
    expect(world.isOpen('chat')).toBe(true)
  })

  it('keeps the chat when both drawers appear in one change, as on a breakpoint switch', async () => {
    const { world } = start({ breakpoint: 'lg', route: '/keeper' })
    world.open()
    // A drawer flag the artifact panel left from an earlier narrow screen.
    world.panel('artifact').drawerOpen = true
    world.clear()
    world.setBreakpoint('default')
    await world.flush()

    expect(world.closeDrawer).toHaveBeenCalledWith('artifact')
    expect(world.closeDrawer).not.toHaveBeenCalledWith('chat')
    expect(world.isOpen('chat')).toBe(true)
  })

  it('keeps the chat when both drawers open in the same change', async () => {
    // The manager coalesces `change`: two openings in a row reach the
    // coordinator as one, in which neither was open before.
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.manager!.openDrawer('chat')
    world.manager!.openDrawer('artifact')
    world.clear()
    await world.flush()

    expect(world.isOpen('chat')).toBe(true)
    expect(world.isOpen('artifact')).toBe(false)
    expect(world.closeDrawer.mock.calls).toEqual([['artifact']])
  })

  it('ends with one drawer open after two opens in a row, and then settles', async () => {
    const { world } = start({ breakpoint: 'default', route: '/keeper' })
    world.manager!.openDrawer('chat')
    await world.flush()
    world.manager!.openDrawer('artifact')
    await world.flush()
    world.clear()
    world.notify()
    world.notify()

    expect(world.isOpen('chat') && world.isOpen('artifact')).toBe(false)
    expect(world.isOpen('artifact')).toBe(true)
    expect(world.closeDrawer).toHaveBeenCalledTimes(0)
  })

  it('settles both drawers found open at mount once, keeping the chat, and leaves them on later changes', async () => {
    const world = new World({ breakpoint: 'default', route: '/keeper' })
    world.open()
    world.open('artifact')
    hooks.world = world
    mount(ChatCoordinator)
    await world.flush()

    expect(world.closeDrawer.mock.calls).toEqual([['artifact']])
    expect(world.isOpen('chat')).toBe(true)
    expect(world.isOpen('artifact')).toBe(false)

    world.clear()
    // A route change is the first key-changing sync after mount.
    world.go('/git', 'keeper')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalled()
  })

  it('leaves a single drawer found open at mount alone', async () => {
    const world = new World({ breakpoint: 'default', route: '/keeper' })
    world.open('artifact')
    hooks.world = world
    mount(ChatCoordinator)
    world.go('/git', 'keeper')
    await world.flush()

    expect(world.closeDrawer).not.toHaveBeenCalled()
    expect(world.isOpen('artifact')).toBe(true)
  })

  it('a drawer opened after mount is still acted on when one was already open', async () => {
    const world = new World({ breakpoint: 'default', route: '/keeper' })
    world.open()
    hooks.world = world
    mount(ChatCoordinator)
    world.clear()

    world.manager!.openDrawer('artifact')
    await world.flush()

    expect(world.closeDrawer.mock.calls).toEqual([['chat']])
    expect(world.isOpen('artifact')).toBe(true)
  })
})

describe('startup and teardown', () => {
  it('reports why it cannot start and subscribes to nothing', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const world = new World({ manager: false })
    hooks.world = world
    mount(ChatCoordinator)

    expect(error).toHaveBeenCalledWith(expect.stringContaining('kickside-chat-coordinator'), expect.objectContaining({ manager: false }))
    expect(world.bus.subscribe).not.toHaveBeenCalled()
    expect(world.topics.size).toBe(0)
    error.mockRestore()
  })

  it('subscribes to the bus, both manager events, @history, nav.changed and welcome, and releases all six', () => {
    const { world, wrapper } = start({ route: '/keeper' })

    expect(world.busHandlers.size).toBe(1)
    expect(world.listeners.change.size).toBe(1)
    expect(world.listeners.breakpoint.size).toBe(1)
    expect(world.topics.get('@history')!.size).toBe(1)
    expect(world.topics.get('nav.changed')!.size).toBe(1)
    expect(world.topics.get('welcome')!.size).toBe(1)

    wrapper.unmount()

    expect(world.unsubscribed).toBe(6)
    expect(world.busHandlers.size).toBe(0)
    expect(world.listeners.change.size).toBe(0)
    expect(world.listeners.breakpoint.size).toBe(0)
    expect(world.topics.get('@history')!.size).toBe(0)
    expect(world.topics.get('nav.changed')!.size).toBe(0)
    expect(world.topics.get('welcome')!.size).toBe(0)
  })

  it('answers nothing after teardown', () => {
    const { world, wrapper } = start({ route: '/keeper' })
    wrapper.unmount()
    world.clear()
    world.startChat('t-1')
    world.openSession('s-1', { sidebar: false })

    expect(world.updatePanel).not.toHaveBeenCalled()
    expect(world.navigate).not.toHaveBeenCalled()
  })
})

describe('first message waits for Host approval surface', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('mounts the session page before sending the first message once startup handshakes ack', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    const sentMessages: Json[] = []
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        return Promise.resolve({ topic: 'session.opened', data: { session_id: 's-first' } })
      }
      sentMessages.push(command)
      return Promise.resolve({ topic: 'session:s-first:message:m-1', data: { type: 'received' } })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-1', token: 'tok-1', message: 'Hello marked tool' },
    })
    await world.flush()

    expect(world.navigate).toHaveBeenCalledWith('/sessions/s-first')
    expect(sentMessages).toHaveLength(0)

    const listeners = [...(world.topics.get('session:s-first') ?? [])]
    expect(listeners.length).toBe(1)
    for (const handler of listeners) {
      handler({ topic: 'session:s-first', data: { type: 'command_response', success: true } })
      handler({ topic: 'session:s-first', data: { type: 'command_response', success: true } })
    }
    await world.flush()

    expect(sentMessages).toEqual([
      { type: 'session_message', session_id: 's-first', data: { text: 'Hello marked tool' } },
    ])
  })

  it('cancels the first surface wait on a rapid second startChat and never sends to the superseded session', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    const sentMessages: Json[] = []
    let opens = 0
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        opens += 1
        const id = opens === 1 ? 's-first' : 's-second'
        return Promise.resolve({ topic: 'session.opened', data: { session_id: id } })
      }
      sentMessages.push(command)
      return Promise.resolve({ topic: `session:${command.session_id}:message:m-1`, data: { type: 'received' } })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-1', token: 'tok-1', message: 'First message' },
    })
    await world.flush()

    expect(world.topics.get('session:s-first')?.size).toBe(1)
    expect(sentMessages).toHaveLength(0)

    // Rapid second start while s-first is still waiting for its approval surface.
    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-2', token: 'tok-2', message: 'Second message' },
    })
    expect(world.topics.get('session:s-first')?.size).toBe(0)

    await world.flush()
    expect(world.topics.get('session:s-second')?.size).toBe(1)

    for (const handler of [...(world.topics.get('session:s-second') ?? [])]) {
      handler({ topic: 'session:s-second', data: { type: 'command_response', success: true } })
      handler({ topic: 'session:s-second', data: { type: 'command_response', success: true } })
    }
    await vi.advanceTimersByTimeAsync(1_600)
    await world.flush()

    expect(sentMessages).toEqual([
      { type: 'session_message', session_id: 's-second', data: { text: 'Second message' } },
    ])
    expect(world.topics.get('session:s-first')?.size).toBe(0)
    expect(world.topics.get('session:s-second')?.size).toBe(0)
    expect(world.host.toast).not.toHaveBeenCalled()
  })

  it('cancels the pending surface wait on openSession and does not send or toast on the new session', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    const sentMessages: Json[] = []
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        return Promise.resolve({ topic: 'session.opened', data: { session_id: 's-first' } })
      }
      sentMessages.push(command)
      return Promise.resolve({ topic: 'error', data: { type: 'error' } })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-1', token: 'tok-1', message: 'Superseded message' },
    })
    await world.flush()

    expect(world.topics.get('session:s-first')?.size).toBe(1)

    world.openSession('s-existing')
    expect(world.topics.get('session:s-first')?.size).toBe(0)

    await vi.advanceTimersByTimeAsync(1_600)
    await world.flush()

    expect(sentMessages).toHaveLength(0)
    expect(world.host.toast).not.toHaveBeenCalled()
    expect(world.navigate).toHaveBeenLastCalledWith('/sessions/s-existing')
  })

  it('keeps the surface wait when arriving at the started session, and cancels it when navigating away', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    const sentMessages: Json[] = []
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        return Promise.resolve({ topic: 'session.opened', data: { session_id: 's-first' } })
      }
      sentMessages.push(command)
      return Promise.resolve({ topic: 'session:s-first:message:m-1', data: { type: 'received' } })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-1', token: 'tok-1', message: 'Hello route' },
    })
    await world.flush()

    // Arriving at the started session itself keeps the watcher active.
    world.go('/sessions/s-first')
    await world.flush()
    expect(world.topics.get('session:s-first')?.size).toBe(1)

    // Navigating away cancels the watcher and prevents sending.
    world.go('/agents')
    expect(world.topics.get('session:s-first')?.size).toBe(0)

    await vi.advanceTimersByTimeAsync(1_600)
    await world.flush()

    expect(sentMessages).toHaveLength(0)
    expect(world.host.toast).not.toHaveBeenCalled()
  })

  it('cancels a pending drawer surface wait when picking another session in the drawer selector', async () => {
    const { world } = start({ route: '/keeper' })
    const sentMessages: Json[] = []
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        return Promise.resolve({ topic: 'session.opened', data: { session_id: 's-drawer' } })
      }
      sentMessages.push(command)
      return Promise.resolve({ topic: 'session:s-drawer:message:m-1', data: { type: 'received' } })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'chat',
      payload: { id: 'req-1', token: 'tok-1', message: 'Drawer hello' },
    })
    await world.flush()

    expect(world.topics.get('session:s-drawer')?.size).toBe(1)

    // The drawer announcing the newly mounted session itself keeps the watcher active.
    world.pick('s-drawer')
    expect(world.topics.get('session:s-drawer')?.size).toBe(1)

    // Picking a different session cancels it immediately.
    world.pick('s-other')
    expect(world.topics.get('session:s-drawer')?.size).toBe(0)

    await vi.advanceTimersByTimeAsync(1_600)
    await world.flush()

    expect(sentMessages).toHaveLength(0)
    expect(world.host.toast).not.toHaveBeenCalled()
  })

  it('suppresses rejected toast when superseded during sendFirstMessage, while preserving the draft', async () => {
    const { world } = start({ page: 'app', route: '/sessions' })
    let resolveSend!: (value: Json) => void
    world.exchange.mockImplementation((command: Json) => {
      if (command.type === 'session_open') {
        return Promise.resolve({ topic: 'session.opened', data: { session_id: 's-first' } })
      }
      return new Promise<Json>((resolve) => { resolveSend = resolve })
    })

    world.emit({
      channel: 'kickside:chat-start-request',
      sourcePanelId: 'main',
      payload: { id: 'req-1', token: 'tok-1', message: 'Draft me on reject' },
    })
    await world.flush()

    for (const handler of [...(world.topics.get('session:s-first') ?? [])]) {
      handler({ topic: 'session:s-first', data: { type: 'command_response', success: true } })
      handler({ topic: 'session:s-first', data: { type: 'command_response', success: true } })
    }
    await world.flush()

    // User switches to another session while sendFirstMessage is still awaiting a reply.
    world.openSession('s-other')
    resolveSend({ topic: 'error', data: { type: 'error' } })
    await world.flush()

    expect(world.host.toast).not.toHaveBeenCalled()

    // Returning to s-first still finds the rejected text saved in its draft.
    world.go('/sessions/s-first')
    world.emit({
      channel: 'kickside:chat-draft',
      sourcePanelId: 'main',
      payload: { kind: 'read', sessionId: 's-first', requestId: 42 },
    })
    await world.flush()

    expect(world.bus.send).toHaveBeenCalledWith('main', 'kickside:chat-draft', {
      requestId: 42,
      draft: 'Draft me on reject',
    })
  })
})
