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
  await flushPromises()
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

it('context menu does not steal focus when an item action focuses another element, and restores opener on a no-op action', async () => {
  for (const shadow of [false, true]) {
    const host = document.body.appendChild(document.createElement('div'))
    const root: Document | ShadowRoot = shadow ? host.attachShadow({ mode: 'open' }) : document
    const container = shadow ? root : host
    const opener = container.appendChild(document.createElement('button'))
    const target = container.appendChild(document.createElement('input'))
    const place = container.appendChild(document.createElement('div'))

    opener.focus()
    const moving = mount(KxContextMenu, {
      attachTo: place,
      props: { x: 10, y: 10, items: [{ label: 'Rename', action: () => target.focus() }] },
    })
    await flushPromises()
    await moving.get('[role="menuitem"]').trigger('click')
    expect(moving.emitted('close')).toHaveLength(1)
    moving.unmount()
    expect(root.activeElement).toBe(target)

    opener.focus()
    const noop = mount(KxContextMenu, {
      attachTo: place,
      props: { x: 10, y: 10, items: [{ label: 'Refresh', action: vi.fn() }] },
    })
    await flushPromises()
    await noop.get('[role="menuitem"]').trigger('click')
    expect(noop.emitted('close')).toHaveLength(1)
    noop.unmount()
    expect(root.activeElement).toBe(opener)

    host.remove()
  }
})

it('context menu closes on Escape when all items are disabled or after clicking padding or a disabled item', async () => {
  for (const shadow of [false, true]) {
    const host = document.body.appendChild(document.createElement('div'))
    const root: Document | ShadowRoot = shadow ? host.attachShadow({ mode: 'open' }) : document
    const container = shadow ? root : host
    const opener = container.appendChild(document.createElement('button'))
    const place = container.appendChild(document.createElement('div'))

    opener.focus()
    const allDisabled = mount(KxContextMenu, {
      attachTo: place,
      props: { x: 10, y: 10, items: [{ label: 'Locked', action: vi.fn(), disabled: true }] },
    })
    await flushPromises()
    expect(root.activeElement).toBe(allDisabled.get('[role="menu"]').element)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, composed: true }))
    expect(allDisabled.emitted('close')).toHaveLength(1)
    allDisabled.unmount()
    expect(root.activeElement).toBe(opener)

    opener.focus()
    const mixed = mount(KxContextMenu, {
      attachTo: place,
      props: {
        x: 10,
        y: 10,
        items: [{ label: 'Open', action: vi.fn() }, { label: 'Locked', action: vi.fn(), disabled: true }],
      },
    })
    await flushPromises()
    await mixed.get('[role="menu"]').trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, composed: true }))
    expect(mixed.emitted('close')).toHaveLength(1)
    await mixed.findAll('[role="menuitem"]')[1].trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, composed: true }))
    expect(mixed.emitted('close')).toHaveLength(2)
    mixed.unmount()
    expect(root.activeElement).toBe(opener)

    // Ensure the window Escape listener was cleaned up on unmount.
    const spy = vi.fn()
    window.addEventListener('keydown', spy)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    window.removeEventListener('keydown', spy)
    expect(spy).toHaveBeenCalledOnce()

    host.remove()
  }
})

it('context menu ArrowUp from panel moves to the last enabled item in 1-item and 2-item menus', async () => {
  for (const labels of [['Only'], ['First', 'Second']]) {
    const view = mount(KxContextMenu, {
      attachTo: document.body,
      props: { x: 10, y: 10, items: labels.map(label => ({ label, action: vi.fn() })) },
    })
    await flushPromises()
    const menu = view.get('[role="menu"]')
    const items = view.findAll('[role="menuitem"]')
    ;(menu.element as HTMLElement).focus()
    expect(document.activeElement).toBe(menu.element)
    await menu.trigger('keydown', { key: 'ArrowUp' })
    expect(document.activeElement).toBe(items[items.length - 1].element)
    ;(menu.element as HTMLElement).focus()
    await menu.trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(items[0].element)
    view.unmount()
  }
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
