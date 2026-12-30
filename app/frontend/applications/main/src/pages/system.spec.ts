// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom

import { flushPromises, mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'

function deferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })
  return { promise, resolve, reject }
}

const SYSTEM_NAV = { id: 'app.ui:system', path: '/system' }
const navigate = vi.fn()
const host = {
  navigate,
  classifyLink: (href: string) => ({ kind: href.startsWith('https:') ? 'external' : 'host-nav', href }),
}

function defaults() {
  return {
    route: { path: '/system', params: { tab: '' } },
    navItems: [SYSTEM_NAV],
    get: vi.fn(),
    schedule: vi.fn(),
    surfaceActive: ref(true),
    hostReturned: () => {},
  }
}
let page = defaults()

vi.mock('vue-router', () => ({
  useRoute: () => page.route,
  useRouter: () => ({
    beforeEach: vi.fn(() => vi.fn()),
    afterEach: vi.fn(() => vi.fn()),
  }),
}))
vi.mock('../composables/useWippy', () => ({ useHost: () => host, useApi: () => ({ get: page.get }) }))
vi.mock('../composables/useSurfaces', () => ({
  hasRenderer: () => false,
  loadRenderer: vi.fn(),
  useSurfaces: () => ({ navItems: ref(page.navItems), loaded: ref(true), loadNav: vi.fn() }),
}))
vi.mock('../app/surfaceActivity', () => ({ useSurfaceActivity: () => page.surfaceActive }))
vi.mock('../app/hostReturn', () => ({ onHostReturn: (callback: () => void) => { page.hostReturned = callback } }))
vi.mock('../composables/useRefreshLadder', () => ({
  createRefreshLadder: () => ({ schedule: page.schedule, clear: vi.fn() }),
}))
vi.mock('../app/WcSurface.vue', () => ({ default: { template: '<div />' } }))

const { default: System } = await import('./system.vue')

describe('System retained-surface refresh', () => {
  beforeEach(() => {
    navigate.mockClear()
    page = defaults()
  })

  it('states that System is not available when the account lacks the System capability', async () => {
    page.route = { path: '/system/users', params: { tab: 'users' } }
    page.navItems = [{ id: 'kickside.agents:nav_item', path: '/agents' }]

    const wrapper = mount(System)
    await flushPromises()
    expect(wrapper.text()).toContain('System is not available for this account.')
    expect(wrapper.text()).not.toContain('System sections could not be loaded.')
    expect(page.get).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('serializes a reveal behind the initial load and keeps the registry refresh ladder', async () => {
    const { get, schedule, surfaceActive } = page
    const first = deferred<{ data: { success: boolean; tabs: unknown[] } }>()
    const second = deferred<{ data: { success: boolean; tabs: unknown[] } }>()
    get.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise)

    const wrapper = mount(System)
    expect(get).toHaveBeenCalledTimes(1)

    surfaceActive.value = false
    await nextTick()
    surfaceActive.value = true
    await nextTick()
    expect(get).toHaveBeenCalledTimes(1)

    first.resolve({ data: { success: true, tabs: [] } })
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(2)
    second.resolve({ data: { success: true, tabs: [] } })
    await flushPromises()

    window.dispatchEvent(new Event('kickside:registry-changed'))
    expect(schedule).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('reloads its tabs when the host brings the page back, while System is on show', async () => {
    const { get, surfaceActive } = page
    get.mockResolvedValue({ data: { success: true, tabs: [] } })

    const wrapper = mount(System)
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(1)

    page.hostReturned()
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(2)

    surfaceActive.value = false
    await nextTick()
    page.hostReturned()
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(2)
    wrapper.unmount()
  })

  it('routes registry header links through the host and preserves native modified and external clicks', async () => {
    const links = [
      { key: 'console', label: 'Console', icon: 'tabler:settings', render: 'link', url: '/console' },
      { key: 'docs', label: 'Docs', icon: 'tabler:book', render: 'link', url: 'https://docs.example.org/' },
    ]
    page.get.mockResolvedValue({ data: { success: true, tabs: links } })

    const wrapper = mount(System)
    await flushPromises()
    const anchors = wrapper.findAll('a.system-head-link')
    expect(anchors.map(link => link.attributes('href'))).toEqual(links.map(link => link.url))
    const plain = new MouseEvent('click', { button: 0, cancelable: true })
    anchors[0].element.dispatchEvent(plain)
    expect(plain.defaultPrevented).toBe(true)
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/console')
    navigate.mockClear()
    for (const modifiers of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      const event = new MouseEvent('click', { cancelable: true, ...modifiers })
      anchors[0].element.dispatchEvent(event)
      expect(event.defaultPrevented).toBe(false)
    }
    const external = new MouseEvent('click', { button: 0, cancelable: true })
    anchors[1].element.dispatchEvent(external)
    expect(external.defaultPrevented).toBe(false)
    expect(navigate).not.toHaveBeenCalled()
    wrapper.unmount()
  })
})
