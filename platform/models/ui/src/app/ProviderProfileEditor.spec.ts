// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
vi.mock('./ProfileIconField.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))
vi.mock('@wippy-fe/proxy', () => ({ loadByTagName: vi.fn() }))
vi.mock('@kickside/ui-kit/EmptyState.vue', () => ({ default: { template: '<div />' } }))

import ProviderProfileEditor from './ProviderProfileEditor.vue'

const profile = { id: 'p1', name: 'Claude', provider_id: 'wippy.llm.claude:provider', enabled: true, config: {} }

describe('provider profile editor test connection', () => {
  it('sends the typed key with the test and keeps it in the form', async () => {
    const onTest = vi.fn()
    const wrapper = mount(ProviderProfileEditor, { props: { specKey: 'anthropic', mode: 'edit', profile, onTest }, global: { plugins: [PrimeVue] } })
    const key = wrapper.get('input[type="password"]')
    await key.setValue('sk-typed')
    const test = wrapper.findAll('button').find(b => b.text().includes('Test connection'))!
    await test.trigger('click')
    expect(onTest).toHaveBeenCalledTimes(1)
    expect(onTest.mock.calls[0][0]).toMatchObject({ api_key: 'sk-typed' })
    expect((key.element as HTMLInputElement).value).toBe('sk-typed')
  })
})
