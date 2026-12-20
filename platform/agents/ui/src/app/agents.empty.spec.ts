// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import Agents from './agents.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
  on: vi.fn(() => vi.fn()),
  host: { confirm: vi.fn(), handleError: vi.fn(), toast: vi.fn() },
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
  useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let wrapper: VueWrapper | undefined
afterEach(() => { wrapper?.unmount(); wrapper = undefined; vi.mocked(api.get).mockReset() })

it('offers one way to create an agent when there are none: the header action, not a second button in the empty state', async () => {
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/user-agents') return { data: { success: true, agents: [] } } as never
    return { data: { success: true, models: [] } } as never
  })
  wrapper = mount(Agents, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.get('.kx-empty-title').text()).toBe('No agents yet')
  expect(wrapper.findAll('[data-testid="agents-create"]')).toHaveLength(1)
  expect(wrapper.find('.kx-empty button').exists()).toBe(false)
})
