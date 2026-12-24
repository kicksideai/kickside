// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { effectScope, ref } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it, vi } from 'vitest'
import { useChatController } from './useChatController'
import { useSessionWorkspace } from './useSessionWorkspace'

/**
 * The session workspace of the app page. Off /sessions the chat is the host's
 * `chat` panel; this page keeps the inline chat on /sessions and, on "New chat",
 * has to blank the host panel too, or Sessions would carry the drawer session
 * inline and "New chat" would open a chat that is not new.
 */
async function workspace(path = '/') {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:pathMatch(.*)*', component: {} }] })
  await router.push(path)
  const route = new Proxy({} as never, { get: (_, key) => Reflect.get(router.currentRoute.value, key) })
  const chat = useChatController()
  const mobileNavOpen = ref(true)
  const mobileSessionsOpen = ref(true)
  const reportOwnedPanelError = vi.fn()
  const calls: string[] = []
  const host = {
    layout: {
      broadcast: vi.fn((channel: string, payload: unknown) => { calls.push(`broadcast ${channel} ${JSON.stringify(payload)}`) }),
      // Recorded with the route at the time of the call: it must be blanked
      // while the reader is still where they were.
      updatePanel: vi.fn((id: string) => { calls.push(`updatePanel ${id} at ${router.currentRoute.value.fullPath}`) }),
    },
    openArtifact: vi.fn(),
  }
  const scope = effectScope()
  const api = scope.run(() => useSessionWorkspace({
    route, router, host: host as never, chat, mobileNavOpen, mobileSessionsOpen, reportOwnedPanelError,
  }))!
  return { router, chat, scope, api, host, calls, mobileNavOpen, mobileSessionsOpen, reportOwnedPanelError }
}

describe('New chat', () => {
  it('blanks the host chat panel before leaving the page, then resets the inline chat', async () => {
    const { router, chat, api, host, calls, scope } = await workspace('/agents')
    chat.openSession('inline-session')

    api.newSessionChat()
    await flushPromises()

    expect(host.layout.updatePanel).toHaveBeenCalledTimes(1)
    expect(host.layout.updatePanel).toHaveBeenCalledWith('chat', { props: { sessionId: null, startRequest: null } })
    // Cleared while still on the old route.
    expect(calls).toEqual([
      'broadcast kickside:artifact-session {"sessionId":""}',
      'updatePanel chat at /agents',
    ])
    expect(router.currentRoute.value.fullPath).toBe('/sessions')
    expect(chat.sessionId.value).toBe('')
    expect(chat.startToken.value).toBe('')
    expect(chat.generation.value).toBe(1)
    scope.stop()
  })

  it('clears both props, so neither a held session nor a pending start survives', async () => {
    const { api, host, scope } = await workspace('/sessions/s-1')

    api.newSessionChat()

    const [, patch] = host.layout.updatePanel.mock.calls[0] as unknown as [string, { props: Record<string, unknown> }]
    expect(patch.props).toEqual({ sessionId: null, startRequest: null })
    scope.stop()
  })

  it('leaves a session route for the blank /sessions', async () => {
    const { router, chat, api, scope } = await workspace('/sessions/s-1')
    chat.openSession('s-1')

    api.newSessionChat()
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/sessions')
    expect(chat.sessionId.value).toBe('')
    scope.stop()
  })

  it('leaves the artifacts gallery for the blank /sessions', async () => {
    const { router, api, scope } = await workspace('/sessions?view=artifacts')

    api.newSessionChat()
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/sessions')
    scope.stop()
  })

  it('stays put on a blank /sessions but still blanks the drawer and resets the chat', async () => {
    const { router, chat, api, host, scope } = await workspace('/sessions')
    const push = vi.spyOn(router, 'push')

    api.newSessionChat()
    await flushPromises()

    expect(push).not.toHaveBeenCalled()
    expect(host.layout.updatePanel).toHaveBeenCalledTimes(1)
    expect(chat.generation.value).toBe(1)
    scope.stop()
  })

  it('tells the artifact panel the session is gone and closes the mobile drawers', async () => {
    const { api, host, mobileNavOpen, mobileSessionsOpen, scope } = await workspace('/agents')

    api.newSessionChat()

    expect(host.layout.broadcast).toHaveBeenCalledWith('kickside:artifact-session', { sessionId: '' })
    expect(mobileNavOpen.value).toBe(false)
    expect(mobileSessionsOpen.value).toBe(false)
    scope.stop()
  })
})

describe('following the route', () => {
  it('announces the session in the URL and opens it in the inline chat', async () => {
    const { chat, api, host, scope } = await workspace('/sessions/s-1')
    api.start()

    expect(host.layout.broadcast).toHaveBeenCalledWith('kickside:artifact-session', { sessionId: 's-1' })
    expect(chat.sessionId.value).toBe('s-1')
    scope.stop()
  })

  it('announces an empty session off /sessions, so the artifact panel closes', async () => {
    const { chat, api, host, scope } = await workspace('/agents')
    api.start()

    expect(host.layout.broadcast).toHaveBeenCalledWith('kickside:artifact-session', { sessionId: '' })
    expect(chat.sessionId.value).toBe('')
    scope.stop()
  })

  it('resets the inline chat when the reader reaches the blank /sessions holding a session', async () => {
    const { router, chat, api, scope } = await workspace('/sessions/s-1')
    api.start()
    expect(chat.sessionId.value).toBe('s-1')

    await router.push('/sessions')
    await flushPromises()

    expect(chat.sessionId.value).toBe('')
    expect(chat.generation.value).toBe(1)
    scope.stop()
  })

  it('leaves the inline chat alone on the artifacts gallery', async () => {
    const { router, chat, api, scope } = await workspace('/sessions/s-1')
    api.start()

    await router.push({ path: '/sessions', query: { view: 'artifacts' } })
    await flushPromises()

    expect(chat.sessionId.value).toBe('s-1')
    expect(chat.generation.value).toBe(0)
    scope.stop()
  })

  it('does not touch the host chat panel on its own: the coordinator owns it', async () => {
    const { router, api, host, scope } = await workspace('/agents')
    api.start()
    await router.push('/sessions/s-2')
    await router.push('/knowledge')
    await flushPromises()

    expect(host.layout.updatePanel).not.toHaveBeenCalled()
    scope.stop()
  })

  it('classifies the routes', async () => {
    const { router, api, scope } = await workspace('/sessions')
    expect(api.isSessionsRoute.value).toBe(true)
    expect(api.isNewChatRoute.value).toBe(true)

    await router.push('/sessions/s-1')
    expect(api.isNewChatRoute.value).toBe(false)
    expect(api.activeSessionId.value).toBe('s-1')

    await router.push('/sessions?view=artifacts')
    expect(api.isArtifactsWorkspace.value).toBe(true)
    expect(api.isNewChatRoute.value).toBe(false)

    await router.push('/sessionsX')
    expect(api.isSessionsRoute.value).toBe(false)
    scope.stop()
  })
})

describe('choosing a session or an artifact', () => {
  it('selecting a session opens it inline and navigates, without touching the host panel', async () => {
    const { router, chat, api, host, mobileNavOpen, scope } = await workspace('/sessions')

    api.selectSession('s-5')
    await flushPromises()

    expect(chat.sessionId.value).toBe('s-5')
    expect(router.currentRoute.value.fullPath).toBe('/sessions/s-5')
    expect(host.layout.broadcast).toHaveBeenCalledWith('kickside:artifact-session', { sessionId: 's-5' })
    expect(host.layout.updatePanel).not.toHaveBeenCalled()
    expect(mobileNavOpen.value).toBe(false)
    scope.stop()
  })

  it('selecting an artifact opens its session and then the artifact in the side panel', async () => {
    const { router, chat, api, host, scope } = await workspace('/sessions?view=artifacts')

    await api.selectArtifactFromSessions({ artifactId: 'a-1', sessionId: 's-6' })

    expect(chat.sessionId.value).toBe('s-6')
    expect(router.currentRoute.value.fullPath).toBe('/sessions/s-6')
    expect(host.openArtifact).toHaveBeenCalledWith('a-1', { target: 'sidebar' })
    scope.stop()
  })

  it('reports a failed artifact open', async () => {
    const { api, host, reportOwnedPanelError, scope } = await workspace('/sessions')
    host.openArtifact.mockRejectedValueOnce(new Error('gone'))

    await api.selectArtifactFromSessions({ artifactId: 'a-1', sessionId: 's-6' })

    expect(reportOwnedPanelError).toHaveBeenCalledWith(expect.objectContaining({ message: 'gone' }))
    scope.stop()
  })

  it('opening the gallery closes the artifact panel first', async () => {
    const { router, api, host, scope } = await workspace('/sessions/s-1')

    api.openArtifactsWorkspace()
    await flushPromises()

    expect(host.layout.broadcast).toHaveBeenCalledWith('kickside:artifact-close', { panelId: 'artifact' })
    expect(router.currentRoute.value.fullPath).toBe('/sessions?view=artifacts')
    scope.stop()
  })

  it('records a started session on /sessions: announces it before the route lands', async () => {
    const { router, chat, api, host, calls, scope } = await workspace('/sessions')
    chat.startChat('agent:one')

    api.recordStartedSession('s-new')
    await flushPromises()

    expect(chat.sessionId.value).toBe('s-new')
    expect(chat.startToken.value).toBe('')
    expect(calls.at(-1)).toBe('broadcast kickside:artifact-session {"sessionId":"s-new"}')
    expect(router.currentRoute.value.fullPath).toBe('/sessions/s-new')
    expect(host.layout.updatePanel).not.toHaveBeenCalled()
    scope.stop()
  })

  it('records a started session off /sessions without navigating', async () => {
    const { router, chat, api, host, scope } = await workspace('/agents')

    api.recordStartedSession('s-new')
    await flushPromises()

    expect(chat.sessionId.value).toBe('s-new')
    expect(host.layout.broadcast).not.toHaveBeenCalled()
    expect(router.currentRoute.value.fullPath).toBe('/agents')
    scope.stop()
  })
})
