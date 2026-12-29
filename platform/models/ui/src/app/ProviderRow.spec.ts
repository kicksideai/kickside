// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

import ProviderRow from './ProviderRow.vue'

afterEach(() => { vi.restoreAllMocks() })

function mountRow(overrides: {
  name?: string
  adapterTitle?: string
  endpoint?: string
  message?: string
} = {}) {
  return mount(ProviderRow, {
    props: {
      profile: {
        id: 'p1',
        name: overrides.name ?? 'Disposable AQA model fixtures',
        provider: 'openai_compat',
        enabled: true,
        status: 'ok',
        message: overrides.message,
        config: { base_url: overrides.endpoint ?? 'https://api.example.test/v1' },
      } as never,
      providerIcon: 'tabler:cpu',
      adapterTitle: overrides.adapterTitle ?? 'OpenAI-Compatible Gateway Endpoint',
      selected: false,
      discoverable: true,
      discovering: false,
      busy: false,
    },
    global: { plugins: [PrimeVue] },
  })
}

it('sets title tooltips on truncated provider name, subtitle, and message while preserving button endpoint title', () => {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(160)

  const view = mountRow({
    name: 'Disposable AQA model fixtures',
    adapterTitle: 'OpenAI-Compatible Gateway Endpoint',
    endpoint: 'https://api.example.test/v1',
    message: 'Last discovery returned 42 models',
  })

  expect(view.get('.km-prow-main').attributes('title')).toBe('https://api.example.test/v1')
  expect(view.get('.km-prow-name > span:first-child').attributes('title')).toBe('Disposable AQA model fixtures')
  expect(view.get('.km-prow-sub').attributes('title')).toBe('OpenAI-Compatible Gateway Endpoint')
  expect(view.get('.km-prow-msg').attributes('title')).toBe('Last discovery returned 42 models')
})

it('omits title on provider name and subtitle when text fits without overflowing', () => {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(120)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)

  const view = mountRow({
    name: 'OpenAI',
    adapterTitle: 'OpenAI',
    endpoint: 'https://api.openai.com/v1',
  })

  expect(view.get('.km-prow-main').attributes('title')).toBe('https://api.openai.com/v1')
  expect(view.get('.km-prow-name > span:first-child').attributes('title')).toBeUndefined()
  expect(view.get('.km-prow-sub').attributes('title')).toBeUndefined()
})
