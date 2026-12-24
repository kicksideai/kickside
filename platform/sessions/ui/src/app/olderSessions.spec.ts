// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { enableAutoUnmount, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Session } from '../types.ts'
import Sessions from './sessions.vue'

type Event = { topic: string; data: Record<string, unknown> }

const { listeners, api, props } = vi.hoisted(() => ({
  listeners: new Map<string, (message: Event) => void>(),
  props: { mode: 'sidebar' },
  api: { list: vi.fn(), session: vi.fn(), agentTitles: vi.fn(), providerBadges: vi.fn() },
}))

vi.mock('@wippy-fe/proxy', () => ({
  host: {},
  on(topic: string, callback: (message: Event) => void) {
    listeners.set(topic, callback)
    return () => listeners.delete(topic)
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted, ref } = await import('vue')
  return {
    useProps: () => ref(props),
    useEvents: () => vi.fn(),
    useHostVisibilityRefresh: (load: () => Promise<void>) => { onMounted(load) },
  }
})
vi.mock('./useSessionsApi.ts', () => ({ useSessionsApi: () => api }))
vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))

// Reports the observed element as visible or not on request, and once when it is
// observed, as a browser does.
let atEnd = false
const observers = new Set<EndObserver>()
class EndObserver {
  private target: Element | null = null
  constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) { observers.add(this) }
  observe(target: Element) { this.target = target; queueMicrotask(() => this.report()) }
  disconnect() { this.target = null; observers.delete(this) }
  report() { if (this.target) this.callback([{ isIntersecting: atEnd }]) }
}

let server: Session[]
function chat(index: number): Session {
  const at = new Date(Date.UTC(2026, 10, 30) - index * 60_000).toISOString()
  return { session_id: `chat-${index}`, title: `Chat ${index}`, current_agent: '', current_model: '', status: 'idle', last_message_date: at }
}
function page(limit: number, offset: number) {
  return Promise.resolve({ sessions: server.slice(offset, offset + limit).map(row => ({ ...row })), total: server.length })
}
function titles(wrapper: VueWrapper) { return wrapper.findAll('.kx-name').map(name => name.text()) }
async function open() {
  const wrapper = mount(Sessions, { global: { stubs: { Button: true, MessagesDrawer: true } } })
  await flushPromises()
  return wrapper
}
async function scrollToEnd() {
  atEnd = true
  observers.forEach(observer => observer.report())
  atEnd = false
  await flushPromises()
}
async function publish(topic: string, id: string, data: Record<string, unknown>) {
  listeners.get(topic)!({ topic: topic.replace('*', id), data })
  await vi.runAllTimersAsync()
  await flushPromises()
}

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.resetAllMocks()
  listeners.clear()
  observers.clear()
  atEnd = false
  vi.stubGlobal('IntersectionObserver', EndObserver)
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  server = Array.from({ length: 250 }, (_, index) => chat(index + 1))
  api.list.mockImplementation(page)
  api.session.mockImplementation((id: string) => Promise.resolve(server.find(row => row.session_id === id) ?? null))
  api.agentTitles.mockResolvedValue({})
  api.providerBadges.mockResolvedValue({})
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Older chats', () => {
  it('loads the next hundred each time the end of the list is reached, until every chat is listed', async () => {
    const wrapper = await open()
    expect(titles(wrapper)).toHaveLength(100)

    await scrollToEnd()
    expect(titles(wrapper)).toHaveLength(200)
    await scrollToEnd()
    expect(titles(wrapper)).toEqual(server.map(row => row.title))
    expect(wrapper.find('.kx-older').exists()).toBe(false)
    expect(api.list.mock.calls).toEqual([[100, 0], [100, 100], [100, 200]])
  })

  it('says that older chats are loading while they load', async () => {
    const wrapper = await open()
    expect(wrapper.text()).not.toContain('Loading older chats')
    let answer!: (value: unknown) => void
    api.list.mockReturnValueOnce(new Promise(resolve => { answer = resolve }))
    await scrollToEnd()
    expect(wrapper.get('.kx-older').text()).toBe('Loading older chats')
    answer(await page(100, 100))
    await flushPromises()
    expect(wrapper.text()).not.toContain('Loading older chats')
  })

  it('lists a chat once when it moves up while a page loads', async () => {
    const wrapper = await open()
    let answer!: (value: unknown) => void
    api.list.mockReturnValueOnce(new Promise(resolve => { answer = resolve }))
    await scrollToEnd()
    const before = await page(100, 100)
    const moved = { ...server[149], last_message_date: '2026-12-01T00:00:00Z' }
    server = [moved, ...server.filter(row => row.session_id !== moved.session_id)]
    await publish('session:*', moved.session_id, { type: 'update', last_message_date: moved.last_message_date })
    answer(before)
    await flushPromises()

    expect(titles(wrapper)[0]).toBe('Chat 150')
    expect(titles(wrapper).filter(title => title === 'Chat 150')).toHaveLength(1)
    await scrollToEnd()
    await scrollToEnd()
    expect(titles(wrapper)).toEqual(server.map(row => row.title))
  })

  it('keeps the loaded chats on a live update and on a refresh', async () => {
    const wrapper = await open()
    await scrollToEnd()
    const moved = { ...server[179], last_message_date: '2026-12-01T00:00:00Z' }
    server = [moved, ...server.filter(row => row.session_id !== moved.session_id)]
    await publish('session:*', moved.session_id, { type: 'update', last_message_date: moved.last_message_date })
    expect(titles(wrapper)).toEqual(server.slice(0, 200).map(row => row.title))

    listeners.get('@reconnect')!({ topic: '@reconnect', data: {} })
    await flushPromises()
    expect(titles(wrapper)).toEqual(server.slice(0, 200).map(row => row.title))
  })

  it('leaves out no chat after a rename of a chat that is not loaded yet, or after a delete', async () => {
    const wrapper = await open()
    server[219].title = 'Renamed elsewhere'
    await publish('session:*', 'chat-220', { type: 'update', title: 'Renamed elsewhere' })
    expect(titles(wrapper)).toHaveLength(100)
    server = server.filter(row => row.session_id !== 'chat-40')
    await publish('session:*', 'chat-40', { type: 'update', deleted: true })
    expect(titles(wrapper)).toHaveLength(99)

    await scrollToEnd()
    await scrollToEnd()
    expect(titles(wrapper)).toEqual(server.map(row => row.title))
  })

  it('leaves out no chat when another one is deleted while a page loads', async () => {
    const wrapper = await open()
    let answer!: (value: unknown) => void
    api.list.mockReturnValueOnce(new Promise(resolve => { answer = resolve }))
    await scrollToEnd()
    server = server.filter(row => row.session_id !== 'chat-40')
    const late = await page(100, 100)
    await publish('session:*', 'chat-40', { type: 'update', deleted: true })
    answer(late)
    await flushPromises()
    expect(titles(wrapper)).toEqual(server.slice(0, 199).map(row => row.title))
  })

  it('orders chats with the same date by id, the highest first, as the server does', async () => {
    const at = '2026-11-30T00:00:00Z'
    server = ['chat-c', 'chat-b', 'chat-a'].map(id => ({ ...chat(1), session_id: id, title: id, last_message_date: at }))
    const wrapper = await open()
    server.splice(1, 0, { ...server[0], session_id: 'chat-bb', title: 'chat-bb' })
    await publish('session.opened', 'chat-bb', { session_id: 'chat-bb' })
    expect(titles(wrapper)).toEqual(['chat-c', 'chat-bb', 'chat-b', 'chat-a'])
  })

  it('shows why older chats did not load and tries again at the next visit to the end', async () => {
    const wrapper = await open()
    api.list.mockRejectedValueOnce(new Error('The server is not reachable.'))
    await scrollToEnd()
    expect(wrapper.get('.kx-err').text()).toContain('The server is not reachable.')
    expect(titles(wrapper)).toHaveLength(100)
    await scrollToEnd()
    expect(titles(wrapper)).toHaveLength(200)
  })
})
