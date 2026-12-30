// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Inbox from './inbox.vue'

const { api, load, hostProps } = vi.hoisted(() => ({
  api: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
  load: vi.fn(async () => {}),
  hostProps: { value: {} as Record<string, unknown> },
}))
vi.mock('@wippy-fe/proxy', () => ({ api, loadByTagName: load }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() },
  useProps: () => hostProps,
  useEvents: () => vi.fn(),
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: vi.fn(() => vi.fn()) }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
afterEach(() => { view?.unmount(); vi.clearAllMocks(); hostProps.value = {}; load.mockImplementation(async () => {}) })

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

it('steps through the list, keeps icon-only button classes, and stops at its ends', async () => {
  await open()
  expect(view!.get('.kx-step-count').text()).toBe('1 of 3')
  for (const id of ['inbox-toggle-read', 'inbox-toggle-archive', 'inbox-previous', 'inbox-next']) {
    const classes = view!.get(`[data-testid=${id}]`).classes()
    expect(classes).toContain('p-button-icon-only')
    expect(classes).toContain('p-button-rounded')
    expect(classes).toContain('p-button-sm')
  }
  expect(view!.get('[data-testid=inbox-previous]').attributes('title')).toBe('Previous item')
  expect(view!.get('[data-testid=inbox-next]').attributes('title')).toBe('Next item')
  expect(view!.get('[data-testid=inbox-previous]').attributes('disabled')).toBeDefined()
  await view!.get('[data-testid=inbox-next]').trigger('click')
  await view!.get('[data-testid=inbox-next]').trigger('click')
  expect(title()).toBe('Item a')
  expect(view!.get('[data-testid=inbox-next]').attributes('disabled')).toBeDefined()
  await view!.get('[data-testid=inbox-previous]').trigger('click')
  expect(title()).toBe('Item b')
})

it('preserves keyboard focus while stepping and falls back to the sibling button at list ends', async () => {
  await open()
  const prev = view!.get('[data-testid=inbox-previous]')
  const next = view!.get('[data-testid=inbox-next]')
  const prevEl = prev.element as HTMLButtonElement
  const nextEl = next.element as HTMLButtonElement

  nextEl.focus()
  expect(document.activeElement).toBe(nextEl)
  await next.trigger('click')
  await flushPromises()
  expect(title()).toBe('Item b')
  expect(document.activeElement).toBe(nextEl)

  // Stepping to the last item disables Next; focus must move to Previous instead of dropping to body.
  await next.trigger('click')
  await flushPromises()
  expect(title()).toBe('Item a')
  expect(nextEl.disabled).toBe(true)
  expect(document.activeElement).toBe(prevEl)

  // Stepping back to the first item disables Previous; focus must move to Next.
  await prev.trigger('click')
  await flushPromises()
  expect(title()).toBe('Item b')
  expect(document.activeElement).toBe(prevEl)

  await prev.trigger('click')
  await flushPromises()
  expect(title()).toBe('Item c')
  expect(prevEl.disabled).toBe(true)
  expect(document.activeElement).toBe(nextEl)
})

it('resets both .kx-detail-body and .kx-detail-pane scrollTop to 0 when stepping between items', async () => {
  await open()
  const pane = view!.get('.kx-detail-pane').element as HTMLElement
  const body = view!.get('.kx-detail-body').element as HTMLElement
  pane.scrollTop = 240
  body.scrollTop = 180

  await view!.get('[data-testid=inbox-next]').trigger('click')
  await flushPromises()
  expect(title()).toBe('Item b')
  expect(pane.scrollTop).toBe(0)
  expect(body.scrollTop).toBe(0)
})

it('resets item-local decision form state and WC failure state when stepping between items', async () => {
  const decisions = [
    {
      id: 'dec-1', item_type: 'flow_decision', title: 'Decision 1', content: 'Body 1', status: 'pending', priority: 'normal', created_at: 30,
      metadata: { form: { type: 'object', properties: { note: { type: 'string', title: 'Note', default: 'Default 1' } } } },
    },
    {
      id: 'dec-2', item_type: 'flow_decision', title: 'Decision 2', content: 'Body 2', status: 'pending', priority: 'normal', created_at: 29,
      metadata: { form: { type: 'object', properties: { note: { type: 'string', title: 'Note', default: 'Default 2' } } } },
    },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'flow_decision', name: 'Decision', actions: ['approve', 'reject'] }] } }
    : { data: { success: true, items: decisions, total_count: decisions.length, item_count: 2, pending_count: 2 } }))
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  const input1 = view.get('[data-testid=decision-note]')
  const input1El = input1.element as HTMLInputElement
  expect(input1El.value).toBe('Default 1')
  await input1.setValue('Unsaved draft for decision 1')
  await view.get('[data-testid=inbox-next]').trigger('click')
  await flushPromises()

  expect(title()).toBe('Decision 2')
  const input2El = view.get('[data-testid=decision-note]').element as HTMLInputElement
  expect(input2El.value).toBe('Default 2')
  // Fresh DOM input mounted per item via :key="item.id" on .kx-decision-form.
  expect(input2El).not.toBe(input1El)
  view.unmount()

  // Also verify WC load failure on item 1 does not leak to item 2.
  let noticeAttempts = 0
  load.mockImplementation(async (tag?: string) => {
    if (tag === 'kickside-inbox-notice' && ++noticeAttempts === 1) throw new Error('transient load error')
  })
  await open()
  expect(view!.find('kickside-inbox-notice').exists()).toBe(false)
  expect(view!.get('wc-render-markdown').attributes('source')).toBe('Body c')

  await view!.get('[data-testid=inbox-next]').trigger('click')
  await flushPromises()
  expect(title()).toBe('Item b')
  expect(view!.get('kickside-inbox-notice').attributes('content')).toBe('Body b')
})

it('goes on to the next item after one is dismissed and awaits mark-read before reloading the list', async () => {
  let pending = ['c', 'b', 'a'].map((id, index) => ({
    id, item_type: 'system', title: 'Item ' + id, content: 'Body ' + id,
    status: 'pending', priority: 'normal', is_read: false, created_at: 30 - index,
  }))
  const calls: string[] = []
  let releaseMarkReadA: (() => void) | null = null
  api.get.mockImplementation(async (url: string) => {
    calls.push(`GET ${url}`)
    return url.endsWith('/item-types')
      ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
      : { data: { success: true, items: pending.map(r => ({ ...r })), total_count: pending.length, item_count: 3, pending_count: pending.length, unread_count: pending.filter(i => !i.is_read).length } }
  })
  api.post.mockImplementation(async (url: string, body?: { read?: boolean }) => {
    calls.push(`POST ${url}`)
    if (url.endsWith('/state')) {
      const id = url.split('/').at(-2)!
      if (id === 'a') {
        await new Promise<void>((res) => { releaseMarkReadA = res })
      }
      const row = pending.find(r => r.id === id)
      if (row && body?.read !== undefined) row.is_read = body.read
      return { data: { success: true, item: row } }
    }
    const id = url.split('/').at(-2)!
    const item = { ...pending.find(row => row.id === id)!, status: 'dismissed', action: 'dismiss' }
    pending = pending.filter(row => row.id !== id)
    return { data: { success: true, item } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await view.get('[data-testid=inbox-next]').trigger('click')
  await flushPromises()
  calls.length = 0

  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()

  expect(title()).toBe('Item a')
  // POST /state for the auto-opened next item must settle BEFORE GET /api/v1/inbox reload fires.
  expect(calls).toEqual(['POST /api/v1/inbox/b/dismiss', 'POST /api/v1/inbox/a/state'])
  expect(releaseMarkReadA).toBeTypeOf('function')

  releaseMarkReadA!()
  await flushPromises()
  expect(calls).toEqual([
    'POST /api/v1/inbox/b/dismiss',
    'POST /api/v1/inbox/a/state',
    'GET /api/v1/inbox?status=pending',
  ])
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')
})

it('keeps in-flight mark-read authoritative across concurrent GET /inbox reloads on selectItem and deep-link route', async () => {
  // (a) selectItem leaving an ended item while a concurrent GET /inbox returns stale is_read: false.
  const rows = [
    { id: 'ended', item_type: 'system', title: 'Ended item', content: 'Body', status: 'dismissed', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'unread-next', item_type: 'system', title: 'Unread next', content: 'Body 2', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  let releaseState!: () => void
  let listCalls = 0
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    listCalls += 1
    // First load returns both rows (ended + unread-next); concurrent reload returns stale is_read: false for unread-next.
    return {
      data: {
        success: true,
        items: rows.map(r => ({ ...r })),
        total_count: rows.length,
        item_count: rows.length,
        pending_count: 1,
        unread_count: 1,
      },
    }
  })
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/state')) {
      await new Promise<void>((res) => { releaseState = res })
      rows[1].is_read = true
      return { data: { success: true, item: { ...rows[1] } } }
    }
    return { data: { success: true } }
  })

  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(title()).toBe('Ended item')

  // Select unread-next while POST /state stays in flight; fire a concurrent visibility/list reload with stale is_read: false.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  expect(title()).toBe('Unread next')
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')

  // Trigger a concurrent reload (e.g. from custom element refresh) BEFORE POST /state settles.
  view.get('kickside-inbox-notice').element.dispatchEvent(new CustomEvent('inbox-refresh'))
  await flushPromises()
  expect(listCalls).toBeGreaterThanOrEqual(2)
  // Stale GET /inbox with is_read: false must NOT revert unread-next back to unread!
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')

  releaseState()
  await flushPromises()
  view.unmount()

  // (b) Deep-link route opens an unread item while startup GET /inbox returns stale is_read: false.
  let releaseDeepLinkState!: () => void
  const deepItem = { id: 'deep-1', item_type: 'system', title: 'Deep unread', content: 'Body deep', status: 'pending', priority: 'normal', is_read: false, created_at: 40 }
  hostProps.value = { route: 'deep-1' }
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    if (url.includes('id=deep-1')) return { data: { success: true, items: [{ ...deepItem }], total_count: 1, item_count: 1, pending_count: 1, unread_count: 1 } }
    // List reload returns stale is_read: false while deep-link autoMarkRead is still in flight.
    return { data: { success: true, items: [{ ...deepItem }], total_count: 1, item_count: 1, pending_count: 1, unread_count: 1 } }
  })
  api.post.mockImplementation(async () => {
    await new Promise<void>((res) => { releaseDeepLinkState = res })
    return { data: { success: true, item: { ...deepItem, is_read: true } } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(title()).toBe('Deep unread')
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')
  releaseDeepLinkState()
  await flushPromises()
})

it('serializes bulk mark_unread after in-flight autoMarkRead, evicts resolutions on bulk delete, and preserves resolvingId across overlapping resolves', async () => {
  // (a) Bulk mark_unread during an in-flight autoMarkRead waits for autoMarkRead before posting bulk mark_unread.
  const rows = [
    { id: 'item-1', item_type: 'system', title: 'Item 1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'item-2', item_type: 'system', title: 'Item 2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  const postOrder: string[] = []
  let releaseAutoRead!: () => void
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: rows.map(r => ({ ...r })), total_count: rows.length, item_count: rows.length, pending_count: rows.length, unread_count: rows.filter(r => !r.is_read).length } }))
  api.post.mockImplementation(async (url: string, body?: { action?: string; ids?: string[] }) => {
    if (url.endsWith('/state')) {
      postOrder.push('state:read')
      await new Promise<void>((res) => { releaseAutoRead = res })
      rows[1].is_read = true
      return { data: { success: true, item: { ...rows[1] } } }
    }
    if (url === '/api/v1/inbox/bulk' && body?.action === 'mark_unread') {
      postOrder.push('bulk:mark_unread')
      for (const id of body.ids ?? []) {
        const row = rows.find(r => r.id === id)
        if (row) row.is_read = false
      }
      return { data: { success: true } }
    }
    return { data: { success: true } }
  })

  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Open item-2 -> autoMarkRead starts and stays in flight.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')

  // Bulk mark_unread item-2 while autoMarkRead is still in flight -> must wait for state:read before posting bulk:mark_unread!
  await view.get('[data-testid=inbox-select-item-2]').setValue(true)
  await view.get('[data-testid=inbox-bulk-mark-unread]').trigger('click')
  await flushPromises()
  expect(postOrder).toEqual(['state:read'])

  releaseAutoRead()
  await flushPromises()
  expect(postOrder).toEqual(['state:read', 'bulk:mark_unread'])
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark read')
  view.unmount()

  // (a2) Bulk delete evicts deleted items from resolutions so stale terminal receipts do not resurrect deleted items.
  let delRows = [
    { id: 'r1', item_type: 'system', title: 'Resolved 1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: delRows.map(r => ({ ...r })), total_count: delRows.length, item_count: delRows.length, pending_count: delRows.length, resolved_count: 0 } }))
  api.post.mockImplementation(async (url: string, body?: { action?: string; ids?: string[] }) => {
    if (url.endsWith('/r1/dismiss')) {
      return { data: { success: true, item: { ...delRows[0], status: 'dismissed', action: 'dismiss' } } }
    }
    if (url === '/api/v1/inbox/bulk' && body?.action === 'delete') {
      delRows = []
      return { data: { success: true } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Dismiss r1 (server projection lags and still returns r1 pending, so r1 stays in `resolutions`).
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.findAll('.kx-item')).toHaveLength(1)
  await view.get('[data-testid=inbox-select-r1]').setValue(true)
  await view.get('[data-testid=inbox-bulk-delete]').trigger('click')
  await flushPromises()
  // Bulk delete must evict r1 from `resolutions` so it disappears from Resolved.
  expect(view.findAll('.kx-item')).toHaveLength(0)
  view.unmount()

  // (a3) Marking unread and archiving a recently resolved item updates `resolutions` so lagging projections never revert it.
  const resRows = [
    { id: 'r2', item_type: 'system', title: 'Resolved 2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: resRows.map(r => ({ ...r })), total_count: resRows.length, item_count: resRows.length, pending_count: resRows.length, resolved_count: 0 } }))
  api.post.mockImplementation(async (url: string, body?: { read?: boolean; archived?: boolean }) => {
    if (url.endsWith('/r2/dismiss')) {
      return { data: { success: true, item: { ...resRows[0], status: 'dismissed', action: 'dismiss' } } }
    }
    if (url.endsWith('/r2/state')) {
      const updated = { ...resRows[0], status: 'dismissed', action: 'dismiss' } as Record<string, unknown>
      if (body?.read !== undefined) { updated.is_read = body.read; updated.read_at = body.read ? 100 : undefined }
      if (body?.archived !== undefined) { updated.is_archived = body.archived; updated.archived_at = body.archived ? 100 : undefined }
      return { data: { success: true, item: updated } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(title()).toBe('Resolved 2')
  // Mark unread -> must stay unread even after load() reconciles lagging projection!
  await view.get('[data-testid=inbox-toggle-read]').trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark read')
  // Archive -> must disappear from Resolved instead of being resurrected by stale resolution receipt!
  await view.get('[data-testid=inbox-toggle-archive]').trigger('click')
  await flushPromises()
  expect(view.findAll('.kx-item')).toHaveLength(0)
  view.unmount()

  // (b) Overlapping resolve(a) started while resolve(b) awaits autoMarkRead(a) keeps resolvingId === 'a'.
  let pending = [
    { id: 'b', item_type: 'system', title: 'Item b', content: 'Body b', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'a', item_type: 'system', title: 'Item a', content: 'Body a', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  let releaseMarkReadA!: () => void
  let releaseResolveA!: () => void
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: pending.map(r => ({ ...r })), total_count: pending.length, item_count: 2, pending_count: pending.length } }))
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/a/state')) {
      await new Promise<void>((res) => { releaseMarkReadA = res })
      return { data: { success: true, item: { ...pending[0], is_read: true } } }
    }
    if (url.endsWith('/a/dismiss')) {
      await new Promise<void>((res) => { releaseResolveA = res })
      const item = { ...pending.find(r => r.id === 'a')!, status: 'dismissed', action: 'dismiss' }
      pending = pending.filter(r => r.id !== 'a')
      return { data: { success: true, item } }
    }
    const item = { ...pending.find(r => r.id === 'b')!, status: 'dismissed', action: 'dismiss' }
    pending = pending.filter(r => r.id !== 'b')
    return { data: { success: true, item } }
  })

  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(title()).toBe('Item b')

  // Dismiss Item b -> auto-opens Item a and awaits autoMarkRead(a).
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(title()).toBe('Item a')

  // While resolve(b) is still awaiting autoMarkRead(a), user clicks Dismiss on Item a!
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-action]').text()).toBe('Resolving…')

  // Now resolve(b)'s awaited autoMarkRead(a) + load() finishes -> finally MUST NOT clear resolvingId === 'a'!
  releaseMarkReadA()
  await flushPromises()
  expect(view.get('[data-testid=inbox-action]').text()).toBe('Resolving…')

  releaseResolveA()
  await flushPromises()
})

it('lowers the resolved count when a just-resolved item is archived', async () => {
  // Archive r1 while r1 is still in `resolutions` (2 pending items r1, r2).
  let archivedR1 = false
  const rows1 = [
    { id: 'r1', item_type: 'system', title: 'Item r1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'r2', item_type: 'system', title: 'Item r2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: true, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    if (archivedR1) {
      // Server reflects archived r1 + remaining pending r2, resolved_count = 0.
      const list = url.includes('status=pending') ? [rows1[1]] : []
      return { data: { success: true, items: list, total_count: list.length, item_count: 2, archived_count: 1, resolved_count: 0, pending_count: 1 } }
    }
    // Lagging projection before archive: r1 still appears pending on server.
    const list = url.includes('status=pending') ? rows1.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, archived_count: 0, resolved_count: 0, pending_count: 2 } }
  })
  api.post.mockImplementation(async (url: string, body?: { archived?: boolean }) => {
    if (url.endsWith('/r1/dismiss')) {
      return { data: { success: true, item: { ...rows1[0], status: 'dismissed', action: 'dismiss' } } }
    }
    if (url.endsWith('/r1/state') && body?.archived === true) {
      archivedR1 = true
      return { data: { success: true, item: { ...rows1[0], status: 'dismissed', action: 'dismiss', is_archived: true, archived_at: 100 } } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Dismiss r1 -> r1 enters `resolutions` with resolvedCountFloor = 1.
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('1 resolved')
  // Archive r1 -> resolvedCountFloor must decrement to 0 (not pin resolved_count=1 / pending_count=0).
  await view.get('[data-testid=inbox-toggle-archive]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('0 resolved')
  await view.get('[data-testid=inbox-tab-pending]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('1 pending')
  view.unmount()
})

it('lowers the resolved count when one of two just-resolved items is deleted', async () => {
  // Partial delete of 1 of 2 items in `resolutions` decrements resolvedCountFloor from 2 to 1.
  let deletedP1 = false
  const rows2 = [
    { id: 'p1', item_type: 'system', title: 'Item p1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'p2', item_type: 'system', title: 'Item p2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: true, created_at: 29 },
    { id: 'p3', item_type: 'system', title: 'Item p3', content: 'Body 3', status: 'pending', priority: 'normal', is_read: true, created_at: 28 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    if (deletedP1) {
      // p1 deleted; p2 still lagging pending on server, p3 pending -> item_count: 2, resolved_count: 0.
      const list = url.includes('status=pending') ? [rows2[1], rows2[2]] : []
      return { data: { success: true, items: list, total_count: list.length, item_count: 2, archived_count: 0, resolved_count: 0, pending_count: 2 } }
    }
    const list = url.includes('status=pending') ? rows2.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 3, archived_count: 0, resolved_count: 0, pending_count: 3 } }
  })
  api.post.mockImplementation(async (url: string) => {
    const id = url.split('/').at(-2)!
    const row = rows2.find(r => r.id === id)!
    return { data: { success: true, item: { ...row, status: 'dismissed', action: 'dismiss' } } }
  })
  api.delete.mockImplementation(async (url: string) => {
    if (url.endsWith('/p1')) deletedP1 = true
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Dismiss p1 then p2 -> both in `resolutions`, resolvedCountFloor = 2.
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('2 resolved')
  // Delete p1 via detail Delete -> resolvedCountFloor must decrement from 2 to 1!
  await view.get('[data-testid=inbox-delete]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('1 resolved')
  await view.get('[data-testid=inbox-tab-pending]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('1 pending')
  view.unmount()
})

it('keeps an opened resolved item read across a lagging reload', async () => {
  // autoMarkRead updates `resolutions` so a later lagging reconcile() never reverts a resolved item back to unread.
  const rows3 = [
    { id: 'u1', item_type: 'system', title: 'Item u1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'u2', item_type: 'system', title: 'Item u2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: true, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    const list = url.includes('status=pending') ? rows3.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, archived_count: 0, resolved_count: 0, pending_count: 2 } }
  })
  api.post.mockImplementation(async (url: string, body?: { read?: boolean }) => {
    if (url.endsWith('/u1/dismiss')) {
      return { data: { success: true, item: { ...rows3[0], status: 'dismissed', action: 'dismiss', is_read: false, read_at: undefined } } }
    }
    if (url.endsWith('/u2/dismiss')) {
      return { data: { success: true, item: { ...rows3[1], status: 'dismissed', action: 'dismiss', is_read: true, read_at: 99 } } }
    }
    if (url.endsWith('/state')) {
      return { data: { success: true, item: { ...rows3[0], status: 'dismissed', action: 'dismiss', is_read: body?.read ?? true } } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Dismiss u1 (returned unread in receipt) and u2 (returned read) -> both stay in `resolutions`.
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  // Click u2 then u1 -> selecting u1 triggers autoMarkRead(u1) which settles and clears inFlightMarkRead.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  await view.findAll('.kx-item')[0].trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')
  // Trigger another lagging reload via tab toggle -> u1 MUST stay read (not reverted by stale `resolutions` entry)!
  await view.get('[data-testid=inbox-tab-all]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark unread')
  view.unmount()
})

it('counts pending and resolved exactly when an acknowledged item is archived or deleted', async () => {
  // Exact 4-item [a, b, c, d] trace: dismiss a, b, c; server acknowledges a only; then archive or delete a.
  // Pending count must stay 1 (d) and resolved count must become 2 (b, c), never 0 pending / 3 resolved.
  for (const op of ['archive', 'delete'] as const) {
    let stage: 'initial' | 'a_acked' | 'a_removed' = 'initial'
    const base = ['a', 'b', 'c', 'd'].map((id, idx) => ({
      id,
      item_type: 'system',
      title: `Item ${id}`,
      content: `Body ${id}`,
      status: 'pending',
      priority: 'normal',
      is_read: true,
      created_at: 40 - idx,
    }))
    const dismissedA = { ...base[0], status: 'dismissed', action: 'dismiss' }
    api.get.mockImplementation(async (url: string) => {
      if (url.endsWith('/item-types')) {
        return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
      }
      if (stage === 'initial') {
        const list = url.includes('status=pending') ? base.map(r => ({ ...r })) : []
        return { data: { success: true, items: list, total_count: list.length, item_count: 4, archived_count: 0, resolved_count: 0, pending_count: 4 } }
      }
      if (stage === 'a_acked') {
        const list = url.includes('status=resolved') ? [{ ...dismissedA }] : url.includes('status=pending') ? base.slice(1).map(r => ({ ...r })) : []
        return { data: { success: true, items: list, total_count: list.length, item_count: 4, archived_count: 0, resolved_count: 1, pending_count: 3 } }
      }
      // stage === 'a_removed': a is archived or deleted on server, while b and c are still lagging pending.
      const list = url.includes('status=pending') ? base.slice(1).map(r => ({ ...r })) : []
      return op === 'archive'
        ? { data: { success: true, items: list, total_count: list.length, item_count: 4, archived_count: 1, resolved_count: 0, pending_count: 3 } }
        : { data: { success: true, items: list, total_count: list.length, item_count: 3, archived_count: 0, resolved_count: 0, pending_count: 3 } }
    })
    api.post.mockImplementation(async (url: string, body?: { archived?: boolean }) => {
      if (url.endsWith('/a/state') && body?.archived === true) {
        stage = 'a_removed'
        return { data: { success: true, item: { ...dismissedA, is_archived: true, archived_at: 200 } } }
      }
      const id = url.split('/').at(-2)!
      const row = base.find(r => r.id === id)!
      return { data: { success: true, item: { ...row, status: 'dismissed', action: 'dismiss' } } }
    })
    api.delete.mockImplementation(async (url: string) => {
      if (url.endsWith('/a')) stage = 'a_removed'
      return { data: { success: true } }
    })
    view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
    await flushPromises()
    // Dismiss a, b, c while projection lags.
    await view.get('[data-testid=inbox-action]').trigger('click')
    await flushPromises()
    await view.get('[data-testid=inbox-action]').trigger('click')
    await flushPromises()
    await view.get('[data-testid=inbox-action]').trigger('click')
    await flushPromises()
    // Server catches up on a only; switch to Resolved -> a is acknowledged and removed from `resolutions`, b & c remain.
    stage = 'a_acked'
    await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
    await flushPromises()
    expect(view.get('.kx-sub').text()).toContain('3 resolved')
    expect(title()).toBe('Item a')
    // Archive or delete already-acknowledged a -> resolved must drop to 2 and pending must stay 1 (d).
    if (op === 'archive') {
      await view.get('[data-testid=inbox-toggle-archive]').trigger('click')
    } else {
      await view.get('[data-testid=inbox-delete]').trigger('click')
    }
    await flushPromises()
    expect(view.get('.kx-sub').text()).toContain('2 resolved')
    await view.get('[data-testid=inbox-tab-pending]').trigger('click')
    await flushPromises()
    expect(view.get('.kx-sub').text()).toContain('1 pending')
    view.unmount()
  }
})

it('restores the unread state and count when marking read fails', async () => {
  // Failing autoMarkRead rolls back unread state & unread_count cleanly.
  const rows5 = [
    { id: 'f1', item_type: 'system', title: 'Item f1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'f2', item_type: 'system', title: 'Item f2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: rows5.map(r => ({ ...r })), total_count: 2, item_count: 2, pending_count: 2, unread_count: 1 } }))
  api.post.mockRejectedValueOnce(new Error('network down'))
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark read')
  expect(view.get('.kx-sub').text()).toContain('1 unread')
  view.unmount()
})

it('resolves without waiting for a stalled mark-read and keeps the item unread when that fails', async () => {
  // resolve(x) does NOT block behind a stalled autoMarkRead(x), normalizes omitted `is_read`
  // from resolve_item.lua, and evicts `resolutions` cleanly when GET /inbox returns `is_read: false`.
  let rejectMarkReadX!: (err: Error) => void
  let resolvedX = false
  const rows6 = [
    { id: 'x0', item_type: 'system', title: 'Item x0', content: 'Body 0', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'x', item_type: 'system', title: 'Item x', content: 'Body x', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    if (resolvedX) {
      // Server caught up with dismiss; mark-read failed so server returns is_read: false.
      const list = url.includes('status=resolved')
        ? [{ ...rows6[1], status: 'dismissed', action: 'dismiss', is_read: false, read_at: undefined }]
        : url.includes('status=pending') ? [rows6[0]] : []
      return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 1, resolved_count: 1, unread_count: 1 } }
    }
    const list = url.includes('status=pending') ? rows6.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 2, resolved_count: 0, unread_count: 1 } }
  })
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/x/state')) {
      return await new Promise<never>((_res, rej) => { rejectMarkReadX = rej })
    }
    if (url.endsWith('/x/dismiss')) {
      resolvedX = true
      // Match resolve_item.lua: omits `is_read` and `read_at` when unread.
      return { data: { success: true, item: { id: 'x', item_type: 'system', title: 'Item x', content: 'Body x', status: 'dismissed', action: 'dismiss', priority: 'normal', created_at: 29 } } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Click x -> autoMarkRead(x) starts and stays stalled.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  // Dismiss x immediately while autoMarkRead(x) is stalled -> POST /x/dismiss fires right away without waiting!
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(resolvedX).toBe(true)
  // Reject stalled autoMarkRead(x) -> resolve finishes building receipt with settled `is_read: false`!
  rejectMarkReadX(new Error('stalled read failed'))
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark read')
  expect(view.get('.kx-sub').text()).toContain('1 unread')
  view.unmount()
})

it('keeps the unread count exact when marking a linked item outside the list fails', async () => {
  // linkedItem open + concurrent load() excluding item from projected + autoMarkRead failing -> unread_count stays exact (no +1 inflation).
  let rejectLinkMarkRead!: (err: Error) => void
  const linkedRow = { id: 'lnk', item_type: 'system', title: 'Linked item', content: 'Body lnk', status: 'pending', priority: 'normal', is_read: false, created_at: 10 }
  const visibleRow = { id: 'vis', item_type: 'system', title: 'Visible item', content: 'Body vis', status: 'pending', priority: 'normal', is_read: false, created_at: 20 }
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    if (url.includes('id=lnk')) {
      return { data: { success: true, items: [{ ...linkedRow }], total_count: 1, item_count: 2, pending_count: 2, resolved_count: 0, unread_count: 2 } }
    }
    // List load excludes `lnk` (e.g. paginated/filtered out) and reports authoritative unread_count = 2.
    return { data: { success: true, items: [{ ...visibleRow }], total_count: 1, item_count: 2, pending_count: 2, resolved_count: 0, unread_count: 2 } }
  })
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/lnk/state')) {
      return await new Promise<never>((_res, rej) => { rejectLinkMarkRead = rej })
    }
    return { data: { success: true } }
  })
  hostProps.value = { route: 'lnk' }
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Trigger another list load while autoMarkRead(lnk) is in flight; `lnk` is not in `projected` so reconcile sets unread_count = 2 and appliedToStats = false.
  await view.get('[data-testid=inbox-tab-all]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('2 unread')
  // Reject autoMarkRead(lnk) -> unread_count MUST stay 2 (NOT inflate to 3!).
  rejectLinkMarkRead(new Error('network error'))
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('2 unread')
  view.unmount()
  hostProps.value = {}
})

it('restores one unread item when two mark-read requests fail against a server count of one', async () => {
  // Two in-flight autoMarkRead failures when server unread_count === 1 restore unread_count to 1 (not 2).
  let rejectM1!: (err: Error) => void
  let rejectM2!: (err: Error) => void
  const budgetRows = [
    { id: 'm0', item_type: 'system', title: 'Item m0', content: 'Body 0', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'm1', item_type: 'system', title: 'Item m1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
    { id: 'm2', item_type: 'system', title: 'Item m2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: false, created_at: 28 },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: budgetRows.map(r => ({ ...r })), total_count: 3, item_count: 3, pending_count: 3, unread_count: 1 } }))
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/m1/state')) return await new Promise<never>((_res, rej) => { rejectM1 = rej })
    if (url.endsWith('/m2/state')) return await new Promise<never>((_res, rej) => { rejectM2 = rej })
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Click m1 then m2 -> both autoMarkRead requests stay in flight.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  await view.findAll('.kx-item')[2].trigger('click')
  await flushPromises()
  // Trigger a list reload returning server unread_count = 1 while both m1 and m2 are in flight.
  await view.get('[data-testid=inbox-tab-all]').trigger('click')
  await flushPromises()
  expect(view.get('.kx-sub').text()).not.toContain('unread')
  // Reject both -> budget was 1, so unread_count restores to 1 (NOT 2!).
  rejectM1(new Error('m1 failed'))
  rejectM2(new Error('m2 failed'))
  await flushPromises()
  expect(view.get('.kx-sub').text()).toContain('1 unread')
  view.unmount()
})

it('keeps failed items selected and says so after a partial bulk failure', async () => {
  // Partial bulk failure only mutates `succeeded`, keeps failed IDs selected, and renders error banner.
  let bulkPartialRows = [
    { id: 'ba', item_type: 'system', title: 'Bulk A', content: 'Body A', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'bb', item_type: 'system', title: 'Bulk B', content: 'Body B', status: 'pending', priority: 'normal', is_read: true, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: bulkPartialRows.map(r => ({ ...r })), total_count: bulkPartialRows.length, item_count: bulkPartialRows.length, pending_count: bulkPartialRows.length } }))
  api.post.mockImplementation(async (url: string) => {
    if (url === '/api/v1/inbox/bulk') {
      bulkPartialRows = bulkPartialRows.filter(r => r.id !== 'ba')
      return { data: { success: true, succeeded: ['ba'], failed: [{ id: 'bb', error: 'conflict' }] } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await view.get('[data-testid=inbox-select-ba]').setValue(true)
  await view.get('[data-testid=inbox-select-bb]').setValue(true)
  await view.get('[data-testid=inbox-bulk-delete]').trigger('click')
  await flushPromises()
  expect(view.findAll('.kx-item')).toHaveLength(1)
  expect((view.get('[data-testid=inbox-select-bb]').element as HTMLInputElement).checked).toBe(true)
  expect(view.text()).toContain('1 of 2 items could not be updated.')
  view.unmount()
})

it('marks unread after the pending mark-read of a resolved item has finished', async () => {
  // resolve() awaits in-flight autoMarkRead before building receipt so subsequent Mark unread runs cleanly after read: true.
  let releasePendingRead!: () => void
  const stateBodies: Array<{ read?: boolean }> = []
  let resolvedS = false
  const serRows = [
    { id: 's0', item_type: 'system', title: 'Item s0', content: 'Body 0', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'sx', item_type: 'system', title: 'Item sx', content: 'Body sx', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    if (resolvedS) {
      const list = url.includes('status=resolved')
        ? [{ ...serRows[1], status: 'dismissed', action: 'dismiss', is_read: true, read_at: 200 }]
        : url.includes('status=pending') ? [serRows[0]] : []
      return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 1, resolved_count: 1 } }
    }
    const list = url.includes('status=pending') ? serRows.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 2, resolved_count: 0, unread_count: 1 } }
  })
  api.post.mockImplementation(async (url: string, body?: { read?: boolean }) => {
    if (url.endsWith('/sx/state')) {
      stateBodies.push({ read: body?.read })
      if (body?.read === true) {
        await new Promise<void>((res) => { releasePendingRead = res })
      }
      return { data: { success: true, item: { ...serRows[1], status: 'dismissed', action: 'dismiss', is_read: body?.read ?? true } } }
    }
    if (url.endsWith('/sx/dismiss')) {
      resolvedS = true
      return { data: { success: true, item: { ...serRows[1], status: 'dismissed', action: 'dismiss', is_read: true, read_at: 200 } } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Click sx -> autoMarkRead(sx) starts and stays on the wire.
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  // Resolve sx -> POST /sx/dismiss fires immediately, then awaits pending read:true before completing.
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(resolvedS).toBe(true)
  expect(stateBodies).toEqual([{ read: true }])
  releasePendingRead()
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  await view.get('[data-testid=inbox-toggle-read]').trigger('click')
  await flushPromises()
  expect(stateBodies).toEqual([{ read: true }, { read: false }])
  view.unmount()
})

it('moves bulk-dismissed items to resolved while the list lags', async () => {
  // runBulk('dismiss') moves succeeded pending items into `resolutions` and bumps `resolvedCountFloor`.
  const bulkDismissRows = [
    { id: 'bd1', item_type: 'system', title: 'Bulk D1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'bd2', item_type: 'system', title: 'Bulk D2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: true, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    // Lagging server projection still returns both pending with resolved_count: 0.
    const list = url.includes('status=pending') ? bulkDismissRows.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 2, resolved_count: 0 } }
  })
  api.post.mockImplementation(async (url: string) => {
    if (url === '/api/v1/inbox/bulk') {
      return { data: { success: true, action: 'dismiss', succeeded: ['bd1', 'bd2'], failed: [] } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await view.get('[data-testid=inbox-select-bd1]').setValue(true)
  await view.get('[data-testid=inbox-select-bd2]').setValue(true)
  await view.get('[data-testid=inbox-bulk-dismiss]').trigger('click')
  await flushPromises()
  expect(view.findAll('.kx-item')).toHaveLength(0)
  expect(view.get('.kx-sub').text()).toContain('0 pending')
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.findAll('.kx-item')).toHaveLength(2)
  expect(view.get('.kx-sub').text()).toContain('2 resolved')
  view.unmount()
})

it('keeps a bulk-dismissed item unread when its mark-read fails', async () => {
  // runBulk('dismiss') while autoMarkRead fails in-flight snapshots post-rollback state (preserves is_read: false).
  let rejectBulkRead!: (err: Error) => void
  const bulkFailReadRows = [
    { id: 'bf0', item_type: 'system', title: 'Item bf0', content: 'Body 0', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'bf1', item_type: 'system', title: 'Item bf1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    const list = url.includes('status=pending') ? bulkFailReadRows.map(r => ({ ...r })) : []
    return { data: { success: true, items: list, total_count: list.length, item_count: 2, pending_count: 2, resolved_count: 0, unread_count: 1 } }
  })
  api.post.mockImplementation(async (url: string) => {
    if (url.endsWith('/bf1/state')) {
      return await new Promise<never>((_res, rej) => { rejectBulkRead = rej })
    }
    if (url === '/api/v1/inbox/bulk') {
      return { data: { success: true, action: 'dismiss', succeeded: ['bf1'], failed: [] } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Click bf1 -> autoMarkRead(bf1) starts in-flight (optimistically marks bf1 read).
  await view.findAll('.kx-item')[1].trigger('click')
  await flushPromises()
  // Select bf1 and trigger bulk dismiss while autoMarkRead(bf1) is still in flight.
  await view.get('[data-testid=inbox-select-bf1]').setValue(true)
  await view.get('[data-testid=inbox-bulk-dismiss]').trigger('click')
  await flushPromises()
  // Reject autoMarkRead(bf1) -> rolls back is_read: false BEFORE runBulk snapshots prevKnown!
  rejectBulkRead(new Error('read failed'))
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  expect(view.get('[data-testid=inbox-toggle-read]').attributes('aria-label')).toBe('Mark read')
  view.unmount()
})

it('sends one delete request for repeated clicks', async () => {
  // Concurrent del(id) calls fire only 1 DELETE request (guarded by stateBusy).
  let releaseDel!: () => void
  let delCalls = 0
  const delRow = { id: 'd1', item_type: 'system', title: 'Done 1', content: 'Body 1', status: 'dismissed', action: 'dismiss', priority: 'normal', is_read: true, created_at: 30 }
  api.get.mockImplementation(async (url: string) => {
    if (url.endsWith('/item-types')) {
      return { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    }
    const list = url.includes('status=resolved') && delCalls === 0 ? [{ ...delRow }] : []
    return { data: { success: true, items: list, total_count: list.length, item_count: list.length, pending_count: 0, resolved_count: list.length } }
  })
  api.delete.mockImplementation(async () => {
    delCalls += 1
    await new Promise<void>((res) => { releaseDel = res })
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await view.get('[data-testid=inbox-tab-resolved]').trigger('click')
  await flushPromises()
  const delBtn = view.get('[data-testid=inbox-delete]')
  await delBtn.trigger('click')
  await delBtn.trigger('click')
  await flushPromises()
  expect(delCalls).toBe(1)
  expect(delBtn.attributes('disabled')).toBeDefined()
  releaseDel()
  await flushPromises()
  view.unmount()
})

it('ignores a resolve while another change is running', async () => {
  // resolve() is ignored while stateBusy/bulkBusy/resolvingId is active (including via WC inbox-resolve event),
  // and resolvingId clears immediately after POST /dismiss before awaiting autoMarkRead(nextItem).
  let releaseBusyBulk!: () => void
  let resolvePosts = 0
  const busyRows = [
    { id: 'g1', item_type: 'system', title: 'Guard 1', content: 'Body 1', status: 'pending', priority: 'normal', is_read: true, created_at: 30 },
    { id: 'g2', item_type: 'system', title: 'Guard 2', content: 'Body 2', status: 'pending', priority: 'normal', is_read: false, created_at: 29 },
  ]
  let releaseNextRead!: () => void
  api.get.mockImplementation(async (url: string) => (url.endsWith('/item-types')
    ? { data: { item_types: [{ value: 'system', name: 'System', actions: ['dismiss'] }] } }
    : { data: { success: true, items: busyRows.map(r => ({ ...r })), total_count: 2, item_count: 2, pending_count: 2 } }))
  api.post.mockImplementation(async (url: string) => {
    if (url === '/api/v1/inbox/bulk') {
      await new Promise<void>((res) => { releaseBusyBulk = res })
      return { data: { success: true, succeeded: ['g1'], failed: [] } }
    }
    if (url.endsWith('/g2/state')) {
      await new Promise<void>((res) => { releaseNextRead = res })
      return { data: { success: true, item: { ...busyRows[1], is_read: true } } }
    }
    if (url.endsWith('/dismiss')) {
      resolvePosts += 1
      const id = url.split('/').at(-2)!
      const row = busyRows.find(r => r.id === id)!
      return { data: { success: true, item: { ...row, status: 'dismissed', action: 'dismiss' } } }
    }
    return { data: { success: true } }
  })
  view = mount(Inbox, { attachTo: document.body, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  // Start bulk mark_read -> bulkBusy is true -> WC inbox-resolve event must be ignored!
  await view.get('[data-testid=inbox-select-g1]').setValue(true)
  await view.get('[data-testid=inbox-bulk-mark-read]').trigger('click')
  await flushPromises()
  view.get('kickside-inbox-notice').element.dispatchEvent(new CustomEvent('inbox-resolve', { detail: { id: 'g1', action: 'dismiss' } }))
  await flushPromises()
  expect(resolvePosts).toBe(0)
  releaseBusyBulk()
  await flushPromises()

  // Now dismiss g1 -> auto-opens g2 and starts awaiting autoMarkRead(g2).
  // resolvingId MUST already be cleared so bulk actions and g2's action button are enabled immediately!
  await view.get('[data-testid=inbox-action]').trigger('click')
  await flushPromises()
  expect(resolvePosts).toBe(1)
  expect(title()).toBe('Guard 2')
  expect(view.get('[data-testid=inbox-action]').attributes('disabled')).toBeUndefined()
  releaseNextRead()
  await flushPromises()
})

it('gives an item type with no component the notice body, and the plain body if that fails', async () => {
  await open()
  const body = view!.get('kickside-inbox-notice')
  expect([body.attributes('content'), body.attributes('item-title')]).toEqual(['Body c', 'Item c'])
  expect(body.attributes('title')).toBeUndefined()
  view!.unmount()
  load.mockRejectedValue(new Error('gone'))
  await open()
  expect(view!.get('wc-render-markdown').attributes('source')).toBe('Body c')
})
