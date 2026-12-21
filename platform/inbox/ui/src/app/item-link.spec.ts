// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'
import Inbox from './inbox.vue'

const state = vi.hoisted(() => ({ route: null as unknown, emit: null as unknown, get: null as unknown, changed: null as unknown, owner: '' }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (url: string) => (state.get as (url: string) => Promise<unknown>)(url) },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
  useProps: () => state.route,
  useEvents: () => state.emit,
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({
  subscribeComponentMeta: (_id: string, changed: unknown) => { state.changed = changed; return () => {} },
}))
vi.mock('primevue/tabs', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tablist', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tab', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/message', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/tag', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('primevue/button', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('./InboxItem.vue', () => ({ default: { props: ['item'], template: '<div data-testid="open-item" :data-status="item.status">{{ item.id }}</div>' } }))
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
  return { data: { success: true, items: matches, item_count: matches.length, total_count: matches.length, component_id: state.owner } }
}

let view: ReturnType<typeof mount> | undefined
const emit = vi.fn()
beforeEach(() => {
  emit.mockReset()
  state.emit = emit
  state.owner = ''
  state.changed = null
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

// Another device, a producer or a deadline changes the owner's items; the page hears of it and reloads.
async function changesElsewhere(change: () => void) {
  change()
  ;(state.changed as (event: { meta: Record<string, unknown> }) => void)({ meta: {} })
  await flushPromises()
}

it.each([['by its link', 'older'], ['from the list', '']])('keeps an item opened %s when it ends elsewhere, and shows where it stands', async (_how, route) => {
  state.owner = 'inbox-owner'
  await openAt(route)
  const open = shown()
  try {
    await changesElsewhere(() => { rows[open] = item(open, 'resolved') })
    expect(shown()).toBe(open)
    expect(view!.find('[data-testid="open-item"]').attributes('data-status')).toBe('resolved')
  } finally { rows[open] = item(open) }
})

const listedTitles = () => view!.findAll('.kx-item').map(row => row.text())

it('keeps the row of the open item in its place until the person moves on, so nothing slides under the pointer', async () => {
  state.owner = 'inbox-owner'
  await openAt('')
  const open = shown()
  const before = listedTitles().map(text => text.includes(`Title ${open}`))
  try {
    await changesElsewhere(() => { rows[open] = item(open, 'resolved') })
    expect(listedTitles().map(text => text.includes(`Title ${open}`))).toEqual(before)
    await view!.findAll('.kx-item').find(row => !row.text().includes(`Title ${open}`))!.trigger('click')
    await flushPromises()
    expect(listedTitles().some(text => text.includes(`Title ${open}`))).toBe(false)
  } finally { rows[open] = item(open) }
})

it('moves on when the open item is deleted elsewhere', async () => {
  state.owner = 'inbox-owner'
  await openAt('older')
  const { older } = rows
  try {
    await changesElsewhere(() => { delete rows.older })
    expect(shown()).toBe('newest')
  } finally { rows.older = older }
})
