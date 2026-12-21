// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, host, loadByTagName, on } from '@wippy-fe/proxy'
import Knowledge from './knowledge.vue'

vi.hoisted(() => {
  Object.defineProperty(window, '__WIPPY_APP_API__', {
    configurable: true,
    value: {
      api: { get: vi.fn(), delete: vi.fn() },
      on: vi.fn(),
      host: { confirm: vi.fn(), handleError: vi.fn() },
      loadByTagName: vi.fn(),
    },
  })
})
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
  useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let wrapper: VueWrapper | undefined
beforeEach(() => { vi.mocked(loadByTagName).mockResolvedValue(undefined as never) })
afterEach(() => { wrapper?.unmount(); wrapper = undefined; vi.resetAllMocks() })

it('labels the catalog search with a placeholder that fits its field and the full name for assistive tech', async () => {
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/knowledge/list') return { data: { success: true, items: [] } } as never
    return { data: { success: true, engines: [] } } as never
  })
  wrapper = mount(Knowledge, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  const field = wrapper.get('input.kx-search-input')
  expect(field.attributes('placeholder')).toBe('Search')
  expect(field.attributes('aria-label')).toBe('Search knowledge bases')
})
