// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import PickerSelect from './PickerSelect.vue'

vi.mock('@iconify/vue', () => ({ Icon: { props: ['icon'], template: '<i class="ico" :data-icon="icon" />' } }))

const versions = ['1.2.0', '1.1.0', '1.0.0'].map(id => ({ id, title: id }))

async function open(props: Record<string, unknown>) {
  const wrapper = mount(PickerSelect, { props: { modelValue: '1.1.0', ariaLabel: 'Version', ...props }, attachTo: document.body })
  await wrapper.get('button[role="combobox"]').trigger('click')
  await flushPromises()
  return wrapper
}

it('lists a short ungrouped, iconless set as plain rows without search or heading', async () => {
  const wrapper = await open({ items: versions })
  const panel = document.body
  expect(panel.querySelectorAll('[role="option"]')).toHaveLength(3)
  expect(panel.querySelector('.p-select-filter')).toBeNull()
  expect(panel.querySelector('.p-select-option-group')).toBeNull()
  expect(panel.querySelector('.kx-ps-opt-ico')).toBeNull()
  expect(wrapper.find('.kx-ps-val-ico').exists()).toBe(false)
  wrapper.unmount()
})

it('offers search for a long list and for a remote list', async () => {
  const many = Array.from({ length: 12 }, (_, i) => ({ id: `v${i}`, title: `v${i}` }))
  const long = await open({ items: many, searchPlaceholder: 'Search versions' })
  expect(document.body.querySelector('.p-select-filter')).not.toBeNull()
  expect(document.body.querySelector('.p-select-filter')?.getAttribute('placeholder')).toBe('Search versions')
  long.unmount()
  const remote = await open({ items: versions, remote: true })
  expect(document.body.querySelector('.p-select-filter')).not.toBeNull()
  remote.unmount()
})

it('shows group headings and icons only when the items carry them', async () => {
  const wrapper = await open({ items: [{ id: 'a', title: 'A', group: 'Local', icon: 'tabler:box' }, { id: 'b', title: 'B', group: 'Remote', icon: 'tabler:cloud' }] })
  expect(document.body.querySelectorAll('.p-select-option-group')).toHaveLength(2)
  expect(document.body.querySelectorAll('.kx-ps-opt-ico')).toHaveLength(2)
  wrapper.unmount()
})
