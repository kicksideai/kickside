// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import ChipLine from '../package/ChipLine.vue'

// Every chip is 50 wide with a 6 gap; the line is as wide as the test says and starts
// `lineLeft` into its nearest positioned ancestor, which is what offsetLeft counts from.
function layout(lineWidth: number, lineLeft = 0) {
  const proto = HTMLElement.prototype
  Object.defineProperty(proto, 'clientWidth', { configurable: true, get() { return this.classList.contains('kx-chipline') ? lineWidth : 0 } })
  Object.defineProperty(proto, 'offsetWidth', { configurable: true, get() { return 50 } })
  Object.defineProperty(proto, 'offsetLeft', { configurable: true, get() {
    const chips = Array.from(this.parentElement?.querySelectorAll('[data-chip]') ?? [])
    return lineLeft + Math.max(0, chips.indexOf(this)) * 56
  } })
}

afterEach(() => {
  for (const key of ['clientWidth', 'offsetWidth', 'offsetLeft']) delete (HTMLElement.prototype as unknown as Record<string, unknown>)[key]
})

it('shows every chip while they fit', async () => {
  layout(400)
  const wrapper = mount(ChipLine, { props: { items: ['a', 'b', 'c'], chipClass: 'chip' }, attachTo: document.body })
  await flushPromises()
  expect(wrapper.findAll('[data-chip]')).toHaveLength(3)
  expect(wrapper.find('.kx-chipline-more').exists()).toBe(false)
  wrapper.unmount()
})

it('shows every chip that fits when the line stands to the right in its row', async () => {
  layout(200, 420)
  const wrapper = mount(ChipLine, { props: { items: ['a', 'b', 'c'], chipClass: 'chip' }, attachTo: document.body })
  await flushPromises()
  expect(wrapper.findAll('[data-chip]')).toHaveLength(3)
  expect(wrapper.find('.kx-chipline-more').exists()).toBe(false)
  wrapper.unmount()
})

it('counts the chips that do not fit and names them in the tooltip', async () => {
  layout(200)
  const wrapper = mount(ChipLine, { props: { items: ['a', 'b', 'c', 'd', 'e', 'f'], chipClass: 'chip' }, attachTo: document.body })
  await flushPromises()
  const shown = wrapper.findAll('[data-chip]').length
  expect(shown).toBeGreaterThan(0)
  expect(shown).toBeLessThan(6)
  const more = wrapper.find('.kx-chipline-more')
  expect(more.text()).toBe(`+${6 - shown}`)
  expect(more.attributes('title')).toBe(['a', 'b', 'c', 'd', 'e', 'f'].slice(shown).join(', '))
  wrapper.unmount()
})
