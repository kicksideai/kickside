// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Routing contract for the artifact coordinator.
 *
 * The rule under test: the artifact side panel is only meaningful next to the
 * session in the URL. On a `/sessions/<id>` route an artifact opens there; off
 * it — where the same chat component runs as the host chat drawer over
 * unrelated pages — it opens in a modal, and an artifact that merely *arrives*
 * opens nothing at all.
 *
 * Every case here corresponds to a defect that shipped at least once, so these
 * are regression guards rather than illustrations.
 *
 * The chat panel has its own coordinator (ChatCoordinator), so this one no
 * longer forwards chat intents. Session announcements from the app page
 * (`kickside:artifact-session`) are accepted only through
 * `acceptsArtifactSession`: a message attributed to the current main app page
 * while it owns Sessions. A retired page, another panel and an unattributed
 * sender are dropped, because they could move the panel to a session the
 * reader is not looking at.
 */
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ArtifactCoordinator from './ArtifactCoordinator.vue'

const hooks = vi.hoisted(() => ({
  manager: {
    activeBreakpoint: 'lg',
    expandPanel: vi.fn(),
    openDrawer: vi.fn(),
    collapsePanel: vi.fn(),
    closeDrawer: vi.fn(),
    on: vi.fn(),
  },
  layout: {
    openModal: vi.fn(),
    closeModal: vi.fn(),
    snapshot: null as unknown,
  },
  bus: {
    broadcast: vi.fn(),
    send: vi.fn(),
    subscribe: vi.fn(),
  },
  artifact: vi.fn(),
  exchange: vi.fn(async () => ({ topic: 'session.opened', data: { session_id: 'started-chat' } })),
  /** Handlers the component registers, captured at mount. */
  busHandler: null as null | ((event: unknown) => void),
  topics: {} as Record<string, (message: any) => void>,
  managerEvents: {} as Record<string, () => void>,
  stops: vi.fn(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  getLayoutManager: () => hooks.manager,
  ws: { sendWithResponse: hooks.exchange, send: vi.fn() },
  on: (topic: string, handler: (message: any) => void) => {
    hooks.topics[topic] = handler
    return hooks.stops
  },
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHost: () => ({ layout: hooks.layout }),
  useLayoutBus: () => ({
    broadcast: hooks.bus.broadcast,
    send: hooks.bus.send,
    subscribe: (handler: (event: unknown) => void) => {
      hooks.busHandler = handler
      return hooks.stops
    },
  }),
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
  useHostVisibilityRefresh: (callback: () => unknown) => callback(),
}))

vi.mock('./useSessionsApi.ts', () => ({
  useSessionsApi: () => ({ artifact: hooks.artifact }),
}))

const SESSION = 's-1'

function setPath(path: string) {
  window.history.pushState({}, '', path)
}

/**
 * What the host layout reports for `main`. The app page reports its full route
 * (and none before its first report); another page, such as Keeper, never does.
 */
function setMain(page: 'app' | 'keeper', route?: string) {
  hooks.layout.snapshot = {
    layouts: {
      default: {
        children: [
          { panel: 'main' },
          { panel: 'chat', display: 'drawer-right' },
          { panel: 'artifact', display: 'drawer-right' },
        ],
      },
      lg: {
        children: [
          { panel: 'main' },
          { panel: 'chat', collapsible: true, collapsed: true },
          { panel: 'artifact', collapsible: true, collapsed: true },
        ],
      },
    },
    panels: {
      main: page === 'app'
        ? { kind: 'page', id: 'app.views:main', ...(route ? { route } : {}) }
        : { kind: 'page', id: 'keeper:main' },
    },
  }
}

/** The address bar and the layout agree: the app page shows this route. */
function openAppRoute(route: string) {
  setPath(route.split(/[?#]/)[0])
  setMain('app', route)
}

/** Drains the title fetch and the deferred `setTimeout(0)` broadcast. */
async function settle() {
  await flushPromises()
  await vi.advanceTimersByTimeAsync(0)
  await flushPromises()
}

function openIntent(extra: Record<string, unknown> = {}, sourcePanelId: string | null = 'main') {
  return {
    channel: '@HOST/intent',
    payload: { intent: 'openArtifact', uuid: 'a-1', target: 'sidebar', ...extra },
    sourcePanelId,
  }
}

function mountCoordinator() {
  const wrapper = mount(ArtifactCoordinator)
  return wrapper
}

/** The shell announces the session a navigation is about to reach. */
function sessionAnnouncement(sessionId: string, sourcePanelId: string | null = 'main') {
  return { channel: 'kickside:artifact-session', payload: { sessionId }, sourcePanelId }
}

const wsPush = (message: unknown) => hooks.topics['action:*'](message)
const historyChange = (path: string) => hooks.topics['@history']({ path })
const layoutChange = () => hooks.managerEvents.change()

beforeEach(() => {
  vi.clearAllMocks()
  hooks.busHandler = null
  hooks.topics = {}
  hooks.managerEvents = {}
  hooks.manager.activeBreakpoint = 'lg'
  hooks.manager.on.mockImplementation((event: string, handler: () => void) => {
    hooks.managerEvents[event] = handler
    return hooks.stops
  })
  hooks.artifact.mockResolvedValue({ title: 'Quarterly report' })
  setPath('/')
  // The app page is in `main`; before its first report the address bar stands in.
  setMain('app')
})

describe('on a session route', () => {
  beforeEach(() => setPath(`/sessions/${SESSION}`))

  it('seeds the active session from the address bar', async () => {
    // A click can land before the shell broadcasts, so the panel must already
    // be considered valid at mount.
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.expandPanel).toHaveBeenCalledWith('artifact')
    expect(hooks.layout.openModal).not.toHaveBeenCalled()
  })

  it('opens a clicked artifact in the panel and tells it which one', async () => {
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.expandPanel).toHaveBeenCalledWith('artifact')
    expect(hooks.manager.openDrawer).toHaveBeenCalledWith('artifact')
    expect(hooks.bus.broadcast).toHaveBeenCalledWith('kickside:artifact-open', { uuid: 'a-1' })
  })

  it('opens an arriving artifact in the panel', async () => {
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'arrival' }))
    await settle()

    expect(hooks.manager.expandPanel).toHaveBeenCalledWith('artifact')
  })

  it('honours an explicit request for a modal', async () => {
    // A child that asks for a modal knows something the coordinator does not;
    // being on a session route must not override it.
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click', target: 'modal' }))
    await settle()

    expect(hooks.layout.openModal).toHaveBeenCalled()
    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
  })
})

describe('off a session route', () => {
  beforeEach(() => setPath('/agents'))

  it('opens a clicked artifact in a modal, never the panel', async () => {
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
    expect(hooks.layout.openModal).toHaveBeenCalledWith(
      'artifact-modal',
      expect.objectContaining({ kind: 'artifact', id: 'a-1', title: 'Quarterly report' }),
    )
  })

  it('opens nothing when an artifact merely arrives', async () => {
    // The sidebar chat runs over unrelated pages; an artifact appearing there
    // must not throw a modal over whatever the reader is doing.
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'arrival' }))
    await settle()

    expect(hooks.layout.openModal).not.toHaveBeenCalled()
    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
  })

  it('treats an intent with no reason as a deliberate open', async () => {
    // Publishers that predate `reason` omit it; they were always clicks.
    mountCoordinator()
    hooks.busHandler!(openIntent())
    await settle()

    expect(hooks.layout.openModal).toHaveBeenCalled()
  })

  it('still opens a modal when the title lookup fails', async () => {
    hooks.artifact.mockRejectedValue(new Error('gone'))
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.layout.openModal).toHaveBeenCalledWith(
      'artifact-modal',
      expect.objectContaining({ id: 'a-1', title: 'Artifact' }),
    )
  })

  it('closes the modal before reopening it', async () => {
    // The receiver silently drops `openModal` for an id that is already open,
    // so replacing a live modal's contents does nothing without this.
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    const closeOrder = hooks.layout.closeModal.mock.invocationCallOrder.at(-1)!
    const openOrder = hooks.layout.openModal.mock.invocationCallOrder.at(-1)!
    expect(closeOrder).toBeLessThan(openOrder)
  })

  it('does not let a superseded title lookup reopen a stale artifact', async () => {
    // Two clicks in flight: the first resolving last must not win.
    let resolveFirst!: (value: unknown) => void
    hooks.artifact
      .mockImplementationOnce(() => new Promise((resolve) => { resolveFirst = resolve }))
      .mockResolvedValueOnce({ title: 'Second' })

    mountCoordinator()
    hooks.busHandler!(openIntent({ uuid: 'a-old', reason: 'click' }))
    hooks.busHandler!(openIntent({ uuid: 'a-new', reason: 'click' }))
    await settle()
    resolveFirst({ title: 'First' })
    await settle()

    const opened = hooks.layout.openModal.mock.calls.map(call => (call[1] as { id: string }).id)
    expect(opened).toEqual(['a-new'])
  })
})

describe('following the shell', () => {
  it('closes both surfaces when the session changes', async () => {
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(hooks.manager.collapsePanel).toHaveBeenCalledWith('artifact')
    expect(hooks.manager.closeDrawer).toHaveBeenCalledWith('artifact')
    expect(hooks.layout.closeModal).toHaveBeenCalledWith('artifact-modal')
  })

  it('accepts the announcement before the app page has reported a route, from the host path', async () => {
    setPath(`/sessions/${SESSION}`)
    setMain('app')
    mountCoordinator()
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(hooks.manager.collapsePanel).toHaveBeenCalledWith('artifact')
  })

  it('closes the modal on a route change that keeps the same session', async () => {
    // Walking between two non-session routes leaves the session id empty both
    // times. The modal belongs to the page it was opened over, so it must still
    // close.
    openAppRoute('/agents')
    mountCoordinator()
    setMain('app', '/knowledge')
    layoutChange()
    await settle()

    expect(hooks.layout.closeModal).toHaveBeenCalledWith('artifact-modal')
    expect(hooks.manager.collapsePanel).not.toHaveBeenCalled()
  })

  it('stops routing to the panel once the session is gone', async () => {
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    hooks.busHandler!(sessionAnnouncement(''))
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
    expect(hooks.layout.openModal).toHaveBeenCalled()
  })

  it('follows a host path change while Keeper is in main', async () => {
    setPath(`/sessions/${SESSION}`)
    setMain('keeper')
    mountCoordinator()
    setPath('/keeper')
    historyChange('/keeper')
    await settle()

    expect(hooks.layout.closeModal).toHaveBeenCalledWith('artifact-modal')
    expect(hooks.manager.collapsePanel).toHaveBeenCalledWith('artifact')

    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()
    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
    expect(hooks.layout.openModal).toHaveBeenCalled()
  })

  it('follows the app page route in the layout snapshot', async () => {
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    setMain('app', '/agents')
    layoutChange()
    await settle()

    expect(hooks.manager.collapsePanel).toHaveBeenCalledWith('artifact')
    expect(hooks.layout.closeModal).toHaveBeenCalledWith('artifact-modal')
  })

  it('takes the session from a new session route and then opens artifacts in the panel', async () => {
    openAppRoute('/agents')
    mountCoordinator()
    setMain('app', '/sessions/s-7')
    layoutChange()
    hooks.layout.closeModal.mockClear()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.expandPanel).toHaveBeenCalledWith('artifact')
    expect(hooks.layout.openModal).not.toHaveBeenCalled()
  })

  it('closes the modal and invalidates a delayed title when history changes only the query or hash', async () => {
    openAppRoute('/agents?tab=2#top')
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()
    expect(hooks.layout.openModal).toHaveBeenCalledTimes(1)
    hooks.layout.closeModal.mockClear()

    let finishTitle!: (detail: { title: string }) => void
    hooks.artifact.mockImplementationOnce(() => new Promise(resolve => { finishTitle = resolve }))
    hooks.busHandler!(openIntent({ reason: 'click' }))
    // Back moves the address before the iframe updates the layout snapshot.
    window.history.replaceState({}, '', '/agents?tab=1#bottom')
    window.dispatchEvent(new PopStateEvent('popstate'))
    finishTitle({ title: 'Late artifact' })
    await settle()

    expect(hooks.layout.closeModal).toHaveBeenCalledWith('artifact-modal')
    expect(hooks.layout.openModal).toHaveBeenCalledTimes(1)
    expect(hooks.manager.collapsePanel).not.toHaveBeenCalled()
  })

  it('opens chat for a pre-drawer app using only the exchanged session ID', async () => {
    openAppRoute('/agents')
    delete (hooks.layout.snapshot as any).panels.chat
    mountCoordinator()
    hooks.busHandler!({ channel: '@HOST/intent', payload: {
      intent: 'startChat', startToken: 'private-legacy-start', sidebar: true,
    } })
    await settle()
    expect(hooks.exchange).toHaveBeenCalledWith({ type: 'session_open', start_token: 'private-legacy-start' })
    expect(hooks.bus.send).toHaveBeenCalledWith('main', 'kickside:chat-open', {
      intent: 'openSession', uuid: 'started-chat', sidebar: true,
    })
  })

  it('releases every subscription on teardown', () => {
    const wrapper = mountCoordinator()
    wrapper.unmount()

    // bus, action pushes, @history and the manager's change event.
    expect(hooks.stops).toHaveBeenCalledTimes(4)
  })
})

describe('session announcements are accepted only from the current app page', () => {
  beforeEach(() => openAppRoute(`/sessions/${SESSION}`))

  it.each([
    ['a retired page, which arrives unattributed', null],
    ['an unattributed host-realm sender', undefined],
    ['the chat panel', 'chat'],
    ['the artifact panel', 'artifact'],
  ])('drops one from %s', async (_label, source) => {
    mountCoordinator()
    // Spread and override: a default parameter would turn `undefined` into 'main'.
    hooks.busHandler!({ ...sessionAnnouncement('s-2'), sourcePanelId: source })
    await settle()

    expect(hooks.manager.collapsePanel).not.toHaveBeenCalled()
    expect(hooks.layout.closeModal).not.toHaveBeenCalled()
    // The panel still belongs to the session in the URL.
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()
    expect(hooks.manager.expandPanel).toHaveBeenCalledWith('artifact')
  })

  it('drops one from main when Keeper is the page in main', async () => {
    setMain('keeper')
    mountCoordinator()
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(hooks.manager.collapsePanel).not.toHaveBeenCalled()
    expect(hooks.layout.closeModal).not.toHaveBeenCalled()
  })

  it('drops one from main once the app page no longer shows Sessions', async () => {
    mountCoordinator()
    // The page moved on, but its late message is still in flight.
    setMain('app', '/agents')
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(hooks.manager.collapsePanel).not.toHaveBeenCalled()
  })

  it('accepts one from main while the app page shows Sessions', async () => {
    mountCoordinator()
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(hooks.manager.collapsePanel).toHaveBeenCalledWith('artifact')
  })
})

describe('the chat panel has its own coordinator', () => {
  it.each([
    [{ intent: 'startChat', startToken: 't-1', sidebar: true }],
    [{ intent: 'openSession', uuid: 's-1', sidebar: true }],
    [{ intent: 'startChat', startToken: 't-1' }],
  ])('does not forward %j to any surface', async (payload) => {
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    hooks.busHandler!({ channel: '@HOST/intent', payload, sourcePanelId: 'main' })
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
    expect(hooks.manager.openDrawer).not.toHaveBeenCalled()
    expect(hooks.manager.closeDrawer).not.toHaveBeenCalled()
    expect(hooks.layout.openModal).not.toHaveBeenCalled()
    expect(hooks.bus.broadcast).not.toHaveBeenCalled()
  })

  it('opens the artifact drawer and leaves the chat drawer to the chat coordinator on a narrow screen', async () => {
    // The chat coordinator watches the layout for either drawer opening, however
    // it was opened, and closes the other: see ChatCoordinator.spec.ts.
    hooks.manager.activeBreakpoint = 'default'
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.openDrawer).toHaveBeenCalledWith('artifact')
    expect(hooks.manager.closeDrawer).not.toHaveBeenCalledWith('chat')
  })

  it('leaves the chat column alone when the artifact panel opens on a wide screen', async () => {
    hooks.manager.activeBreakpoint = 'lg'
    openAppRoute(`/sessions/${SESSION}`)
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }))
    await settle()

    expect(hooks.manager.closeDrawer).not.toHaveBeenCalledWith('chat')
    expect(hooks.manager.collapsePanel).not.toHaveBeenCalledWith('chat')
  })

  it('opens a clicked artifact in the modal from the chat drawer over another page', async () => {
    // The chat drawer runs over Keeper too. The artifact side panel is only
    // meaningful next to its own session, so the click opens the modal.
    setPath('/keeper')
    setMain('keeper')
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'click' }, 'chat'))
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
    expect(hooks.layout.openModal).toHaveBeenCalledWith(
      'artifact-modal',
      expect.objectContaining({ kind: 'artifact', id: 'a-1' }),
    )
  })

  it('opens nothing for an artifact that arrives in the chat drawer over another page', async () => {
    setPath('/keeper')
    setMain('keeper')
    mountCoordinator()
    hooks.busHandler!(openIntent({ reason: 'arrival' }, 'chat'))
    await settle()

    expect(hooks.layout.openModal).not.toHaveBeenCalled()
    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
  })
})

describe('websocket sidebar pushes', () => {
  beforeEach(() => setPath(`/sessions/${SESSION}`))

  it('reads the command from the topic, not a payload field', async () => {
    // The proxy delivers the raw `{ topic, data }` envelope; reading
    // `envelope.action` matched nothing and made this handler dead code.
    mountCoordinator()
    wsPush({ topic: 'action:sidebar', data: { artifact_uuid: 'a-9' } })
    await settle()

    expect(hooks.bus.broadcast).toHaveBeenCalledWith('kickside:artifact-open', { uuid: 'a-9' })
  })

  it('ignores commands other than sidebar', async () => {
    mountCoordinator()
    wsPush({ topic: 'action:refresh', data: { artifact_uuid: 'a-9' } })
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
  })

  it('ignores a push aimed at a different session', async () => {
    mountCoordinator()
    wsPush({ topic: 'action:sidebar', data: { artifact_uuid: 'a-9', session_id: 'other' } })
    await settle()

    expect(hooks.manager.expandPanel).not.toHaveBeenCalled()
  })

  it('never throws a modal over an unrelated page', async () => {
    // A server push is not a click. Off a session route it must stay silent.
    setPath('/agents')
    mountCoordinator()
    wsPush({ topic: 'action:sidebar', data: { artifact_uuid: 'a-9' } })
    await settle()

    expect(hooks.layout.openModal).not.toHaveBeenCalled()
  })
})
