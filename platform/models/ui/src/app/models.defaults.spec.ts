// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, shallowMount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ModelCard, Profile } from '../types.ts'

const { get, post, put } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put }, host: { confirm: vi.fn() } }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() } }))
vi.mock('@kickside/ui-kit/SystemTabs.vue', () => ({ default: { name: 'SystemTabs', template: '<div />' } }))
vi.mock('./shared', () => ({
  Drawer: { name: 'Drawer', template: '<div />' },
  IconButton: { name: 'IconButton', template: '<button />' },
  Notice: { name: 'Notice', template: '<div role="status"><slot /></div>' },
  Pill: { name: 'Pill', template: '<span />' },
  RailHeader: { name: 'RailHeader', template: '<div />' },
  Shell: { name: 'Shell', template: '<div><slot name="rail" /><slot /></div>' },
  Spinner: { name: 'Spinner', template: '<div />' },
}))
for (const name of ['ModelPool', 'ModelClasses', 'ProviderPicker', 'ModelEditor', 'ProviderProfileEditor', 'ExternalProviderEditor']) {
  vi.doMock(`./${name}.vue`, () => ({ default: { name, template: '<div />' } }))
}
vi.doMock('./ProviderList.vue', () => ({ default: { name: 'ProviderList', emits: ['discover'], template: '<div />' } }))

const { default: Models } = await import('./models.vue')

const provider = 'vendor.llm:provider'
const TIERS = [
  { name: 'fast', capability: 'generate' },
  { name: 'premium', capability: 'generate' },
  { name: 'embed', capability: 'embed' },
]

let cards: ModelCard[]
let served: Record<string, ModelCard[]>
let refused: string[]

function profile(id: string): Profile {
  return { id, provider_id: provider, name: `Provider ${id}`, enabled: true, status: 'healthy' }
}
function card(id: string, name: string, fields: Partial<ModelCard> = {}): ModelCard {
  return {
    name: `${id}/${name}`, title: name, provider_id: provider, provider_profile_id: id, capabilities: ['generate'],
    source: 'discovered', enabled: true, class: [], priority: 20, pricing: { completion: 1 }, ...fields,
  }
}
// The admin API over the stored cards: a class lists its enabled members by priority.
function serve(profiles: string[]) {
  get.mockImplementation(async (path: string) => {
    if (path.endsWith('/readiness')) return { data: { ready: cards.some(c => c.enabled !== false && c.class?.includes('fast')) } }
    if (path.endsWith('/classes')) {
      return { data: { classes: TIERS.map(tier => ({
        ...tier, title: tier.name, declared: true,
        models: cards.filter(c => c.enabled !== false && c.class?.includes(tier.name)).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0)),
      })) } }
    }
    return { data: { adapters: [{ id: provider, title: 'Vendor', discoverable: true }], presets: [], profiles: profiles.map(profile), models: cards } }
  })
  post.mockImplementation(async (path: string) => {
    const id = path.split('/').at(-2)!
    if (refused.includes(id)) return { data: { success: false, error: 'HTTP 401: invalid API key', error_type: 'authentication' } }
    for (const found of served[id] ?? []) if (!cards.some(c => c.name === found.name)) cards.push(found)
    return { data: { success: true } }
  })
  put.mockImplementation(async (_path: string, body: Record<string, any>) => {
    const stored = cards.find(c => c.name === body.name)!
    stored.class = body.classes
    stored.priority = body.priority
    return { data: { success: true } }
  })
}
const holders = (tier: string) => cards.filter(c => c.class?.includes(tier)).map(c => c.name)

async function readModels(...ids: string[]) {
  const wrapper = shallowMount(Models, { global: { renderStubDefaultSlot: true, stubs: { Shell: false, Notice: false, ProviderList: false } } })
  await flushPromises()
  for (const id of ids) {
    wrapper.getComponent({ name: 'ProviderList' }).vm.$emit('discover', profile(id))
    await flushPromises()
  }
  return wrapper
}

describe('default models of a provider added in System, Models', () => {
  beforeEach(() => {
    get.mockReset(); post.mockReset(); put.mockReset()
    cards = []; served = {}; refused = []
  })

  it('fills the empty classes once the models of the first provider are read', async () => {
    served = { a: [card('a', 'small'), card('a', 'large', { pricing: { completion: 50 } }), card('a', 'vectors', { capabilities: ['embed'], dimensions: 512 })] }
    serve(['a'])
    const wrapper = await readModels('a')
    expect(holders('fast')).toEqual(['a/small'])
    expect(holders('premium')).toEqual(['a/large'])
    expect(holders('embed')).toEqual(['a/vectors'])
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('changes nothing when a second provider is read', async () => {
    cards = [card('a', 'small', { class: ['fast'] }), card('a', 'large', { class: ['premium'] }), card('a', 'vectors', { capabilities: ['embed'], class: ['embed'] })]
    served = { b: [card('b', 'tiny', { pricing: { completion: 0.1 } }), card('b', 'huge', { pricing: { completion: 90 } })] }
    serve(['a', 'b'])
    const wrapper = await readModels('b')
    expect(cards.map(c => c.name)).toContain('b/tiny')
    expect(put).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('keeps a class chosen by hand and fills the others', async () => {
    cards = [card('a', 'large', { class: ['fast'], pricing: { completion: 50 } })]
    served = { a: [card('a', 'small')] }
    serve(['a'])
    const wrapper = await readModels('a')
    expect(holders('fast')).toEqual(['a/large'])
    expect(holders('premium')).toEqual(['a/large'])
    wrapper.unmount()
  })

  it('keeps the class of a model that is switched off', async () => {
    cards = [card('a', 'paused', { class: ['fast'], enabled: false })]
    served = { b: [card('b', 'tiny')] }
    serve(['a', 'b'])
    const wrapper = await readModels('b')
    expect(holders('fast')).toEqual(['a/paused'])
    expect(holders('premium')).toEqual(['b/tiny'])
    wrapper.unmount()
  })

  it('assigns nothing when the check of the provider fails', async () => {
    cards = [card('a', 'left')]
    refused = ['a']
    serve(['a'])
    const wrapper = await readModels('a')
    expect(put).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('HTTP 401: invalid API key')
    wrapper.unmount()
  })

  it('says that a model for text is missing when a provider only has embeddings', async () => {
    served = { a: [card('a', 'vectors', { capabilities: ['embed'], dimensions: 512 })] }
    serve(['a'])
    const wrapper = await readModels('a')
    expect(holders('fast')).toEqual([])
    expect(holders('premium')).toEqual([])
    expect(holders('embed')).toEqual(['a/vectors'])
    expect(wrapper.get('[role="status"]').text()).toBe('Provider a has no model for text. Agents need one: add a provider that offers it.')
    wrapper.unmount()
  })
})
