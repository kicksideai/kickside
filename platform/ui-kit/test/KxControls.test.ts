// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import KxContextMenu from '../package/KxContextMenu.vue'
import KxSegmented from '../package/KxSegmented.vue'
import KxToggle from '../package/KxToggle.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

it('context menu runs an item, closes, and skips disabled items by keyboard', async () => {
  const run = vi.fn()
  const view = mount(KxContextMenu, {
    attachTo: document.body,
    props: { x: 10, y: 10, items: [{ label: 'Open', action: run }, { label: 'Locked', action: vi.fn(), disabled: true }, { label: 'Delete', action: vi.fn(), danger: true }] },
  })
  await view.vm.$nextTick(); await view.vm.$nextTick()
  const items = view.findAll('[role="menuitem"]')
  expect(document.activeElement).toBe(items[0].element)
  await view.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
  expect(document.activeElement).toBe(items[2].element)
  await view.get('[role="menu"]').trigger('keydown', { key: 'Escape' })
  expect(view.emitted('close')).toHaveLength(1)
  await items[0].trigger('click')
  expect(run).toHaveBeenCalledOnce()
  expect(view.emitted('close')).toHaveLength(2)
  view.unmount()
})

it('segmented control selects an option and moves with the arrow keys', async () => {
  const view = mount(KxSegmented, { props: { modelValue: 'a', label: 'Lens', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] } })
  expect(view.findAll('[role="radio"]').map(node => node.attributes('aria-checked'))).toEqual(['true', 'false'])
  await view.findAll('[role="radio"]')[1].trigger('click')
  expect(view.emitted('update:modelValue')?.[0]).toEqual(['b'])
  await view.findAll('[role="radio"]')[0].trigger('keydown', { key: 'ArrowRight' })
  expect(view.emitted('update:modelValue')?.[1]).toEqual(['b'])
})

it('toggle flips its value and respects disabled', async () => {
  const view = mount(KxToggle, { props: { modelValue: false, label: 'Enabled' } })
  await view.get('[role="switch"]').trigger('click')
  expect(view.emitted('update:modelValue')?.[0]).toEqual([true])
  await view.setProps({ disabled: true })
  expect(view.get('[role="switch"]').attributes('disabled')).toBeDefined()
})
