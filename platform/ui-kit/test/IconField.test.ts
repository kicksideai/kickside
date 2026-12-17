// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const { loadByTagName } = vi.hoisted(() => ({ loadByTagName: vi.fn(async (_tag: string, _opts?: unknown): Promise<undefined> => undefined) }))
vi.mock('@wippy-fe/proxy', () => ({ loadByTagName }))

import IconField from '../package/IconField.vue'

afterEach(() => { loadByTagName.mockClear() })

it('mounts the picker with the value and fallback and relays select as v-model', async () => {
  const view = mount(IconField, { props: { modelValue: 'tabler:home', fallback: 'tabler:robot' } })
  await flushPromises()
  expect(loadByTagName).toHaveBeenCalledWith('wc-icon-picker', { timeoutMs: 8000 })
  const picker = view.get('wc-icon-picker').element
  expect(picker.getAttribute('value')).toBe('tabler:home')
  expect(picker.getAttribute('fallback')).toBe('tabler:robot')
  picker.dispatchEvent(new CustomEvent('select', { detail: 'tabler:star' }))
  picker.dispatchEvent(new CustomEvent('select', { detail: null }))
  expect(view.emitted('update:modelValue')).toEqual([['tabler:star'], ['']])
  view.unmount()
})

it('follows an external model change on the mounted picker', async () => {
  const view = mount(IconField, { props: { modelValue: '' } })
  await flushPromises()
  await view.setProps({ modelValue: 'tabler:bulb' })
  expect(view.get('wc-icon-picker').element.getAttribute('value')).toBe('tabler:bulb')
  view.unmount()
})

it('does not mount a picker when unmounted while the bundle loads', async () => {
  let release!: () => void
  loadByTagName.mockImplementationOnce(() => new Promise<undefined>((r) => { release = () => r(undefined) }))
  const view = mount(IconField, { props: { modelValue: '' }, attachTo: document.body })
  view.unmount()
  release()
  await flushPromises()
  expect(document.querySelector('wc-icon-picker')).toBeNull()
})
