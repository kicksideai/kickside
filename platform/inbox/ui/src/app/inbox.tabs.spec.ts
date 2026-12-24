// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Inbox from './inbox.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(async () => ({ data: { success: true, items: [], item_count: 0, total_count: 0, component_id: '' } })) },
  loadByTagName: vi.fn(async () => {}),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
}))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: () => () => {} }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
afterEach(() => { view?.unmount(); view = undefined })

it('names its tab list for assistive tech and places it inline in the header bar', async () => {
  view = mount(Inbox, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  const bar = view.get('.kx-head-bar')
  expect(bar.find('.kx-head-row').exists()).toBe(true)
  expect(bar.find('.kx-head-tabs [role="tablist"]').attributes('aria-label')).toBe('Inbox folders')
})
