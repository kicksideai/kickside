// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Provider from './provider.vue'

const config = vi.hoisted(() => ({ value: {} as Record<string, unknown> }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { defaults: { baseURL: 'https://app.example.test/' }, put: vi.fn(),
    get: vi.fn(async () => ({ data: { success: true, settings: [] } })) },
  host: { confirm: vi.fn() }, loadByTagName: vi.fn(),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { ref } = await import('vue')
  return { useProps: () => ref({ config: config.value }), useEvents: () => vi.fn() }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

let wrapper: VueWrapper
afterEach(() => wrapper?.unmount())
async function render(value: Record<string, unknown>) {
  config.value = { namespace: 'test.provider', ...value }
  wrapper = mount(Provider, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
}

it('lists the steps to take at the provider and copies the callback address', async () => {
  const writeText = vi.fn(async () => {})
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
  await render({ steps: ['Register an app.', 'Add this address: {callback}'] })
  expect(wrapper.findAll('ol li').map(li => li.text())).toEqual(
    ['Register an app.', expect.stringContaining('Add this address:')])
  expect(wrapper.find('code').text()).toBe('https://app.example.test/api/public/oauth/callback')
  await wrapper.find('button[aria-label="Copy the callback address"]').trigger('click')
  await flushPromises()
  expect(writeText).toHaveBeenCalledWith('https://app.example.test/api/public/oauth/callback')
  expect(wrapper.find('ol').text()).toContain('Copied')
  vi.unstubAllGlobals()
})

it('shows no list for a provider without steps', async () => {
  await render({})
  expect(wrapper.find('ol').exists()).toBe(false)
})
