// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import InboxItem from './InboxItem.vue'
import { isItem, type Item } from './item'
import ItemFiles from './ItemFiles.vue'

const api = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api, loadByTagName: vi.fn(async () => {}) }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
const views: ReturnType<typeof mount>[] = []
afterEach(() => { for (const view of views.splice(0)) view.unmount() })
beforeEach(() => api.get.mockReset())
function mountItem(value: Item) {
  const view = mount(InboxItem, { props: { item: value }, global: { plugins: [PrimeVuePlugin], stubs: { 'wc-resource-view': true } } })
  views.push(view)
  return view
}

const item = { id: 'review:document', item_type: 'notice', title: 'Review document', status: 'pending', priority: 'normal', files: [
  { locked: false, filename: 'report.pdf', content_type: 'application/pdf', size: 2048, view_url: '/documents?file=example' },
  { locked: true },
] }

describe('Inbox files', () => {
  it('accepts existing items and validates optional file metadata', () => {
    expect(isItem({ ...item, files: undefined })).toBe(true)
    expect(isItem(item)).toBe(true)
    expect(isItem({ ...item, files: [{ locked: false, size: 'unknown' }] })).toBe(false)
    expect(isItem({ ...item, files: [{ filename: 'report.pdf' }] })).toBe(false)
    expect(isItem({ ...item, files: undefined, file_count: 2 })).toBe(true)
    expect(isItem({ ...item, file_count: -1 })).toBe(false)
    expect(isItem({ ...item, file_count: 0.5 })).toBe(false)
  })
  it('loads metadata only for the selected item through the existing item query', async () => {
    api.get.mockResolvedValueOnce({data: {success: true, items: [item]}})
    const view = mountItem({...item, files: undefined, file_count: 2})
    await flushPromises()
    expect(api.get).toHaveBeenCalledExactlyOnceWith('/api/v1/inbox?id=review%3Adocument&status=all&limit=1')
    expect(view.text()).toContain('report.pdf')
    expect(view.find('[data-testid="inbox-file-locked"]').exists()).toBe(true)
  })
  it('gives a cut file name its full text as a tooltip', async () => {
    // happy-dom lays nothing out: every element reports more text than it has room for.
    const widths = [vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400), vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)]
    try {
      const view = mountItem(item as Item)
      await flushPromises()
      expect(view.get('.kx-file-name').attributes('title')).toBe('report.pdf')
    } finally { for (const width of widths) width.mockRestore() }
  })
  it('keeps the item readable when metadata fails and retries only its files', async () => {
    api.get.mockRejectedValueOnce(new Error('Storage unavailable'))
    const view = mountItem({...item, files: undefined, file_count: 2})
    await flushPromises()
    expect(view.text()).toContain('Review document')
    expect(view.find('[role="alert"]').text()).toContain('Storage unavailable')
    api.get.mockResolvedValueOnce({data: {success: true, items: [item]}})
    await view.findAll('button').find(button => button.text() === 'Retry files')!.trigger('click')
    await flushPromises()
    expect(api.get).toHaveBeenCalledTimes(2)
    expect(view.text()).toContain('report.pdf')
  })
  it('ignores a late metadata result after selecting another item', async () => {
    let finish!: (response: unknown) => void
    api.get.mockReturnValueOnce(new Promise(resolve => { finish = resolve }))
    const view = mount(ItemFiles, {props: {itemId: item.id, count: 2}, global: {plugins: [PrimeVuePlugin]}})
    views.push(view)
    const next = {...item, id: 'next', files: [{locked: false, filename: 'next.txt'}]}
    api.get.mockResolvedValueOnce({data: {success: true, items: [next]}})
    await view.setProps({itemId: next.id})
    await flushPromises()
    finish({data: {success: true, items: [item]}})
    await flushPromises()
    expect(view.text()).toContain('next.txt')
    expect(view.text()).not.toContain('report.pdf')
  })
  it('refreshes a selected content version even when the attachment count is unchanged', async () => {
    api.get.mockResolvedValueOnce({data: {success: true, items: [item]}})
    const view = mountItem({...item, files: undefined, file_count: 2, file_version: 'first'})
    await flushPromises()
    api.get.mockResolvedValueOnce({data: {success: true, items: [{...item, files: [{locked: false, filename: 'replacement.pdf'}]}]}})
    await view.setProps({item: {...item, files: undefined, file_count: 2, file_version: 'second'}})
    await flushPromises()
    expect(api.get).toHaveBeenCalledTimes(2)
    expect(view.text()).toContain('replacement.pdf')
    expect(view.text()).not.toContain('report.pdf')
  })
  it('shows metadata and the provider deep link with an inline shared preview', async () => {
    const view = mountItem(item)
    expect(view.text()).toContain('report.pdf')
    expect(view.text()).toContain('2.0 KB')
    expect(view.find('[data-testid="inbox-file-open"]').attributes('href')).toBe('/documents?file=example')
    await view.find('[data-testid="inbox-file-preview"]').trigger('click')
    await flushPromises()
    const preview = view.find('[source-url]')
    expect(preview.attributes('content-type')).toBe('application/pdf')
    expect(preview.attributes('filename')).toBe('report.pdf')
    expect(preview.attributes('source-url')).toBe('/api/v1/inbox/review%3Adocument/files/1')
  })
  it('toggles the preview label and expanded state', async () => {
    const view = mountItem(item)
    const button = view.find('[data-testid="inbox-file-preview"]')
    expect(button.text()).toBe('Preview')
    expect(button.attributes('aria-expanded')).toBe('false')
    await button.trigger('click')
    await flushPromises()
    expect(button.text()).toBe('Close preview')
    expect(button.attributes('aria-expanded')).toBe('true')
    await button.trigger('click')
    expect(button.text()).toBe('Preview')
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(view.find('[source-url]').exists()).toBe(false)
  })
  it('renders inaccessible files without names, links or preview controls', () => {
    const view = mountItem(item)
    const locked = view.find('[data-testid="inbox-file-locked"]')
    expect(locked.text()).toBe('Locked file')
    expect(locked.find('a, button').exists()).toBe(false)
  })
  it('renders provider links inside an opaque frame origin', () => {
    const origin = vi.spyOn(window.location, 'origin', 'get').mockReturnValue('null')
    try {
      const view = mountItem(item)
      expect(view.find('[data-testid="inbox-file-open"]').attributes('href')).toBe('/documents?file=example')
    } finally { origin.mockRestore() }
  })
  it('does not render executable provider links', () => {
    const view = mountItem({ ...item, files: [{ ...item.files[0], view_url: 'javascript:alert(1)' }] })
    expect(view.find('[data-testid="inbox-file-open"]').exists()).toBe(false)
  })
})
