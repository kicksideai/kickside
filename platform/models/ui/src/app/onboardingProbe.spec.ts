// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, shallowMount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import ModelSetup from './ModelSetup.vue'
import type { ModelCard } from '../types.ts'

const { get, post, put } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put } }))
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon' } }))
vi.mock('./shared', () => ({
  ...Object.fromEntries(['Avatar', 'Button', 'Notice', 'Spinner', 'Toggle'].map(name => [name, { name }])),
  SelectField: { name: 'SelectField', props: ['modelValue', 'options', 'ariaLabel'] },
}))
vi.mock('./ModelEditor.vue', () => ({ default: { name: 'ModelEditor' } }))
vi.mock('./ProviderProfileEditor.vue', () => ({ default: { name: 'ProviderProfileEditor', props: ['profile'] } }))
vi.mock('./ExternalProviderEditor.vue', () => ({ default: { name: 'ExternalProviderEditor' } }))
const emitted = vi.hoisted(() => vi.fn())
vi.mock('../constants.ts', () => ({ useComponentEvents: () => emitted }))

describe('onboarding provider checks', () => {
  it.each([false, true])('uses the creation check once with generation set to %s', async generation => {
    const provider = 'wippy.llm.claude:provider'
    const profile = { id: 'created', provider_id: provider, name: 'Claude', status: generation ? 'unhealthy' : 'healthy' }
    get.mockResolvedValue({ data: {
      adapters: [{ id: provider, title: 'Claude', generation_check: true }],
      presets: [{ id: 'claude', title: 'Claude', provider_id: provider }],
    } })
    post.mockReset().mockImplementation(async (path: string) => {
      if (path.endsWith('/discover')) return { data: { success: true } }
      return { data: { profile, connection_test: { success: !generation, error_type: generation ? 'rate_limited' : undefined } } }
    })
    const wrapper = shallowMount(ModelSetup)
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

  it('updates the provider whose check failed when the corrected form is saved again', async () => {
    const provider = 'wippy.llm.openai:provider'
    const failed = { id: 'created', provider_id: provider, name: 'OpenAI', status: 'unhealthy', message: 'connection test failed: HTTP 401' }
    let healthy = false
    let created = false
    get.mockReset().mockImplementation(async (path: string) => ({ data: path.endsWith('/classes')
      ? { classes: [] }
      : { presets: [{ id: 'openai', title: 'OpenAI', provider_id: provider }],
          profiles: created ? [{ ...failed, status: healthy ? 'healthy' : 'unhealthy' }] : [], models: [] } }))
    post.mockReset().mockImplementation(async (path: string) => {
      if (path.endsWith('/test')) {
        healthy = true
        return { data: { success: true } }
      }
      if (path.endsWith('/discover')) return { data: { success: true } }
      created = true
      return { data: { profile: failed, connection_test: { success: false, error_type: 'invalid_key' } } }
    })
    put.mockReset().mockResolvedValue({ data: { success: true } })

    const wrapper = shallowMount(ModelSetup)
    await flushPromises()
    await wrapper.get('.ob-tile').trigger('click')
    wrapper.getComponent({ name: 'ProviderProfileEditor' }).vm.$emit('save', { name: 'OpenAI', provider_id: provider, api_key: 'wrong' })
    await flushPromises()
    expect(wrapper.findComponent({ name: 'ProviderProfileEditor' }).exists()).toBe(false)
    wrapper.getComponent({ name: 'Button' }).vm.$emit('click')
    await flushPromises()
    await wrapper.get('.ob-tile').trigger('click')
    expect(wrapper.getComponent({ name: 'ProviderProfileEditor' }).props('profile')).toMatchObject({ id: 'created' })

    wrapper.getComponent({ name: 'ProviderProfileEditor' }).vm.$emit('save', { name: 'OpenAI', provider_id: provider, api_key: 'right' })
    await flushPromises()

    expect(post.mock.calls.map(([path]) => path).filter(path => path === '/api/v1/models/provider-profiles')).toHaveLength(1)
    expect(put).toHaveBeenCalledWith('/api/v1/models/provider-profiles/created', expect.objectContaining({ api_key: 'right', enabled: true }))
    expect(post.mock.calls.map(([path]) => path)).toContain('/api/v1/models/provider-profiles/created/test')
    expect(wrapper.findComponent({ name: 'ProviderProfileEditor' }).exists()).toBe(false)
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

    const wrapper = shallowMount(ModelSetup)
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

  it('requires an eligible replacement for a saved Fast model that loses generation on rediscovery', async () => {
    const provider = 'wippy.llm.openai_compat:provider'
    const profile = { id: 'openai', provider_id: provider, name: 'OpenAI', status: 'healthy' }
    const common = { provider_id: provider, provider_profile_id: profile.id, source: 'discovered', enabled: true }
    const stale = { ...common, name: 'openai/o3-pro', title: 'o3-pro', capabilities: [], class: ['fast'] }
    const replacement = {
      ...common, name: 'openai/gpt-4.1-mini', title: 'gpt-4.1-mini', capabilities: ['generate'], class: [],
    }
    const cards: ModelCard[] = [stale, replacement]
    get.mockReset().mockImplementation(async (path: string) => {
      if (path === '/api/v1/models/readiness') {
        // Models' readiness read: ready once a generation model backs fast.
        const fast = cards.find(card => card.class?.includes('fast') && card.capabilities?.includes('generate'))
        return { data: fast
          ? { success: true, ready: true, fast: { class: 'fast', model: fast.name, title: fast.title, provider_id: provider } }
          : { success: true, ready: false } }
      }
      if (path === '/api/v1/models/classes') {
        const members = cards.filter(card => card.class?.includes('fast'))
        return { data: { classes: [{ name: 'fast', declared: true, capability: 'generate', models: members }] } }
      }
      return { data: { profiles: [profile], models: cards } }
    })
    put.mockReset().mockImplementation(async (_path: string, { name, classes }: { name: string; classes: string[] }) => {
      cards.find(card => card.name === name)!.class = classes
      return { data: { success: true } }
    })

    const wrapper = shallowMount(ModelSetup)
    await flushPromises()
    expect(put).not.toHaveBeenCalled()
    expect(wrapper.text()).not.toContain('Continue')
    expect(wrapper.text()).toContain('Skip for now')
    const picker = wrapper.findAllComponents({ name: 'SelectField' }).find(field => field.props('ariaLabel') === 'Model for fast')!
    expect(picker.props('modelValue')).toBe('')
    expect(picker.props('options')).toEqual([{ label: replacement.title, value: replacement.name }])

    picker.vm.$emit('update:modelValue', replacement.name)
    await flushPromises()

    expect(put).toHaveBeenCalledTimes(2)
    expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: stale.name, classes: [] }))
    expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: replacement.name, classes: ['fast'] }))
    expect(picker.props('modelValue')).toBe(replacement.name)
    expect(wrapper.get('.kx-btn-primary').text()).toBe('Continue ›')
    wrapper.unmount()
  })

  it("finishes with the model Models' readiness read reports", async () => {
    const provider = 'wippy.llm.openai_compat:provider'
    const fast = { class: 'fast', model: 'legacy-manual', title: 'Legacy manual', provider_id: provider }
    get.mockReset().mockImplementation(async (path: string) => {
      if (path === '/api/v1/models/readiness') return { data: { success: true, ready: true, fast } }
      if (path === '/api/v1/models/classes') return { data: { classes: [] } }
      return { data: { profiles: [{ id: 'legacy', provider_id: provider, name: 'Manual provider', enabled: true, status: 'healthy' }], models: [] } }
    })
    const wrapper = shallowMount(ModelSetup)
    await flushPromises()
    expect(get).toHaveBeenCalledWith('/api/v1/models/readiness')
    await wrapper.get('.kx-btn-primary').trigger('click')
    expect(emitted).toHaveBeenCalledWith('done', { status: 'completed', model_configured: true, model: fast })
    wrapper.unmount()
  })

})
