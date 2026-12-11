// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post: vi.fn(), put: vi.fn() }, apiMessage: (_: unknown, fallback: string) => fallback }))
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null } }))

const { default: ModelsStep } = await import('../steps/ModelsStep.vue')

describe('model step', () => {
  it('offers the providers whose editor ships with Models and points to Settings for the rest', async () => {
    get.mockResolvedValue({ data: { presets: [
      { id: 'ollama', title: 'Ollama', provider_id: 'wippy.llm.openai_compat:provider', profile_editor_tag: 'kickside-model-provider-openai-compatible' },
      { id: 'custom', title: 'Custom', provider_id: 'acme:provider', profile_editor_tag: 'acme-provider-editor' },
    ] } })
    const wrapper = mount(ModelsStep, { props: { count: 'Step 4 of 7' } })
    await flushPromises()
    expect(wrapper.findAll('.fr-choice').map(choice => choice.text())).toEqual(['Ollama'])
    expect(wrapper.text()).toContain('More providers are available in Settings, Models.')
    wrapper.unmount()
  })
})
