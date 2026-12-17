// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createApp, effectScope, ref } from 'vue'
import { createMemoryHistory, createRouter, useRoute } from 'vue-router'
import { describe, expect, it, vi } from 'vitest'
import { useSessionWorkspace } from './useSessionWorkspace'

async function workspace(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:rest(.*)*', component: { template: '<div />' } }] })
  await router.push(path)
  const app = createApp({})
  app.use(router)
  const route = app.runWithContext(() => useRoute())
  const chat = {
    sessionId: ref(''), startToken: ref(''), openSession: vi.fn(), newChat: vi.fn(), startChat: vi.fn(), recordStarted: vi.fn(),
  }
  const host = { layout: { broadcast: vi.fn(), updatePanel: vi.fn() }, openArtifact: vi.fn() }
  const scope = effectScope()
  const api = scope.run(() => {
    const result = useSessionWorkspace({
      route,
      router,
      host: host as never,
      chat: chat as never,
      mobileNavOpen: ref(true),
      mobileSessionsOpen: ref(false),
      reportOwnedPanelError: vi.fn(),
    })
    return result
  })!
  return { router, api, scope }
}

describe('Chat entry', () => {
  it('returns to the conversation that was open before the person went elsewhere', async () => {
    const { router, api, scope } = await workspace('/sessions/abc')
    await router.push('/inbox')
    api.openChatEntry()
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/sessions/abc'))
    scope.stop()
  })

  it('opens a new conversation when none was open or "+" started one', async () => {
    const first = await workspace('/inbox')
    first.api.openChatEntry()
    await vi.waitFor(() => expect(first.router.currentRoute.value.path).toBe('/sessions'))
    first.scope.stop()

    const second = await workspace('/sessions/abc')
    second.api.newSessionChat()
    await second.router.push('/agents')
    second.api.openChatEntry()
    await vi.waitFor(() => expect(second.router.currentRoute.value.path).toBe('/sessions'))
    second.scope.stop()
  })

  it('leaves the page alone when the conversations page is already open', async () => {
    const { router, api, scope } = await workspace('/sessions/abc')
    const push = vi.spyOn(router, 'push')
    api.openChatEntry()
    expect(push).not.toHaveBeenCalled()
    scope.stop()
  })
})
