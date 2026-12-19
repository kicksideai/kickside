// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'
import Inbox from './inbox.vue'

const state = vi.hoisted(() => ({ route: null as unknown, emit: null as unknown, get: null as unknown }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (url: string) => (state.get as (url: string) => Promise<unknown>)(url) },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
  useProps: () => state.route,
  useEvents: () => state.emit,
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: () => () => {} }))
vi.mock('primevue/tabs', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tablist', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tab', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/message', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tag', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/button', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('./InboxItem.vue', () => ({ default: { props: ['item'], template: '<div data-testid="open-item">{{ item.id }}</div>' } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const item = (id: string, status = 'pending') => ({
  id, item_type: 'notice', title: `Title ${id}`, content: `Body ${id}`, priority: 'normal', status, created_at: id === 'newest' ? 20 : 10,
})

const rows: Record<string, ReturnType<typeof item>> = {
  newest: item('newest'), older: item('older'), done: item('done', 'approved'),
}
const listed = (url: string) => {
  const query = new URL(url, 'http://x').searchParams
  const id = query.get('id')
  const status = query.get('status') || 'pending'
  const matches = Object.values(rows).filter(row => (!id || row.id === id)
    && (status === 'all' || (status === 'resolved' ? row.status !== 'pending' : row.status === status)))
  return { data: { success: true, items: matches, item_count: matches.length, total_count: matches.length, component_id: '' } }
}

let view: ReturnType<typeof mount> | undefined
const emit = vi.fn()
beforeEach(() => {
  emit.mockReset()
  state.emit = emit
  state.route = ref({ route: '' })
  state.get = vi.fn(async (url: string) => (url.includes('item-types') ? { data: { item_types: [] } } : listed(url)))
})
afterEach(() => { view?.unmount() })

async function openAt(route: string) {
  state.route = ref({ route })
  view = mount(Inbox)
  await flushPromises()
  return view
}
const shown = () => view!.find('[data-testid="open-item"]').text()

it('opens the item a link names, not the newest', async () => {
  await openAt('older')
  expect(shown()).toBe('older')
})

it('opens a resolved item from its link', async () => {
  await openAt('done')
  expect(shown()).toBe('done')
  expect(view!.find('.kx-item.active').text()).toContain('Title done')
})

it('says so and shows no item when the linked item does not exist', async () => {
  await openAt('missing')
  expect(view!.get('[data-testid="inbox-link-error"]').text()).toContain('does not exist')
  expect(view!.find('[data-testid="open-item"]').exists()).toBe(false)
  expect(emit).not.toHaveBeenCalled()
})

it('opens the newest item when the route names none, and the address follows it', async () => {
  await openAt('')
  expect(shown()).toBe('newest')
  expect(emit).toHaveBeenCalledWith('navigate', { path: 'newest' })
})

it('moves to a listed item and updates the address on selection', async () => {
  await openAt('older')
  await view!.findAll('.kx-item')[0].trigger('click')
  expect(shown()).toBe('newest')
  expect(emit).toHaveBeenLastCalledWith('navigate', { path: 'newest' })
})
