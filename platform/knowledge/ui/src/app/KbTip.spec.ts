// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KbTip from './KbTip.vue'

let view: VueWrapper | undefined
beforeEach(() => vi.useFakeTimers())
afterEach(() => { view?.unmount(); vi.useRealTimers() })

function tip(props: { name: string; description?: string }, cut = false) {
  view = mount(KbTip, {
    props,
    attachTo: document.body,
    slots: {
      default: `<template #default="{ describedby }"><button type="button" :aria-describedby="describedby"><span data-kb-name>{{ 'x' }}</span></button></template>`,
    },
  })
  const name = view.get('[data-kb-name]').element
  Object.defineProperty(name, 'scrollWidth', { value: cut ? 300 : 100 })
  Object.defineProperty(name, 'clientWidth', { value: 100 })
  return view
}
const shown = () => view!.find('[role=tooltip]')

it('shows the description only when the pointer rests on [data-kb-name] and stays open on .kx-tip hover', async () => {
  tip({ name: 'Product manuals', description: 'Install and service guides.' })

  // Hovering the outer button (or card ::after overlay) must NOT trigger the tooltip.
  await view!.get('button').trigger('mouseenter')
  await vi.advanceTimersByTimeAsync(500)
  expect(shown().exists()).toBe(false)

  // Resting on [data-kb-name] opens after 300ms.
  await view!.get('[data-kb-name]').trigger('mouseenter')
  expect(shown().exists()).toBe(false)
  await vi.advanceTimersByTimeAsync(300)
  expect(shown().text()).toBe('Install and service guides.')

  // Moving onto the tooltip itself keeps it open (WCAG 1.4.13).
  await shown().trigger('mouseenter')
  await view!.get('[data-kb-name]').trigger('mouseleave')
  await vi.advanceTimersByTimeAsync(300)
  expect(shown().exists()).toBe(true)

  // Leaving the tooltip closes it after 120ms.
  await shown().trigger('mouseleave')
  await vi.advanceTimersByTimeAsync(120)
  expect(shown().exists()).toBe(false)
})

it('opens at once on keyboard focus, names itself via aria-describedby, and closes on Escape or outside click', async () => {
  tip({ name: 'Product manuals', description: 'Install and service guides.' })
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(view!.get('button').attributes('aria-describedby')).toBe(shown().attributes('id'))

  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(false)

  // Outside click closes an open tooltip.
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(true)
  document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(false)
})

it('adds the full name where the row cuts it short', async () => {
  tip({ name: 'Product manuals for every region', description: 'Guides.' }, true)
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().get('strong').text()).toBe('Product manuals for every region')
})

it('opens nothing when there is nothing to add and omits tabindex; exposes tabindex=0 when description exists', async () => {
  view = mount(KbTip, {
    props: { name: 'Notes', description: '  ' },
    attachTo: document.body,
    slots: { default: `<template #default="{ describedby, tabindex }"><h1 data-kb-name :tabindex="tabindex" :aria-describedby="describedby">Notes</h1></template>` },
  })
  expect(view.get('[data-kb-name]').attributes('tabindex')).toBeUndefined()
  await view.get('h1').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(false)
  view.unmount()

  view = mount(KbTip, {
    props: { name: 'Notes', description: 'Project notes.' },
    attachTo: document.body,
    slots: { default: `<template #default="{ describedby, tabindex }"><h1 data-kb-name :tabindex="tabindex" :aria-describedby="describedby">Notes</h1></template>` },
  })
  expect(view.get('[data-kb-name]').attributes('tabindex')).toBe('0')
})

it('registers zero AnchoredPanel global listeners while closed and hides on .kx scroll when open', async () => {
  const docAdd = vi.spyOn(document, 'addEventListener')
  const winAdd = vi.spyOn(window, 'addEventListener')
  try {
    view = mount({
      components: { KbTip },
      template: `
        <div class="kx">
          <KbTip name="Docs" description="Reference docs.">
            <template #default="{ describedby }">
              <button type="button" :aria-describedby="describedby"><span data-kb-name>Docs</span></button>
            </template>
          </KbTip>
        </div>
      `,
    }, { attachTo: document.body, global: { stubs: { Teleport: false } } })

    // Closed card mounts neither Teleport nor AnchoredPanel -> zero global listeners!
    expect(docAdd).not.toHaveBeenCalled()
    expect(winAdd).not.toHaveBeenCalled()

    await view.get('button').trigger('focusin')
    await vi.advanceTimersByTimeAsync(0)
    expect(view.find('[role=tooltip]').exists()).toBe(true)

    view.element.dispatchEvent(new Event('scroll'))
    await vi.advanceTimersByTimeAsync(0)
    expect(view.find('[role=tooltip]').exists()).toBe(false)
  } finally {
    docAdd.mockRestore()
    winAdd.mockRestore()
  }
})
