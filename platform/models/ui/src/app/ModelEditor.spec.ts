// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ModelEditor from './ModelEditor.vue'

describe('model editor', () => {
  it('preserves a provider-owned string thinking effort on save', async () => {
    const wrapper = mount(ModelEditor, {
      props: {
        model: {
          name: 'string-reasoner',
          title: 'String reasoner',
          description: 'Fast coding model.',
          provider_id: 'test.provider',
          provider_model: 'string-reasoner',
          capabilities: ['generate', 'reasoning'],
          class: ['premium'],
          priority: 10_000,
          max_tokens: 272_000,
          output_tokens: 0,
          source: 'registry',
          enabled: true,
          options: {
            reasoning_model_request: true,
            thinking_effort: 'medium',
            use_responses_lite: true,
            provider_specific: 'keep-me',
          },
        },
        profiles: [],
        saving: false,
      },
    })

    await wrapper.find('form').trigger('submit')

    const payload = wrapper.emitted('save')?.[0]?.[0] as { options?: Record<string, unknown> }
    expect(payload.options).toMatchObject({
      reasoning_model_request: true,
      thinking_effort: 'medium',
      use_responses_lite: true,
      provider_specific: 'keep-me',
    })
  })

  function connected() {
    return mount(ModelEditor, {
      props: {
        model: {
          name: 'connected', provider_id: 'first.provider', provider_model: 'connected',
          provider_profile_id: 'first', capabilities: ['generate'],
        },
        profiles: [
          { id: 'first', name: 'First', provider_id: 'first.provider' },
          { id: 'second', name: 'Second', provider_id: 'second.provider' },
        ] as any,
        saving: false,
      },
    })
  }

  it('sends the provider of a model that has no connection', async () => {
    const wrapper = mount(ModelEditor, {
      props: {
        model: { name: 'direct', provider_id: 'typed.provider', provider_model: 'direct', capabilities: ['generate'] },
        profiles: [], saving: false,
      },
    })
    await wrapper.find('form').trigger('submit')
    expect((wrapper.emitted('save')?.[0]?.[0] as Record<string, unknown>).provider_id).toBe('typed.provider')
  })

  it('sends an empty connection when the registry default is chosen', async () => {
    const wrapper = connected()
    await wrapper.findComponent({ name: 'SelectField' }).vm.$emit('update:modelValue', '')
    await wrapper.find('form').trigger('submit')

    const payload = wrapper.emitted('save')?.[0]?.[0] as Record<string, unknown>
    expect(payload.provider_profile_id).toBe('')
    expect(payload.provider_id).toBeUndefined()
  })

  it('shows the provider of the chosen connection and lets it be typed only without one', async () => {
    const wrapper = connected()
    await wrapper.find('.km-adv-toggle').trigger('click')
    const field = () => wrapper.findAllComponents({ name: 'FormField' })
      .find(item => item.props('label') === 'Provider id')!.find('input').element as HTMLInputElement
    const select = wrapper.findComponent({ name: 'SelectField' })
    expect([field().value, field().disabled]).toEqual(['first.provider', true])
    await select.vm.$emit('update:modelValue', 'second')
    await wrapper.vm.$nextTick()
    expect([field().value, field().disabled]).toEqual(['second.provider', true])
    await select.vm.$emit('update:modelValue', '')
    await wrapper.vm.$nextTick()
    expect(field().disabled).toBe(false)
  })

  it('keeps numeric thinking effort numeric', async () => {
    const wrapper = mount(ModelEditor, {
      props: {
        model: {
          name: 'numeric-reasoner',
          title: 'Numeric Reasoner',
          provider_id: 'test.provider',
          provider_model: 'numeric-reasoner',
          capabilities: ['generate', 'reasoning'],
          class: ['reasoning'],
          priority: 10,
          max_tokens: 32_000,
          output_tokens: 0,
          source: 'registry',
          enabled: true,
          options: { reasoning_model_request: true, thinking_effort: 4 },
        },
        profiles: [],
        saving: false,
      },
    })

    await wrapper.find('form').trigger('submit')

    const payload = wrapper.emitted('save')?.[0]?.[0] as { options?: Record<string, unknown> }
    expect(payload.options?.thinking_effort).toBe(4)
  })
})
