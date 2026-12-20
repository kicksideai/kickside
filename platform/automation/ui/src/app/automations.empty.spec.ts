// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, loadByTagName, on } from '@wippy-fe/proxy'
import Automations from './automations.vue'

vi.hoisted(() => {
  Object.defineProperty(window, '__WIPPY_APP_API__', {
    configurable: true,
    value: {
      api: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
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
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.resetAllMocks()
})

it('offers one way to add an automation when there are none: the header action, not a second button in the empty state', async () => {
  vi.mocked(on).mockReturnValue(vi.fn() as never)
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/automations') return { data: { success: true, automations: [] } } as never
    if (url === '/api/v1/automations/types') return { data: { success: true, types: [{ id: 'generic' }] } } as never
    return { data: { success: false } } as never
  })
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)

  wrapper = mount(Automations, { global: { plugins: [PrimeVuePlugin], stubs: { WcMount: true } } })
  await flushPromises()
  expect(wrapper.get('.kx-empty-title').text()).toBe('No automations yet')
  expect(wrapper.findAll('[data-testid="automations-add"]')).toHaveLength(1)
  expect(wrapper.find('.kx-empty button').exists()).toBe(false)
})
