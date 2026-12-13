// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ModelCard } from '../types.ts'

const { get, post, put } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put } }))

const { useModelSetup } = await import('./useModelSetup.ts')

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  put.mockReset()
})

describe('model setup', () => {
  it.each([false, true])('creates the profile with the generation check set to %s and imports models only when it connects', async generation => {
    const provider = 'wippy.llm.claude:provider'
    const profile = { id: 'created', provider_id: provider, name: 'Claude', status: generation ? 'unhealthy' : 'healthy' }
    get.mockResolvedValue({ data: {
      adapters: [{ id: provider, title: 'Claude', generation_check: true }],
      presets: [{ id: 'claude', title: 'Claude', provider_id: provider, profile_editor_tag: 'kickside-model-provider-anthropic' }],
    } })
    post.mockImplementation(async (path: string) => {
      if (path.endsWith('/discover')) return { data: { success: true } }
      return { data: { profile, connection_test: { success: !generation, error_type: generation ? 'rate_limited' : undefined } } }
    })
    const setup = useModelSetup()
    await setup.load()
    setup.pickPreset(setup.onboardingPresets.value[0])
    setup.generationCheck.value = generation
    await setup.connect({ name: 'Claude', provider_id: provider })
    expect(post.mock.calls.map(([path]) => path)).toEqual(generation
      ? ['/api/v1/models/provider-profiles']
      : ['/api/v1/models/provider-profiles', '/api/v1/models/provider-profiles/created/discover'])
    expect(post.mock.calls[0][1].test_generation).toBe(generation || undefined)
    if (generation) expect(setup.connectFail.value).toContain('rate limiting')
    expect(setup.stage.value).toBe('review')
  })

  it.each([true, false])('offers the generation check exactly when the provider declares it (%s)', async declared => {
    const provider = 'vendor.llm:provider'
    get.mockResolvedValue({ data: {
      adapters: [{ id: provider, title: 'Vendor', generation_check: declared }],
      presets: [{ id: 'vendor', title: 'Vendor', provider_id: provider }],
    } })
    const setup = useModelSetup()
    await setup.load()
    setup.pickPreset(setup.onboardingPresets.value[0])
    expect(setup.offersGenerationCheck.value).toBe(declared)
  })

  it('picks defaults from providers that declare a curated catalog over larger catalogs', async () => {
    const curated = 'vendor.llm:provider'
    const open = 'aggregator.llm:provider'
    const profiles = [
      { id: 'vendor', provider_id: curated, name: 'Vendor', enabled: true, status: 'healthy' },
      { id: 'aggregator', provider_id: open, name: 'Aggregator', enabled: true, status: 'healthy' },
    ]
    const card = (name: string, provider: string, profile: string, completion: number): ModelCard => ({
      name, provider_id: provider, provider_profile_id: profile, capabilities: ['generate'], source: 'discovered', enabled: true, class: [], pricing: { completion },
    })
    const cards = [card('vendor/small', curated, 'vendor', 1), card('aggregator/large', open, 'aggregator', 50)]
    get.mockImplementation(async (path: string) => ({ data: path.endsWith('/classes')
      ? { classes: [{ name: 'fast', declared: true, capability: 'generate', models: [] }] }
      : { adapters: [{ id: curated, title: 'Vendor', curated_catalog: true }, { id: open, title: 'Aggregator' }], profiles, models: cards } }))
    put.mockResolvedValue({ data: { success: true } })
    const setup = useModelSetup()
    await setup.load()
    expect(put).toHaveBeenCalledOnce()
    expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: 'vendor/small', classes: ['fast'] }))
  })

  it.each([
    { model: 'o3-pro', capabilities: [], shouldAssign: false },
    { model: 'o3', capabilities: ['generate', 'reasoning'], shouldAssign: true },
    { model: 'custom-tools', capabilities: ['tool_use'], shouldAssign: true },
  ])('assigns $model by its discovered generation capability', async ({ model, capabilities, shouldAssign }) => {
    const provider = 'wippy.llm.openai_compat:provider'
    const profile = { id: 'created', provider_id: provider, name: 'OpenAI', status: 'healthy' }
    const card = { name: `created/${model}`, provider_id: provider, provider_profile_id: profile.id, capabilities, source: 'discovered' }
    let imported = false
    get.mockImplementation(async (path: string) => ({ data: path.endsWith('/classes')
      ? { classes: [{ name: 'fast', declared: true, capability: 'generate', models: [] }] }
      : { presets: [{ id: 'openai', title: 'OpenAI Compatible', provider_id: provider }],
          profiles: imported ? [profile] : [], models: imported ? [card] : [] } }))
    post.mockImplementation(async (path: string) => {
      if (path.endsWith('/discover')) { imported = true; return { data: { success: true } } }
      return { data: { profile, connection_test: { success: true } } }
    })
    put.mockResolvedValue({ data: { success: true } })
    const setup = useModelSetup()
    await setup.load()
    setup.pickPreset(setup.onboardingPresets.value[0])
    await setup.connect({ name: 'OpenAI', provider_id: provider })
    if (shouldAssign) {
      expect(put).toHaveBeenCalledOnce()
      expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: card.name, classes: ['fast'] }))
    } else {
      expect(put).not.toHaveBeenCalled()
    }
  })

  it('requires an eligible replacement for a saved fast model that loses generation', async () => {
    const provider = 'wippy.llm.openai_compat:provider'
    const profile = { id: 'openai', provider_id: provider, name: 'OpenAI', status: 'healthy' }
    const common = { provider_id: provider, provider_profile_id: profile.id, source: 'discovered', enabled: true }
    const stale = { ...common, name: 'openai/o3-pro', title: 'o3-pro', capabilities: [], class: ['fast'] }
    const replacement = { ...common, name: 'openai/gpt-4.1-mini', title: 'gpt-4.1-mini', capabilities: ['generate'], class: [] }
    const cards: ModelCard[] = [stale, replacement]
    get.mockImplementation(async (path: string) => {
      if (path === '/api/v1/models/readiness') {
        // Models' readiness read: ready once a generation model backs fast.
        const fast = cards.find(card => card.class?.includes('fast') && card.capabilities?.includes('generate'))
        return { data: fast
          ? { success: true, ready: true, fast: { class: 'fast', model: fast.name, title: fast.title, provider_id: provider } }
          : { success: true, ready: false } }
      }
      if (path === '/api/v1/models/classes') {
        return { data: { classes: [{ name: 'fast', declared: true, capability: 'generate', models: cards.filter(card => card.class?.includes('fast')) }] } }
      }
      return { data: { profiles: [profile], models: cards } }
    })
    put.mockImplementation(async (_path: string, { name, classes }: { name: string; classes: string[] }) => {
      cards.find(card => card.name === name)!.class = classes
      return { data: { success: true } }
    })
    const setup = useModelSetup()
    await setup.load()
    expect(put).not.toHaveBeenCalled()
    expect(setup.ready.value).toBe(false)
    const section = setup.sections.value[0]
    expect(setup.selectedModelFor('fast', section.models)).toBe('')
    expect(section.models.map(model => model.name)).toEqual([replacement.name])
    await setup.setClassModel('fast', replacement.name)
    expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: stale.name, classes: [] }))
    expect(put).toHaveBeenCalledWith('/api/v1/models/cards', expect.objectContaining({ name: replacement.name, classes: ['fast'] }))
    expect(setup.ready.value).toBe(true)
  })
})
