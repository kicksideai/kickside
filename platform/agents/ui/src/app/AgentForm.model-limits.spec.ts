// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AgentForm from './AgentForm.vue'

const models = [
  { name: 'fixture/fast', title: 'Fast', class: ['fast'], capabilities: ['generate'], output_tokens: 16384 },
  { name: 'fixture/small', title: 'Small', class: ['fast'], capabilities: ['generate'], output_tokens: 4096 },
]
async function modelForm(cards = models) {
  const wrapper = mount(AgentForm, { props: { open: true, embedded: true, agentId: null,
    traits: [], tools: [], models: cards, agents: [] } })
  await wrapper.get('[data-agent-name]').setValue('Fixture agent')
  await wrapper.findAll('[role="tab"]').find(row => row.text().includes('Model'))!.trigger('click')
  return wrapper
}
describe('Agent model constraints', () => {
  it('suggests the smallest class output budget and accepts a larger requested cap', async () => {
    const wrapper = await modelForm()
    const tokens = wrapper.get<HTMLInputElement>('input[type="number"]')
    const save = wrapper.get<HTMLButtonElement>('[data-testid="agent-form-save"]')
    expect(tokens.element.value).toBe('4096')
    expect(tokens.attributes('max')).toBeUndefined()
    expect(tokens.attributes('step')).toBe('1')
    for (const invalid of [0, 20000.5]) {
      await tokens.setValue(invalid)
      expect(save.element.disabled).toBe(true)
    }
    await tokens.setValue(20000)
    expect(tokens.element.value).toBe('20000')
    expect(save.element.disabled).toBe(false)
    await tokens.setValue(4000)
    expect(save.element.disabled).toBe(false)
    wrapper.unmount()
  })
  it('withholds sampling temperature for reasoning models and extended thinking', async () => {
    const wrapper = await modelForm([{ ...models[0], capabilities: ['generate', 'reasoning'] }])
    expect(wrapper.find('#agent-temperature').exists()).toBe(false)
    expect(wrapper.text()).toContain('temperature is not applied')
    wrapper.unmount()
    const sampling = await modelForm()
    expect(sampling.find('#agent-temperature').exists()).toBe(true)
    await sampling.get('#agent-thinking').setValue(true)
    expect(sampling.find('#agent-temperature').exists()).toBe(false)
    expect(sampling.text()).toContain('Extended thinking sets its own temperature')
    sampling.unmount()
  })
})
