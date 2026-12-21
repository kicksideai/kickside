// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import AgentForm from './AgentForm.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const catalog = [
  { id: 'example.traits:draws', title: 'Draws', default: true },
  { id: 'example.traits:searches', title: 'Searches', default: false },
  { id: 'example.traits:reads', title: 'Reads', default: true },
]
const models = [{ name: 'fast-primary', class: ['fast'] }]
let wrapper: VueWrapper | undefined

function open(props: Record<string, unknown>) {
  wrapper = mount(AgentForm, {
    props: { open: true, embedded: true, agentId: null, traits: [], tools: [], models, agents: [], ...props },
    global: { plugins: [PrimeVuePlugin] },
  })
  return wrapper
}
async function create() {
  await wrapper!.get('[aria-label="Agent name"]').setValue('Workshop assistant')
  await wrapper!.get('[data-testid="agent-form-save"]').trigger('click')
  await flushPromises()
  return vi.mocked(api.post).mock.calls[0]![1] as Record<string, unknown>
}

beforeEach(() => {
  vi.mocked(api.post).mockReset().mockResolvedValue({ data: { success: true, component_id: 'agent' } } as never)
  vi.mocked(api.put).mockReset().mockResolvedValue({ data: { success: true } } as never)
})
afterEach(() => wrapper?.unmount())

it('creates an agent with the traits the catalog marks as default', async () => {
  open({ traits: catalog })
  expect((await create()).traits).toEqual(['example.traits:draws', 'example.traits:reads'])
})

it('selects the defaults when the catalog arrives after the form opened', async () => {
  open({})
  await wrapper!.setProps({ traits: catalog })
  expect((await create()).traits).toEqual(['example.traits:draws', 'example.traits:reads'])
})

it('leaves the traits to the server when the catalog did not load', async () => {
  open({})
  expect(await create()).not.toHaveProperty('traits')
})

it('keeps the saved traits of an existing agent when the catalog arrives', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, agent: { title: 'Saved', model: 'fast-primary', traits: [] } } } as never)
  open({ agentId: 'agent' })
  await flushPromises()
  await wrapper!.setProps({ traits: catalog })
  await wrapper!.get('[data-testid="agent-form-save"]').trigger('click')
  await flushPromises()
  expect(vi.mocked(api.put).mock.calls[0]![1]).toMatchObject({ traits: [] })
})
