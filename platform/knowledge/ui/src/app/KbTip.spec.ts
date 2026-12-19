// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KbTip from './KbTip.vue'

let view: VueWrapper | undefined
beforeEach(() => vi.useFakeTimers())
afterEach(() => { view?.unmount(); vi.useRealTimers() })

function tip(props: { name: string; description?: string }, cut = false) {
  view = mount(KbTip, {
    props, attachTo: document.body,
    slots: { default: `<template #default="{ describedby }"><button data-kb-name :aria-describedby="describedby">{{ 'x' }}</button></template>` },
  })
  const name = view.get('[data-kb-name]').element
  Object.defineProperty(name, 'scrollWidth', { value: cut ? 300 : 100 })
  Object.defineProperty(name, 'clientWidth', { value: 100 })
  return view
}
const shown = () => view!.find('[role=tooltip]')

it('shows the description, not the name, to a pointer that rests on the name', async () => {
  tip({ name: 'Product manuals', description: 'Install and service guides.' })
  await view!.get('.kx-tip-trigger').trigger('mouseenter')
  expect(shown().exists()).toBe(false)
  await vi.advanceTimersByTimeAsync(300)
  expect(shown().text()).toBe('Install and service guides.')
  await view!.get('.kx-tip-trigger').trigger('mouseleave')
  await vi.advanceTimersByTimeAsync(120)
  expect(shown().exists()).toBe(false)
})

it('opens at once on keyboard focus and names itself as the description', async () => {
  tip({ name: 'Product manuals', description: 'Install and service guides.' })
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(view!.get('button').attributes('aria-describedby')).toBe(shown().attributes('id'))
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(false)
})

it('adds the full name where the row cuts it short', async () => {
  tip({ name: 'Product manuals for every region', description: 'Guides.' }, true)
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().get('strong').text()).toBe('Product manuals for every region')
})

it('opens nothing when there is nothing to add', async () => {
  tip({ name: 'Notes', description: '  ' })
  await view!.get('button').trigger('focusin')
  await vi.advanceTimersByTimeAsync(0)
  expect(shown().exists()).toBe(false)
})
