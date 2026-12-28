// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, host } from '@wippy-fe/proxy'
import Agents from './agents.vue'
import AgentEdit from './AgentEdit.vue'
import AgentTraitPicker from './AgentTraitPicker.vue'
import { useAgentFormPersistence } from './useAgentFormPersistence'

vi.mock('@widgets/app/AnchoredPanel.vue', () => ({
  default: { props: ['open'], template: '<div v-if="open"><slot /></div>' },
}))

beforeEach(() => {
  ;(globalThis as any).__props__ = { config: {} }
  ;(globalThis as any).__api__ = {
    '/api/v1/user-agents': { success: true, agents: [] },
    '/api/v1/agents/traits': { success: true, traits: [] },
    '/api/v1/agents/tools': { success: true, tools: [] },
    '/api/v1/models/list': { success: true, models: [] },
  }
  vi.mocked(api.get).mockClear()
  vi.mocked(api.put).mockClear()
  vi.mocked(api.delete).mockClear()
  ;(host as any).confirm = vi.fn().mockResolvedValue(true)
})

describe('agents path parameter encoding', () => {
  it('percent-encodes agent id in loadAgent GET, save PUT, and askRemove DELETE', async () => {
    const id = 'ns:id/a?b#c'
    const encoded = 'ns%3Aid%2Fa%3Fb%23c'

    const blank = () => ({
      title: 'Test Agent',
      description: '',
      icon: 'tabler:robot',
      public: false,
      prompt: '',
      model: 'class:fast',
      temperature: null,
      max_tokens: null,
      thinking_effort: null,
      traits: [],
      trait_contexts: {},
      trait_agent_options: {},
      tools: [],
      delegates: [],
      memory_target_id: '',
      memory_provider_id: '',
    })
    const form = ref(blank())
    const persistence = useAgentFormPersistence({
      form,
      maxTokens: computed(() => undefined),
      valid: computed(() => true),
      tab: ref('general'),
      blank,
      agentId: () => id,
      parentId: () => null,
      models: () => [],
      traitsLoaded: () => true,
      redirectTrait: 'redirect',
      emitSaved: vi.fn(),
    })

    vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, agent: { title: 'Loaded' } } } as never)
    await persistence.loadAgent(id)
    expect(api.get).toHaveBeenCalledWith(`/api/v1/user-agents/${encoded}`)

    vi.mocked(api.put).mockResolvedValueOnce({ data: { success: true } } as never)
    await persistence.save()
    expect(api.put).toHaveBeenCalledWith(`/api/v1/user-agents/${encoded}`, expect.any(Object))

    ;(globalThis as any).__api__['/api/v1/user-agents'] = {
      success: true,
      agents: [{ id, title: 'Encoded Agent', model: 'class:fast' }],
    }
    vi.mocked(api.delete).mockResolvedValueOnce({ data: { success: true } } as never)
    const w = mount(Agents)
    await flushPromises()
    await w.get('button[aria-label="Delete Encoded Agent"]').trigger('click')
    await flushPromises()
    expect(api.delete).toHaveBeenCalledWith(`/api/v1/user-agents/${encoded}`)
    w.unmount()
  })
})

describe('agents option error surfacing', () => {
  it('surfaces 5xx errors in AgentTraitPicker and treats 404 gracefully', async () => {
    vi.mocked(api.get).mockRejectedValueOnce({ response: { status: 500, data: { error: 'traits backend error' } } })
    const w = mount(AgentTraitPicker)
    await flushPromises()
    expect(w.get('[data-testid="agent-trait-picker-error"]').text()).toContain('traits backend error')
    w.unmount()

    vi.mocked(api.get).mockRejectedValueOnce({ response: { status: 404 } })
    const w404 = mount(AgentTraitPicker)
    await flushPromises()
    expect(w404.find('[data-testid="agent-trait-picker-error"]').exists()).toBe(false)
    w404.unmount()
  })

  it('surfaces 5xx option loading errors in agents.vue and AgentEdit.vue', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url.includes('/api/v1/agents/traits')) {
        throw { response: { status: 500, data: { error: 'capabilities unavailable' } } }
      }
      return { data: { success: true, agents: [], tools: [], models: [] } } as never
    })

    const wAgents = mount(Agents)
    await flushPromises()
    expect(wAgents.get('[data-testid="agent-options-error"]').text()).toContain('capabilities unavailable')
    wAgents.unmount()

    const wEdit = mount(AgentEdit)
    await flushPromises()
    expect(wEdit.get('[data-testid="agent-options-error"]').text()).toContain('capabilities unavailable')
    wEdit.unmount()
  })
})
