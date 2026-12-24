// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Provider from './provider.vue'

const PUBLIC = 'https://public.example.test/api/public/oauth/callback'
const config = vi.hoisted(() => ({ value: {} as Record<string, unknown> }))
const get = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({
  api: { defaults: { baseURL: 'https://app.example.test/' }, put: vi.fn(), get },
  host: { confirm: vi.fn() }, loadByTagName: vi.fn(),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { ref } = await import('vue')
  return { useProps: () => ref({ config: config.value }), useEvents: () => vi.fn() }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

let wrapper: VueWrapper
afterEach(() => wrapper?.unmount())
async function render(value: Record<string, unknown>, callback_url?: string) {
  get.mockReset().mockImplementation(async (url: string) => ({ data: url.endsWith('/oauth/providers/discover')
    ? { success: true, providers: [], callback_url } : { success: true, settings: [] } }))
  config.value = { namespace: 'test.provider', ...value }
  wrapper = mount(Provider, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
}

it('copies the callback address the server sends to the provider', async () => {
  const writeText = vi.fn(async () => {})
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
  await render({ steps: ['Register an app.', 'Add this address: {callback}'] }, PUBLIC)
  expect(wrapper.findAll('ol li').map(li => li.text())).toEqual(
    ['Register an app.', expect.stringContaining('Add this address:')])
  expect(wrapper.find('code').text()).toBe(PUBLIC)
  vi.useFakeTimers()
  await wrapper.find('button[aria-label="Copy the callback address"]').trigger('click')
  await flushPromises()
  expect(writeText).toHaveBeenCalledWith(PUBLIC)
  expect(wrapper.find('ol').text()).toContain('Copied')
  await vi.advanceTimersByTimeAsync(2000)
  expect(wrapper.find('ol').text()).not.toContain('Copied')
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('asks for the public address when the server has none', async () => {
  await render({ steps: ['Add this address: {callback}'] })
  expect(wrapper.find('code').exists()).toBe(false)
  expect(wrapper.find('ol').text()).toContain('Set PUBLIC_API_URL')
})

it('shows no list for a provider without steps', async () => {
  await render({})
  expect(wrapper.find('ol').exists()).toBe(false)
  expect(get).toHaveBeenCalledTimes(1)
})
