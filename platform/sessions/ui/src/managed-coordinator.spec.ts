// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises } from '@vue/test-utils'
import { addCollection } from '@iconify/vue'
import { expect, it, vi } from 'vitest'
// @ts-expect-error The App serves this custom element as plain JavaScript.
import { HOST_CHROME_ICONS, KicksideManagedCoordinator, registerHostChromeIcons } from '../../../../app/static/managed-coordinator.js'

const transport = vi.hoisted(() => ({
  sendWithResponse: vi.fn(),
  welcome: new Set<() => void>(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => ({ data: { components: [] } }) },
  define: vi.fn(),
  on: (topic: string, handler: () => void) => {
    if (topic === 'welcome') transport.welcome.add(handler)
    return () => transport.welcome.delete(handler)
  },
  ws: { sendWithResponse: transport.sendWithResponse },
}))

it('waits for the Host socket when released Sessions requires an inline start', async () => {
  customElements.define('kickside-managed-coordinator', KicksideManagedCoordinator)
  const coordinator = new KicksideManagedCoordinator()
  const navigate = vi.fn()
  const toast = vi.fn()
  let receiveIntent: (event: unknown) => void = () => {}
  Object.assign(coordinator, {
    __wippyHost: { navigate, toast },
    __wippyHostBus: { subscribe: (handler: typeof receiveIntent) => {
      receiveIntent = handler
      return () => {}
    } },
  })
  transport.sendWithResponse
    .mockRejectedValueOnce(new Error('WebSocket is not connected'))
    .mockResolvedValue({ topic: 'session.opened', data: { session_id: 'new' } })

  document.body.append(coordinator)
  try {
    await flushPromises()
    receiveIntent({ channel: '@HOST/intent', payload: { intent: 'startChat', startToken: 't-1' } })
    await flushPromises()
    expect(toast).not.toHaveBeenCalled()
    expect(navigate).not.toHaveBeenCalled()

    for (const signal of [...transport.welcome]) signal()
    await flushPromises()
    expect(transport.welcome.size).toBe(0)
    expect(transport.sendWithResponse).toHaveBeenCalledTimes(2)
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/sessions/new')
  } finally {
    coordinator.remove()
  }
})

it('registers host chrome Tabler icons (including tabler:x) offline for both @iconify/vue and iconify-icon', () => {
  expect(HOST_CHROME_ICONS.prefix).toBe('tabler')
  expect(HOST_CHROME_ICONS.icons.x?.body).toContain('<path')
  expect(HOST_CHROME_ICONS.icons['chevron-down']?.body).toContain('<path')

  const elementAddCollection = vi.fn()
  const getSpy = vi.spyOn(customElements, 'get').mockImplementation((tag: string) =>
    tag === 'iconify-icon' ? ({ addCollection: elementAddCollection } as unknown as CustomElementConstructor) : undefined)
  try {
    registerHostChromeIcons()
    expect(addCollection).toHaveBeenCalledWith(HOST_CHROME_ICONS)
    expect(elementAddCollection).toHaveBeenCalledWith(HOST_CHROME_ICONS)
  } finally {
    getSpy.mockRestore()
  }
})
