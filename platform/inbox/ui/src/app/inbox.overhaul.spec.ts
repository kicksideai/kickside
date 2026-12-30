// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Inbox from './inbox.vue'
import InboxItem from './InboxItem.vue'
import { humanizeKey, formatContext } from './decision'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  del: vi.fn(),
  loadByTagName: vi.fn(async (_tag?: string): Promise<unknown> => undefined),
  route: null as unknown,
  emit: vi.fn(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (...args: unknown[]) => mocks.get(...args),
    post: (...args: unknown[]) => mocks.post(...args),
    delete: (...args: unknown[]) => mocks.del(...args),
  },
  loadByTagName: (tag: string) => mocks.loadByTagName(tag),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
  useProps: () => mocks.route,
  useEvents: () => mocks.emit,
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({
  subscribeComponentMeta: () => () => {},
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
beforeEach(() => {
  mocks.get.mockReset()
  mocks.post.mockReset()
  mocks.del.mockReset()
  mocks.emit.mockReset()
  mocks.loadByTagName.mockReset()
  mocks.loadByTagName.mockResolvedValue(undefined)
  mocks.route = ref({ route: '' })
})
afterEach(() => {
  view?.unmount()
  view = undefined
})

describe('Embedded Inbox Web Component host contract', () => {
  it('mounts the web component when tag arrives after initial mount (fixes deep-link blank pane)', async () => {
    view = mount(InboxItem, {
      global: { plugins: [PrimeVuePlugin] },
      props: {
        item: {
          id: 'item-1',
          item_type: 'custom_review',
          title: 'Custom Review',
          content: 'Body text',
          priority: 'high',
          status: 'pending',
          is_read: false,
          is_archived: false,
          metadata: { score: 98 },
        },
        tag: undefined,
      },
    })
    await flushPromises()
    expect(view.find('.kx-wc-host').exists()).toBe(false)

    // Item types arrive asynchronously after the item is already rendered.
    await view.setProps({ tag: 'custom-inbox-card' })
    await flushPromises()

    const mounted = view.find('.kx-wc-host custom-inbox-card').element as HTMLElement & Record<string, unknown>
    expect(mounted).toBeTruthy()
    expect(mounted.getAttribute('item-id')).toBe('item-1')
    expect(mounted.getAttribute('item-type')).toBe('custom_review')
    expect(mounted.getAttribute('priority')).toBe('high')
    expect(mounted.getAttribute('data-read')).toBe('false')
    expect(mounted.getAttribute('data-archived')).toBe('false')
    expect(mounted.item).toMatchObject({ id: 'item-1', title: 'Custom Review' })
    expect(mounted.meta).toEqual({ score: 98 })
    expect(mounted.read).toBe(false)

    // Reactive updates propagate to both attributes and JS properties.
    await view.setProps({
      item: {
        id: 'item-1',
        item_type: 'custom_review',
        title: 'Custom Review',
        content: 'Updated body',
        priority: 'urgent',
        status: 'approved',
        action: 'approve',
        is_read: true,
        read_at: 1700000100,
        is_archived: true,
        archived_at: 1700000200,
        metadata: { score: 100 },
      },
      resolving: true,
    })
    await flushPromises()

    expect(mounted.getAttribute('content')).toBe('Updated body')
    expect(mounted.getAttribute('data-status')).toBe('approved')
    expect(mounted.getAttribute('data-action')).toBe('approve')
    expect(mounted.getAttribute('data-read')).toBe('true')
    expect(mounted.getAttribute('data-archived')).toBe('true')
    expect(mounted.getAttribute('data-resolving')).toBe('true')
    expect(mounted.read).toBe(true)
    expect(mounted.archived).toBe(true)
    expect(mounted.resolving).toBe(true)
    expect(mounted.meta).toEqual({ score: 100 })

    // Mutation CustomEvents are suppressed while resolving or stateBusy is true.
    mounted.dispatchEvent(new CustomEvent('inbox-resolve', { detail: { action: 'approve', form: { ok: true } } }))
    mounted.dispatchEvent(new CustomEvent('inbox-mark-read', { detail: { read: false } }))
    mounted.dispatchEvent(new CustomEvent('inbox-archive', { detail: { archived: true } }))
    mounted.dispatchEvent(new CustomEvent('inbox-delete', { detail: {} }))
    expect(view.emitted('resolve')).toBeUndefined()
    expect(view.emitted('mark-read')).toBeUndefined()
    expect(view.emitted('archive')).toBeUndefined()
    expect(view.emitted('delete')).toBeUndefined()

    // Standard CustomEvents bubble cleanly to host emits once idle.
    await view.setProps({ resolving: false })
    mounted.dispatchEvent(new CustomEvent('inbox-resolve', { detail: { action: 'approve', form: { ok: true } } }))
    mounted.dispatchEvent(new CustomEvent('inbox-mark-read', { detail: { read: false } }))
    mounted.dispatchEvent(new CustomEvent('inbox-archive', { detail: { archived: true } }))
    mounted.dispatchEvent(new CustomEvent('inbox-delete', { detail: {} }))
    mounted.dispatchEvent(new CustomEvent('inbox-refresh'))

    expect(view.emitted('resolve')?.[0]).toEqual([{ id: 'item-1', action: 'approve', form: { ok: true } }])
    expect(view.emitted('mark-read')?.[0]).toEqual([{ id: 'item-1', read: false }])
    expect(view.emitted('archive')?.[0]).toEqual([{ id: 'item-1', archived: true }])
    expect(view.emitted('delete')?.[0]).toEqual(['item-1'])
    expect(view.emitted('refresh')).toHaveLength(1)
  })

  it('shows a loading state while loadByTagName is pending and falls back to native body on failure', async () => {
    let rejectLoad!: (reason?: unknown) => void
    mocks.loadByTagName.mockImplementation((tag?: string) => {
      if (tag === 'broken-wc') {
        return new Promise<void>((_res, rej) => { rejectLoad = rej })
      }
      return Promise.resolve()
    })
    view = mount(InboxItem, {
      global: { plugins: [PrimeVuePlugin] },
      props: {
        item: {
          id: 'item-2',
          item_type: 'broken',
          title: 'Fallback test',
          content: 'Readable fallback markdown',
          priority: 'normal',
          status: 'pending',
          metadata: { fields: [{ label: 'Owner', value: 'Maya' }] },
        },
        tag: 'broken-wc',
      },
    })
    await flushPromises()
    expect(view.find('[data-testid="inbox-wc-loading"]').exists()).toBe(true)

    rejectLoad(new Error('bundle missing'))
    await flushPromises()

    expect(view.find('[data-testid="inbox-wc-loading"]').exists()).toBe(false)
    expect(view.find('.kx-native-body').exists()).toBe(true)
    expect(view.find('wc-render-markdown').attributes('source')).toBe('Readable fallback markdown')
    expect(view.text()).toContain('Maya')
  })
})

describe('Inbox organization, unread/archive, filters, and bulk actions', () => {
  it('supports Unread filter, Archived folder, auto-mark-read on click, and bulk actions', async () => {
    const sample = [
      { id: 'a', item_type: 'notice', title: 'Alpha alert', content: 'Body A', priority: 'urgent', status: 'pending', is_read: false, is_archived: false, created_at: 200 },
      { id: 'b', item_type: 'notice', title: 'Beta note', content: 'Body B', priority: 'normal', status: 'pending', is_read: true, read_at: 190, is_archived: false, created_at: 100 },
    ]
    mocks.get.mockImplementation(async (url: string) => {
      if (url.includes('item-types')) {
        return { data: { item_types: [{ value: 'notice', name: 'Notice', actions: ['dismiss'] }] } }
      }
      return {
        data: {
          success: true,
          items: sample,
          item_count: 2,
          pending_count: 2,
          resolved_count: 0,
          archived_count: 0,
          unread_count: 1,
          total_count: 2,
          component_id: '',
        },
      }
    })
    mocks.post.mockResolvedValue({ data: { success: true, succeeded: ['a', 'b'], failed: [] } })

    view = mount(Inbox, { global: { plugins: [PrimeVuePlugin] } })
    await flushPromises()

    expect(view.get('.kx-sub').text()).toBe('2 pending · 1 unread')
    expect(view.find('[data-testid="inbox-tab-archived"]').exists()).toBe(true)

    // Each list row keeps its selection checkbox as a sibling of a semantic <button>,
    // so accessible button names start cleanly with item.title without nested interactive controls.
    const rowButtons = view.findAll('aside .kx-item > button.kx-item-btn')
    expect(rowButtons).toHaveLength(2)
    expect(rowButtons[0].find('input[type="checkbox"]').exists()).toBe(false)
    expect(rowButtons[0].text().trim().startsWith('Alpha alert')).toBe(true)
    expect(rowButtons[0].text().trim().startsWith('Select ')).toBe(false)
    expect(rowButtons[1].text().trim().startsWith('Beta note')).toBe(true)
    expect(view.findAll('aside .kx-item[role="button"]')).toHaveLength(0)

    // Clicking a row's selection checkbox does not select/open the item.
    await view.get('[data-testid="inbox-select-b"]').trigger('click')
    await flushPromises()
    expect(mocks.post).not.toHaveBeenCalled()
    await view.get('[data-testid="inbox-select-b"]').trigger('click')
    await flushPromises()

    // Clicking unread item triggers auto-mark-read state POST.
    await rowButtons[0].trigger('click')
    await flushPromises()
    expect(mocks.post).toHaveBeenCalledWith('/api/v1/inbox/a/state', { read: true })

    // Toggling Unread filter passes unread=true to list endpoint.
    await view.get('[data-testid="inbox-filter-unread"]').trigger('click')
    await flushPromises()
    expect(mocks.get).toHaveBeenCalledWith('/api/v1/inbox?status=pending&unread=true')

    // Multi-select checkboxes reveal Bulk Action Bar and dispatch POST /api/v1/inbox/bulk.
    await view.get('[data-testid="inbox-select-a"]').trigger('change')
    await view.get('[data-testid="inbox-select-b"]').trigger('change')
    await flushPromises()
    const bulkBar = view.get('[data-testid="inbox-bulk-bar"]')
    expect(bulkBar.text()).toContain('2 selected')

    await view.get('[data-testid="inbox-bulk-archive"]').trigger('click')
    await flushPromises()
    expect(mocks.post).toHaveBeenCalledWith('/api/v1/inbox/bulk', { action: 'archive', ids: ['a', 'b'] })
  })
})

describe('Formatting polish', () => {
  it('humanizes camelCase and acronyms cleanly', () => {
    expect(humanizeKey('customerEmail')).toBe('Customer Email')
    expect(humanizeKey('api_url')).toBe('API URL')
    expect(humanizeKey('order_id')).toBe('Order ID')
  })

  it('formats nested plain objects cleanly without raw JSON braces', () => {
    const view = formatContext({ customer: { fullName: 'Maya Chen', tier: 'gold' } })
    expect(view.kind).toBe('rows')
    if (view.kind !== 'rows') throw new Error('expected rows')
    expect(view.rows[0].value).toContain('Full Name: Maya Chen')
    expect(view.rows[0].value).toContain('Tier: gold')
    expect(view.rows[0].value).not.toContain('{')
  })
})
