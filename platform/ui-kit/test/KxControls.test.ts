// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import KxContextMenu from '../package/KxContextMenu.vue'
import KxSegmented from '../package/KxSegmented.vue'
import KxToggle from '../package/KxToggle.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

afterEach(() => { vi.restoreAllMocks() })

it('context menu takes the focus once it is visible', async () => {
  const seen: string[] = []
  vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (this: HTMLElement) {
    seen.push(this.closest<HTMLElement>('[role="menu"]')?.style.visibility ?? '')
  })
  const view = mount(KxContextMenu, { attachTo: document.body, props: { x: 10, y: 10, items: [{ label: 'Open', action: vi.fn() }] } })
  await flushPromises()
  expect(seen).toEqual(['visible'])
  view.unmount()
})

it('context menu moves by keyboard inside a shadow root and gives the focus back to its opener', async () => {
  const host = document.body.appendChild(document.createElement('div'))
  const root = host.attachShadow({ mode: 'open' })
  const opener = root.appendChild(document.createElement('button'))
  const place = root.appendChild(document.createElement('div'))
  opener.focus()
  const view = mount(KxContextMenu, {
    attachTo: place,
    props: { x: 10, y: 10, items: ['Open', 'Rename', 'Delete'].map(label => ({ label, action: vi.fn() })) },
  })
  await flushPromises()
  const items = view.findAll('[role="menuitem"]')
  expect(root.activeElement).toBe(items[0].element)
  await view.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
  await view.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
  expect(root.activeElement).toBe(items[2].element)
  view.unmount()
  expect(root.activeElement).toBe(opener)
  host.remove()
})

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
