// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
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

const agent = {
  id: 'agent',
  title: 'Quarterly supplier contract renewals and compliance review helper for operations',
  model: 'northwind-pro',
  description: 'Reviews supplier contracts every quarter and drafts the notices for the operations team.',
}
const modelTitle = 'Northwind Reasoning Pro, extended context, preview tier 2026'

let wrapper: VueWrapper | undefined
beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(600)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
})
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
})

it('cuts the name, the model and the description of a card, each with its full text as the tooltip', async () => {
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url.startsWith('/api/v1/user-agents')) return { data: { success: true, agents: [agent] } } as never
    return { data: { success: true, models: [{ name: agent.model, title: modelTitle }] } } as never
  })
  wrapper = mount(Agents, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.get('.kx-card-name').attributes('title')).toBe(agent.title)
  expect(wrapper.get('.kx-card-desc').attributes('title')).toBe(agent.description)
  const model = wrapper.get('.kx-model .kx-cut')
  expect(model.text()).toBe(modelTitle)
  expect(model.attributes('title')).toBe(modelTitle)
})
