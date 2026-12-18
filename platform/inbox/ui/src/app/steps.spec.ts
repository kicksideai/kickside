// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Inbox from './inbox.vue'

const { api, load } = vi.hoisted(() => ({ api: { get: vi.fn(), post: vi.fn() }, load: vi.fn(async () => {}) }))
vi.mock('@wippy-fe/proxy', () => ({ api, loadByTagName: load }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() },
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: vi.fn(() => vi.fn()) }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
afterEach(() => { view?.unmount(); vi.clearAllMocks(); load.mockImplementation(async () => {}) })

async function open() {
  let pending = ['c', 'b', 'a'].map((id, index) => ({ id, item_type: 'system', title: 'Item ' + id, content: 'Body ' + id, status: 'pending', priority: 'normal', created_at: 30 - index }))
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: pending, total_count: pending.length, item_count: 3, pending_count: pending.length } }))
  api.post.mockImplementation(async (url: string) => {
    const id = url.split('/').at(-2)!
    const item = { ...pending.find(row => row.id === id)!, status: 'dismissed', action: 'dismiss' }
    pending = pending.filter(row => row.id !== id)
    return { data: { success: true, item } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  return view
}
const title = () => view!.get('.kx-detail-title').text()

it('steps through the list and stops at its ends', async () => {
  await open()
  expect(view!.get('.kx-step-count').text()).toBe('1 of 3')
  expect(view!.get('[data-testid=inbox-previous]').attributes('disabled')).toBeDefined()
  await view!.get('[data-testid=inbox-next]').trigger('click')
  await view!.get('[data-testid=inbox-next]').trigger('click')
  expect(title()).toBe('Item a')
  expect(view!.get('[data-testid=inbox-next]').attributes('disabled')).toBeDefined()
  await view!.get('[data-testid=inbox-previous]').trigger('click')
  expect(title()).toBe('Item b')
})

it('goes on to the next item after one is dismissed', async () => {
  await open()
  await view!.get('[data-testid=inbox-next]').trigger('click')
  await view!.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(title()).toBe('Item a')
})

it('gives an item type with no component the notice body, and the plain body if that fails', async () => {
  await open()
  const body = view!.get('kickside-inbox-notice')
  expect([body.attributes('content'), body.attributes('item-title')]).toEqual(['Body c', 'Item c'])
  view!.unmount()
  load.mockRejectedValue(new Error('gone'))
  await open()
  expect(view!.get('wc-render-markdown').attributes('source')).toBe('Body c')
})
