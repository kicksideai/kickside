// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref, type Ref } from 'vue'
import Inbox from './inbox.vue'

const state = vi.hoisted(() => ({ route: null as unknown, emit: null as unknown, narrow: true, changed: null as null | (() => void) }))
const rows: Record<string, unknown>[] = []
vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: async (url: string) => {
      const query = new URL(url, 'http://x').searchParams
      if (url.includes('item-types')) return { data: { item_types: [{ value: 'notice', name: 'Notice', actions: ['dismiss'] }] } }
      const [id, status] = [query.get('id'), query.get('status') || 'pending']
      const items = rows.filter(row => (!id || row.id === id) && (status === 'all' || (status === 'resolved') === (row.status !== 'pending')))
      return { data: { success: true, items: JSON.parse(JSON.stringify(items)), item_count: rows.length, total_count: items.length, component_id: '' } }
    },
    post: async (url: string) => {
      const [, id, action] = /inbox\/([^/]+)\/([^/]+)$/.exec(url)!
      const row = rows.find(candidate => candidate.id === id)!
      Object.assign(row, { status: 'dismissed', action })
      return { data: { success: true, item: { ...row } } }
    },
    delete: async (url: string) => { rows.splice(rows.findIndex(row => url.endsWith(`/${row.id}`)), 1); return { data: { success: true } } },
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
  useProps: () => state.route, useEvents: () => state.emit,
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: () => () => {} }))
const slot = vi.hoisted(() => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tabs', () => slot)
vi.mock('primevue/tablist', () => slot)
vi.mock('primevue/tab', () => slot)
vi.mock('primevue/message', () => slot)
vi.mock('primevue/tag', () => slot)
vi.mock('primevue/button', () => ({ default: { template: '<button><slot /></button>' } }))
vi.mock('./InboxItem.vue', () => ({ default: { props: ['item'], emits: ['resolve', 'delete'], template: `<div data-testid="open-item" :data-status="item.status">{{ item.id }}
  <button data-testid="act" @click="$emit('resolve', { id: item.id, action: 'dismiss' })" /><button data-testid="del" @click="$emit('delete', item.id)" /></div>` } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: ReturnType<typeof mount>
const emit = vi.fn()
beforeEach(() => {
  rows.splice(0, rows.length, ...Array.from({ length: 12 }, (_, i) => ({
    id: `item-${i}`, item_type: 'notice', title: `Title ${i}`, content: `Body ${i}`, priority: 'normal', status: 'pending', created_at: 100 - i })))
  emit.mockReset()
  state.emit = emit
  state.narrow = true
  vi.stubGlobal('matchMedia', () => ({ get matches() { return state.narrow },
    addEventListener: (_: string, changed: () => void) => { state.changed = changed }, removeEventListener: () => {} }))
})
afterEach(() => { view?.unmount(); vi.unstubAllGlobals() })

async function openAt(route: string) {
  state.route = ref({ route })
  view = mount(Inbox, { attachTo: document.body })
  await flushPromises()
}
const visible = (selector: string) => view.find(selector).exists() && view.get(selector).isVisible()
const list = () => visible('.kx-list-pane')
const open = () => (visible('[data-testid="open-item"]') ? view.get('[data-testid="open-item"]').text() : '')
const back = () => view.get('[data-testid="inbox-back"]').trigger('click')

it('opens on the list alone, with nothing chosen', async () => {
  await openAt('')
  expect(list()).toBe(true)
  expect(open()).toBe('')
  expect(emit).not.toHaveBeenCalled()
})

it('shows the tapped item alone and goes back to the same place in the list', async () => {
  await openAt('')
  const pane = view.get('.kx-list-pane').element
  pane.scrollTop = 420
  await view.findAll('.kx-item')[9].trigger('click')
  expect(list()).toBe(false)
  expect(open()).toBe('item-9')
  expect(emit).toHaveBeenLastCalledWith('navigate', { path: 'item-9' })
  pane.scrollTop = 0
  await back()
  await flushPromises()
  expect(list()).toBe(true)
  expect(open()).toBe('')
  expect(emit).toHaveBeenLastCalledWith('navigate', { path: '', back: { within: '' } })
  expect(pane.scrollTop).toBe(420)
})

it('follows the browser\'s own back from the item to the list', async () => {
  await openAt('')
  await view.findAll('.kx-item')[2].trigger('click')
  ;(state.route as Ref<{ route: string }>).value = { route: 'item-2' }
  await flushPromises()
  ;(state.route as Ref<{ route: string }>).value = { route: '' }
  await flushPromises()
  expect(list()).toBe(true)
  expect(open()).toBe('')
})

it('opens the item a link names, with the way back to the list', async () => {
  await openAt('item-4')
  expect(open()).toBe('item-4')
  expect(list()).toBe(false)
  await back()
  await flushPromises()
  expect(list()).toBe(true)
})

it('leaves the list reachable when a link names no item', async () => {
  await openAt('missing')
  expect(visible('[data-testid="inbox-link-error"]')).toBe(true)
  await back()
  await flushPromises()
  expect(list()).toBe(true)
})

it('shows the outcome after an answer, not the next item', async () => {
  await openAt('item-0')
  await view.get('[data-testid="act"]').trigger('click')
  await flushPromises()
  expect(open()).toBe('item-0')
  expect(view.get('[data-testid="open-item"]').attributes('data-status')).toBe('dismissed')
  await back()
  await flushPromises()
  expect(view.findAll('.kx-item').some(row => row.text().includes('Title 0'))).toBe(false)
})

it('returns to the list when the open item is deleted', async () => {
  await openAt('item-0')
  await view.get('[data-testid="del"]').trigger('click')
  await flushPromises()
  expect(list()).toBe(true)
  expect(open()).toBe('')
})

it('keeps the list and the item side by side on a wide screen', async () => {
  state.narrow = false
  await openAt('')
  expect(list()).toBe(true)
  expect(open()).toBe('item-0')
  expect(view.find('[data-testid="inbox-back"]').exists()).toBe(false)
  await view.get('[data-testid="act"]').trigger('click')
  await flushPromises()
  expect(open()).toBe('item-1')
})

it('opens the first item when the screen becomes wide with nothing chosen', async () => {
  await openAt('')
  state.narrow = false
  state.changed!()
  await flushPromises()
  expect(list()).toBe(true)
  expect(open()).toBe('item-0')
})

it('renders the back bar and hides the list pane while reading an item on a narrow screen', async () => {
  await openAt('item-1')
  expect(visible('[data-testid="inbox-back"]')).toBe(true)
  expect(visible('.kx-detail-pane')).toBe(true)
  expect(list()).toBe(false)
})
