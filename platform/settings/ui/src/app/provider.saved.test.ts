// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import Provider from './provider.vue'

const emit = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), put: vi.fn() }, loadByTagName: vi.fn() }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { ref } = await import('vue')
  return { useProps: () => ref({ config: { namespace: 'test.preferences' } }), useEvents: () => emit }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

const stored: Record<string, string> = {}
let wrapper: VueWrapper
beforeEach(async () => {
  vi.clearAllMocks()
  Object.assign(stored, { api_key: 'first', sender: 'first' })
  vi.mocked(api.get).mockImplementation(async () => ({ data: { success: true, settings: Object.entries(stored).map(([key, value]) => (
    { namespace: 'test.preferences', key, value, value_type: 'string', default: '', is_default: false, title: key })) } }))
  vi.mocked(api.put).mockImplementation(async (_url: string, body: any) => {
    stored[body.key] = body.value ?? ''
    return { data: { success: true } }
  })
  wrapper = mount(Provider, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
})
afterEach(() => wrapper.unmount())

async function type(index: number, value: string) {
  await wrapper.findAll('input[type="text"]')[index].setValue(value)
}
async function save() {
  await wrapper.findAll('button').find(button => button.text() === 'Save')!.trigger('click')
  await flushPromises()
}

describe('the provider card after a save', () => {
  it('announces a confirmed save once, naming the provider and nothing that was typed', async () => {
    await type(0, 'second-secret')
    await type(1, 'second-sender')
    await save()
    expect(api.put).toHaveBeenCalledTimes(2)
    expect(emit.mock.calls).toEqual([['saved', { provider: 'test.preferences' }]])
  })

  it('announces a confirmed reset to the default', async () => {
    await wrapper.findAll('button').find(button => button.attributes('aria-label')?.startsWith('Reset '))!.trigger('click')
    await flushPromises()
    expect(emit.mock.calls).toEqual([['saved', { provider: 'test.preferences' }]])
  })

  it('announces nothing when the server refuses the save', async () => {
    vi.mocked(api.put).mockResolvedValueOnce({ data: { success: false, error: 'Refused' } })
    await type(0, 'second')
    await save()
    expect(wrapper.text()).toContain('Refused')
    expect(emit).not.toHaveBeenCalled()
  })
})
