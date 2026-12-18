// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import AgentForm from './AgentForm.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { post: vi.fn(), get: vi.fn(), put: vi.fn() },
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

it('derives the new agent budget from the model catalog and preserves a user-entered cap', async () => {
  const wrapper = mount(AgentForm, {
    props: { open: true, embedded: true, agentId: null, traits: [], tools: [], models: [], agents: [] },
    global: { plugins: [PrimeVuePlugin] },
  })
  vi.mocked(api.post).mockResolvedValue({ data: { success: true, component_id: 'agent' } } as never)
  try {
    await wrapper.get('[aria-label="Agent name"]').setValue('Workshop assistant')
    await wrapper.setProps({
      models: [
        { name: 'fast-primary', class: ['fast'], output_tokens: 6144 },
        { name: 'fast-secondary', class: ['fast'], output_tokens: 4096.5 },
        { name: 'larger-output', output_tokens: 128000 },
        { name: 'catalog-16k', output_tokens: 16384 },
      ],
    })
    const save = wrapper.get<HTMLButtonElement>('[data-testid="agent-form-save"]')
    expect(save.element.disabled).toBe(false)
    const modelTab = wrapper.findAll('[role="tab"]').find(tab => tab.text() === 'Model')
    expect(modelTab).toBeDefined()
    await modelTab!.trigger('click')
    const tokens = wrapper.get<HTMLInputElement>('input[type="number"]')
    expect(tokens.element.value).toBe('4096')

    const picker = wrapper.get('wc-model-picker')
    const select = (detail: string) => picker.element.dispatchEvent(new CustomEvent('select', { detail }))
    select('larger-output')
    await flushPromises()
    expect(tokens.element.value).toBe('8000')

    await tokens.setValue('')
    expect(save.element.disabled).toBe(true)
    await tokens.setValue('20000.5')
    expect(save.element.disabled).toBe(true)
    await tokens.setValue('9007199254740992')
    expect(save.element.disabled).toBe(true)
    await tokens.setValue('64000')
    select('catalog-16k')
    await flushPromises()
    expect(tokens.element.value).toBe('64000')
    expect(tokens.attributes('max')).toBeUndefined()
    expect(save.element.disabled).toBe(false)
    await save.trigger('click')
    await flushPromises()
    expect(api.post).toHaveBeenCalledWith('/api/v1/user-agents', expect.objectContaining({
      model: 'catalog-16k',
      max_tokens: 64000,
    }))
  } finally {
    wrapper.unmount()
  }
})

it('leaves the response budget unset when the selected model declares no ceiling', async () => {
  vi.mocked(api.post).mockClear().mockResolvedValue({ data: { success: true, component_id: 'agent' } } as never)
  const wrapper = mount(AgentForm, {
    props: {
      open: true, embedded: true, agentId: null, traits: [], tools: [], agents: [],
      models: [{ name: 'unbounded-output' }],
    },
    global: { plugins: [PrimeVuePlugin] },
  })
  try {
    await wrapper.get('[aria-label="Agent name"]').setValue('Workshop assistant')
    const modelTab = wrapper.findAll('[role="tab"]').find(tab => tab.text() === 'Model')
    await modelTab!.trigger('click')
    const tokens = wrapper.get<HTMLInputElement>('input[type="number"]')
    const save = wrapper.get<HTMLButtonElement>('[data-testid="agent-form-save"]')
    expect(tokens.element.value).toBe('')
    expect(tokens.attributes('max')).toBeUndefined()
    expect(save.element.disabled).toBe(false)
    await save.trigger('click')
    await flushPromises()
    expect(vi.mocked(api.post).mock.calls[0]?.[1]).not.toHaveProperty('max_tokens')

    await tokens.setValue('128001')
    expect(save.element.disabled).toBe(false)
    await save.trigger('click')
    await flushPromises()
    expect(vi.mocked(api.post).mock.calls[1]?.[1]).toHaveProperty('max_tokens', 128001)
  } finally {
    wrapper.unmount()
  }
})

it('clears the stored response cap of an edited agent when the model declares no ceiling', async () => {
  vi.mocked(api.get).mockResolvedValue({
    data: { success: true, agent: { title: 'Workshop assistant', model: 'unbounded-output', prompt: '', max_tokens: 1234, traits: [], tools: [], delegates: [] } },
  } as never)
  vi.mocked(api.put).mockClear().mockResolvedValue({ data: { success: true } } as never)
  const wrapper = mount(AgentForm, {
    props: {
      open: true, embedded: true, agentId: 'agent-1', traits: [], tools: [], agents: [],
      models: [{ name: 'unbounded-output' }],
    },
    global: { plugins: [PrimeVuePlugin] },
  })
  try {
    await flushPromises()
    const modelTab = wrapper.findAll('[role="tab"]').find(tab => tab.text() === 'Model')
    await modelTab!.trigger('click')
    const tokens = wrapper.get<HTMLInputElement>('input[type="number"]')
    expect(tokens.element.value).toBe('1234')
    await tokens.setValue('')
    const save = wrapper.get<HTMLButtonElement>('[data-testid="agent-form-save"]')
    expect(save.element.disabled).toBe(false)
    await save.trigger('click')
    await flushPromises()
    expect(api.put).toHaveBeenCalledWith('/api/v1/user-agents/agent-1', expect.objectContaining({ max_tokens: false }))
  } finally {
    wrapper.unmount()
  }
})
