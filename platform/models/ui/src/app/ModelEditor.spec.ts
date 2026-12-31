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

  function connected(model = {}) {
    return mount(ModelEditor, {
      props: {
        model: {
          name: 'connected', provider_id: 'first.provider', provider_model: 'connected',
          provider_profile_id: 'first', capabilities: ['generate'], ...model,
        },
        profiles: [
          { id: 'first', name: 'First', provider_id: 'first.provider' },
          { id: 'second', name: 'Second', provider_id: 'second.provider' },
        ] as any,
        saving: false,
      },
    })
  }

  // The provider field and the saved provider and connection, after each change.
  async function providerOf(wrapper: ReturnType<typeof connected>) {
    if (!wrapper.find('.km-adv-body').exists()) await wrapper.find('.km-adv-toggle').trigger('click')
    const input = wrapper.findAllComponents({ name: 'FormField' })
      .find(item => item.props('label') === 'Provider id')!.find('input')
    await wrapper.find('form').trigger('submit')
    const saved = wrapper.emitted('save')!.at(-1)![0] as Record<string, unknown>
    const element = input.element as HTMLInputElement
    return { input, state: [element.value, element.disabled, saved.provider_id, saved.provider_profile_id] }
  }

  async function choose(wrapper: ReturnType<typeof connected>, profile: string) {
    wrapper.findComponent({ name: 'SelectField' }).vm.$emit('update:modelValue', profile)
    await wrapper.vm.$nextTick()
  }

  it('shows and saves the provider of the chosen connection', async () => {
    const wrapper = connected()
    expect((await providerOf(wrapper)).state).toEqual(['first.provider', true, 'first.provider', 'first'])
    await choose(wrapper, 'second')
    expect((await providerOf(wrapper)).state).toEqual(['second.provider', true, 'second.provider', 'second'])
  })

  it('shows no provider for the registry default and saves one only when it is typed', async () => {
    const wrapper = connected()
    await choose(wrapper, '')
    const { input, state } = await providerOf(wrapper)
    expect(state).toEqual(['', false, undefined, ''])
    expect(input.attributes('placeholder')).toBe('Unknown')
    await input.setValue('first.provider')
    expect((await providerOf(wrapper)).state).toEqual(['first.provider', false, 'first.provider', ''])
  })

  it('shows and saves the provider of a model without a connection, and of one chosen after it is cleared', async () => {
    const wrapper = connected({ provider_id: 'typed.provider', provider_profile_id: undefined })
    const { input, state } = await providerOf(wrapper)
    expect(state).toEqual(['typed.provider', false, 'typed.provider', ''])
    await input.setValue('')
    await choose(wrapper, 'first')
    expect((await providerOf(wrapper)).state).toEqual(['first.provider', true, 'first.provider', 'first'])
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

  it('saves the request options set on a model that has none', async () => {
    const wrapper = mount(ModelEditor, {
      props: {
        model: { name: 'plain', provider_id: 'test.provider', provider_model: 'plain', capabilities: ['generate'], options: {} },
        profiles: [], saving: false,
      },
    })
    const field = (label: string) => wrapper.findAllComponents({ name: 'FormField' })
      .find(item => item.props('label') === label)!.find('input')
    wrapper.findAllComponents({ name: 'Toggle' })[0].vm.$emit('update:modelValue', true)
    await field('Thinking effort').setValue('high')
    await field('Temperature').setValue('0.5')
    await wrapper.find('form').trigger('submit')

    const body = JSON.parse(JSON.stringify(wrapper.emitted('save')![0][0]))
    expect(body.options).toEqual({ reasoning_model_request: true, thinking_effort: 'high', temperature: 0.5 })
  })
})
