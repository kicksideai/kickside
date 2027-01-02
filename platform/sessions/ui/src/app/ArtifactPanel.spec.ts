// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Session scoping for the artifact preview panel.
 *
 * The panel is scoped to the session in the URL. Two things had to be true and
 * were not: it must refuse an artifact belonging to some other session, and
 * refusing must not cost the reader the artifact they were already looking at.
 * The selection was blanked before the ownership check ran, so a rejected
 * lookup left the panel empty with no explanation.
 *
 * Session announcements (`kickside:artifact-session`) are accepted only from
 * the current main app page while it owns Sessions, the same rule the artifact
 * coordinator applies. A retired page, another panel or an unattributed sender
 * must not move the panel to a session the reader is not looking at.
 */
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ArtifactPanel from './ArtifactPanel.vue'

const hooks = vi.hoisted(() => ({
  artifacts: vi.fn(),
  artifact: vi.fn(),
  artifactContent: vi.fn(),
  routeHandler: null as null | (() => void),
  handlers: new Map<string, (message: any) => void>(),
  busHandler: null as null | ((event: unknown) => void),
  layout: { snapshot: null as unknown },
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: {},
  getLayoutManager: () => ({ on: (_: string, handler: () => void) => { hooks.routeHandler = handler; return () => {} } }),
  on: (topic: string, handler: (message: any) => void) => { hooks.handlers.set(topic, handler); return () => hooks.handlers.delete(topic) },
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHost: () => ({ layout: hooks.layout }),
  useLayoutBus: () => ({
    broadcast: vi.fn(),
    subscribe: (handler: (event: unknown) => void) => {
      hooks.busHandler = handler
      return () => {}
    },
  }),
  useHostVisibilityRefresh: (callback: () => unknown) => {
    callback()
    return true
  },
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
}))

vi.mock('./useSessionsApi.ts', () => ({
  useSessionsApi: () => ({
    artifacts: hooks.artifacts,
    artifact: hooks.artifact,
    artifactContent: hooks.artifactContent,
  }),
}))

const ARTIFACT = 'w-artifact-stub'
const SESSION = 's-1'
const MINE = { uuid: 'a-mine', artifact_id: 'a-mine', title: 'Mine', session_id: SESSION }

function mountPanel() {
  // `w-artifact` is a real custom element in the browser; Vue would try to
  // resolve it as a component here, so stub it and assert on the stub.
  return mount(ArtifactPanel, { global: { stubs: { Select: true, 'w-artifact': true } } })
}

function selectedArtifactId(wrapper: ReturnType<typeof mountPanel>): string | undefined {
  return wrapper.find(ARTIFACT).attributes('id')
}

/** The catalog load is debounced by 150ms, so promises alone are not enough. */
async function settle() {
  await flushPromises()
  await vi.advanceTimersByTimeAsync(150)
  await flushPromises()
}

/**
 * What the host layout reports for `main`: the Kickside app page (with its
 * route once it has reported one) or Keeper, which never reports a route.
 */
function setMain(page: 'app' | 'keeper', route?: string) {
  hooks.layout.snapshot = {
    panels: {
      main: page === 'app'
        ? { kind: 'page', id: 'app.views:main', ...(route ? { route } : {}) }
        : { kind: 'page', id: 'keeper:main' },
    },
  }
}

function sessionAnnouncement(sessionId: string, sourcePanelId: string | null | undefined = 'main') {
  return { channel: 'kickside:artifact-session', payload: { sessionId }, sourcePanelId }
}

beforeEach(() => {
  vi.clearAllMocks()
  hooks.busHandler = null
  hooks.routeHandler = null
  hooks.handlers.clear()
  hooks.artifacts.mockResolvedValue({ artifacts: [MINE], hasMore: false, nextCursor: '' })
  window.history.pushState({}, '', `/sessions/${SESSION}`)
  // Before its first route report the address bar stands in for the page.
  setMain('app')
})

describe('session scoping', () => {
  it('shows an artifact belonging to the session in the URL', async () => {
    const wrapper = mountPanel()
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
  })

  it('keeps the current artifact when asked to show a foreign one', async () => {
    const wrapper = mountPanel()
    await settle()
    expect(selectedArtifactId(wrapper)).toBe('a-mine')

    hooks.artifact.mockResolvedValue({
      uuid: 'a-foreign',
      artifact_id: 'a-foreign',
      title: 'Someone else’s',
      session_id: 'other-session',
    })
    hooks.busHandler!({ channel: 'kickside:artifact-open', payload: { uuid: 'a-foreign' } })
    // Deliberately NOT settle(): the 150ms catalog refresh re-selects the
    // first artifact anyway, which would mask a missing restore. Assert in
    // the window after the lookup resolves and before the refresh fires.
    await flushPromises()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
  })

  it('shows an artifact of this session that was not in the first page', async () => {
    const wrapper = mountPanel()
    await settle()

    hooks.artifact.mockResolvedValue({
      uuid: 'a-late',
      artifact_id: 'a-late',
      title: 'Late arrival',
      session_id: SESSION,
    })
    hooks.busHandler!({ channel: 'kickside:artifact-open', payload: { uuid: 'a-late' } })
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-late')
  })

  it('refuses any artifact when no session is active', async () => {
    // Off a `/sessions/<id>` route there is no session the artifact could
    // belong to, so the panel must not render one at all.
    window.history.pushState({}, '', '/agents')
    const wrapper = mountPanel()
    await settle()

    hooks.busHandler!({ channel: 'kickside:artifact-open', payload: { uuid: 'a-any' } })
    await settle()

    expect(hooks.artifact).not.toHaveBeenCalled()
    expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  })

  it('clears the panel when the shell switches session', async () => {
    const wrapper = mountPanel()
    await settle()
    expect(selectedArtifactId(wrapper)).toBe('a-mine')

    hooks.artifacts.mockResolvedValue({ artifacts: [], hasMore: false, nextCursor: '' })
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  })
})

describe('session announcements', () => {
  async function mountedOnMine() {
    const wrapper = mountPanel()
    await settle()
    expect(selectedArtifactId(wrapper)).toBe('a-mine')
    hooks.artifacts.mockResolvedValue({ artifacts: [], hasMore: false, nextCursor: '' })
    return wrapper
  }

  it('accepts one from main while the app page reports a Sessions route', async () => {
    setMain('app', `/sessions/${SESSION}`)
    const wrapper = await mountedOnMine()
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  })

  it.each([
    ['a retired page, which arrives unattributed', null],
    ['an unattributed host-realm sender', undefined],
    ['the chat panel', 'chat'],
    ['the artifact panel', 'artifact'],
  ])('keeps the artifact when the announcement comes from %s', async (_label, source) => {
    const wrapper = await mountedOnMine()
    // Spread and override: a default parameter would turn `undefined` into 'main'.
    hooks.busHandler!({ ...sessionAnnouncement('s-2'), sourcePanelId: source })
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
    expect(hooks.artifacts).toHaveBeenCalledTimes(1)
  })

  it('keeps the artifact when Keeper is the page in main', async () => {
    const wrapper = await mountedOnMine()
    setMain('keeper')
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
  })

  it('keeps the artifact when the app page no longer shows Sessions', async () => {
    const wrapper = await mountedOnMine()
    setMain('app', '/agents')
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
  })

  it('the page route in the layout wins over the address bar', async () => {
    // The address bar still says /sessions/s-1, but the page has moved on.
    const wrapper = await mountedOnMine()
    setMain('app', '/knowledge')
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()

    expect(selectedArtifactId(wrapper)).toBe('a-mine')
  })

  it('uses the address bar before the page has reported a route', async () => {
    window.history.pushState({}, '', '/agents')
    const wrapper = mountPanel()
    await settle()
    setMain('app')
    hooks.busHandler!(sessionAnnouncement('s-2'))
    await settle()
    // Off Sessions by the address bar, so nothing is accepted.
    expect(hooks.artifacts).not.toHaveBeenCalled()
    expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  })
})

it('clears on route departure before a delayed leave announcement and stops catalog requests', async () => {
  const wrapper = mountPanel()
  await settle()
  expect(selectedArtifactId(wrapper)).toBe('a-mine')
  hooks.handlers.get('session:*')!({})
  setMain('app', '/agents')
  hooks.routeHandler?.()
  hooks.busHandler!({ channel: 'kickside:artifact-session', sourcePanelId: 'main', payload: { sessionId: '' } })
  hooks.artifacts.mockClear()
  for (let i = 0; i < 3; i++) {
    hooks.handlers.get('session:*')!({})
    hooks.handlers.get('artifact:*')!({})
    await settle()
  }
  expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  expect(hooks.artifacts).not.toHaveBeenCalled()
})

it('follows host history when the main panel shows another page and unsubscribes on unmount', async () => {
  const wrapper = mountPanel()
  await settle()
  setMain('keeper')
  hooks.handlers.get('@history')?.({ path: '/other' })
  await settle()
  expect(wrapper.find(ARTIFACT).exists()).toBe(false)
  wrapper.unmount()
  expect(hooks.handlers.size).toBe(0)
})

describe('catalog refresh on realtime events', () => {
  async function requestsAfter(subscription: string, message: unknown): Promise<number> {
    mountPanel()
    await settle()
    hooks.artifacts.mockClear()
    hooks.handlers.get(subscription)!(message)
    await settle()
    return hooks.artifacts.mock.calls.length
  }

  it.each([
    ['a status change', 'session:*', { topic: 'session:s-2', data: { type: 'update', status: 'running' } }],
    ['a message', 'session:*', { topic: 'session:s-2:message:m-1', data: { type: 'content' } }],
    ['a new artifact', 'session:*', { topic: 'session:s-2', data: { type: 'update', artifact_added: 'a-2' } }],
    ['an artifact change', 'artifact:*', { topic: 'artifact:a-2', data: { artifact_id: 'a-2', session_id: 's-2' } }],
  ])('sends no request for %s of another session', async (_label, subscription, message) => {
    expect(await requestsAfter(subscription, message)).toBe(0)
  })

  it.each([
    ['a new artifact', 'session:*', { topic: 'session:s-1', data: { type: 'update', artifact_added: 'a-2' } }],
    ['a refresh request', 'session:*', { topic: 'session:s-1', data: { type: 'update', refresh: true } }],
    ['a message', 'session:*', { topic: 'session:s-1:message:m-1', data: { type: 'content' } }],
    ['an artifact change', 'artifact:*', { topic: 'artifact:a-2', data: { artifact_id: 'a-2', session_id: 's-1' } }],
    ['a deleted artifact', 'artifact:*', { topic: 'artifact:a-mine', data: { deleted: true, session_id: 's-1' } }],
  ])('reloads once for %s of the shown session', async (_label, subscription, message) => {
    expect(await requestsAfter(subscription, message)).toBe(1)
  })

  it.each([
    ['an artifact event without a session', 'artifact:*', { topic: 'artifact:a-2', data: { artifact_id: 'a-2' } }],
    ['a session event whose ids disagree', 'session:*', { topic: 'session:s-2', data: { type: 'update', session_id: 's-1' } }],
    ['an event without a topic', 'session:*', {}],
  ])('reloads for %s', async (_label, subscription, message) => {
    expect(await requestsAfter(subscription, message)).toBe(1)
  })
})
