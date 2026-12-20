// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import KxNotice from '../package/KxNotice.vue'
import KxSearchField from '../package/KxSearchField.vue'
import KxSpinner from '../package/KxSpinner.vue'
import KxTextInput from '../package/KxTextInput.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

const global = { plugins: [PrimeVue] }

it('notice carries the kx-notice tone and emits dismiss', async () => {
  const view = mount(KxNotice, { props: { severity: 'danger' }, slots: { default: 'Saving failed' }, global })
  expect(view.classes()).toContain('error')
  expect(view.get('.kx-notice-text').text()).toBe('Saving failed')
  await view.get('button').trigger('click')
  expect(view.emitted('dismiss')).toHaveLength(1)
})

it('search field clears through the kx-search clear button', async () => {
  const view = mount(KxSearchField, { props: { modelValue: 'abc' }, global })
  await view.get('.kx-search-input').setValue('abcd')
  expect(view.emitted('update:modelValue')?.[0]).toEqual(['abcd'])
  await view.get('.kx-search-clear').trigger('click')
  expect(view.emitted('update:modelValue')?.[1]).toEqual([''])
  await view.setProps({ modelValue: '' })
  expect(view.find('.kx-search-clear').exists()).toBe(false)
})

it('spinner shows its label inside the shared loading state', () => {
  const view = mount(KxSpinner, { props: { label: 'Loading models' }, global })
  expect(view.get('.kx-loading-inner').text()).toBe('Loading models')
})

it('text input reports the typed value', async () => {
  const view = mount(KxTextInput, { props: { modelValue: 'a' }, global })
  await view.get('input').setValue('b')
  expect(view.emitted('update:modelValue')?.[0]).toEqual(['b'])
})
