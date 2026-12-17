// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, loadByTagName } from '@wippy-fe/proxy'
import Agents from './agents.vue'
import AgentForm from './AgentForm.vue'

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
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.mocked(api.get).mockReset()
  vi.mocked(api.put).mockReset()
})

it('lists an agent without a model with its state and no chat start', async () => {
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/user-agents') return { data: { success: true, agents: [{ id: 'agent', title: 'Unfinished', model: '' }] } } as never
    return { data: { success: true, models: [] } } as never
  })
  wrapper = mount(Agents, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.get('[data-testid="agent-model-missing"]').text()).toContain('Model required')
  const chat = wrapper.get<HTMLButtonElement>('.kx-card-chat')
  expect(chat.element.disabled).toBe(true)
  expect(chat.attributes('title')).toBe('Choose a model to chat with this agent')
})

it('opens an agent without a model on the Model tab with the model required at the field', async () => {
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/user-agents/agent') return { data: { success: true, agent: { title: 'Unfinished', model: '' } } } as never
    return { data: { success: true } } as never
  })
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)
  wrapper = mount(AgentForm, {
    props: { open: true, embedded: true, agentId: 'agent', traits: [], tools: [], models: [{ name: 'fast-primary', class: ['fast'] }], agents: [] },
    global: { plugins: [PrimeVuePlugin] },
  })
  await flushPromises()
  expect(wrapper.get('[data-testid="agent-model-required"]').text()).toContain('Choose a model')
  expect(wrapper.get('wc-model-picker').attributes('value') ?? '').toBe('')
  expect(wrapper.get<HTMLButtonElement>('[data-testid="agent-form-save"]').element.disabled).toBe(true)
  expect(api.put).not.toHaveBeenCalled()
})
