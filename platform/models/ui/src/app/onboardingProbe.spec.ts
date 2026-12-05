// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, shallowMount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import Onboard from './Onboard.vue'
import { usableFastModelContext } from '../modelReadiness.ts'

const { get, post, put } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put } }))
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon' } }))
vi.mock('./shared', () => Object.fromEntries(
  ['Avatar', 'Button', 'Notice', 'SelectField', 'Spinner', 'Toggle'].map(name => [name, { name }]),
))
vi.mock('./ModelEditor.vue', () => ({ default: { name: 'ModelEditor' } }))
vi.mock('./ProviderProfileEditor.vue', () => ({ default: { name: 'ProviderProfileEditor' } }))
vi.mock('./ExternalProviderEditor.vue', () => ({ default: { name: 'ExternalProviderEditor' } }))
vi.mock('../constants.ts', () => ({ useComponentEvents: () => vi.fn() }))

describe('onboarding provider checks', () => {
  it.each([false, true])('uses the creation check once with generation set to %s', async generation => {
    const provider = 'wippy.llm.claude:provider'
    const profile = { id: 'created', provider_id: provider, name: 'Claude', status: generation ? 'unhealthy' : 'healthy' }
    get.mockResolvedValue({ data: { presets: [{ id: 'claude', title: 'Claude', provider_id: provider }] } })
    post.mockReset().mockImplementation(async (path: string) => {
      if (path.endsWith('/discover')) return { data: { success: true } }
      return { data: { profile, connection_test: { success: !generation, error_type: generation ? 'rate_limited' : undefined } } }
    })
    const wrapper = shallowMount(Onboard)
    await flushPromises()
    await wrapper.get('.ob-tile').trigger('click')
    if (generation) wrapper.getComponent({ name: 'Toggle' }).vm.$emit('update:modelValue', true)
    wrapper.getComponent({ name: 'ProviderProfileEditor' }).vm.$emit('save', { name: 'Claude', provider_id: provider })
    await flushPromises()
    expect(post.mock.calls.map(([path]) => path)).toEqual(generation
      ? ['/api/v1/models/provider-profiles']
      : ['/api/v1/models/provider-profiles', '/api/v1/models/provider-profiles/created/discover'])
    expect(post.mock.calls[0][1].test_generation).toBe(generation || undefined)
    if (generation) expect(wrapper.text()).toContain('rate limiting')
    wrapper.unmount()
  })

  it.each([
    { model: 'o3-pro', capabilities: [], shouldAssign: false },
    { model: 'o3', capabilities: ['generate', 'reasoning'], shouldAssign: true },
    { model: 'custom-tools', capabilities: ['tool_use'], shouldAssign: true },
  ])('assigns $model based on the discovered generation capability', async ({ model, capabilities, shouldAssign }) => {
    const provider = 'wippy.llm.openai_compat:provider'
    const profile = { id: 'created', provider_id: provider, name: 'OpenAI', status: 'healthy' }
    const card = { name: `created/${model}`, provider_id: provider, provider_profile_id: profile.id, capabilities, source: 'discovered' }
    let imported = false
    get.mockReset().mockImplementation(async (path: string) => ({ data: path.endsWith('/classes')
      ? { classes: [{ name: 'fast', declared: true, capability: 'generate', models: [] }] }
      : { presets: [{ id: 'openai', title: 'OpenAI Compatible', provider_id: provider }],
          profiles: imported ? [profile] : [], models: imported ? [card] : [] } }))
    post.mockReset().mockImplementation(async (path: string) => {
      if (path.endsWith('/discover')) {
        imported = true
        return { data: { success: true } }
      }
      return { data: { profile, connection_test: { success: true } } }
    })
    put.mockReset().mockResolvedValue({ data: { success: true } })

    const wrapper = shallowMount(Onboard)
    await flushPromises()
    await wrapper.get('.ob-tile').trigger('click')
    wrapper.getComponent({ name: 'ProviderProfileEditor' }).vm.$emit('save', { name: 'OpenAI', provider_id: provider })
    await flushPromises()

    expect(post.mock.calls.map(([path]) => path)).toEqual([
      '/api/v1/models/provider-profiles', '/api/v1/models/provider-profiles/created/discover',
    ])
    if (shouldAssign) {
      expect(put).toHaveBeenCalledOnce()
      expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: card.name, classes: ['fast'] }))
    } else {
      expect(put).not.toHaveBeenCalled()
    }
    wrapper.unmount()
  })

  it.each([undefined, []])('keeps a previously routed manual class:fast ready with %s capabilities', capabilities => {
    const provider = 'wippy.llm.openai_compat:provider'
    const profiles = [{ id: 'legacy', provider_id: provider, name: 'Manual provider', enabled: true, status: 'healthy' }]
    const cards = [{ name: 'legacy-manual', provider_id: provider, provider_profile_id: 'legacy', source: 'manual', capabilities }]
    const classes = [{ name: 'fast', declared: true, capability: 'generate', models: [{ name: 'legacy-manual' }] }]
    expect(usableFastModelContext(profiles, cards, classes)?.model).toBe('legacy-manual')
  })
})
