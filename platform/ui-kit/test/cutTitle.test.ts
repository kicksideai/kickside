// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, withDirectives } from 'vue'
import { syncCutTitle, vCutTitle } from '../package/cutTitle'

function sized(el: HTMLElement, box: { scrollWidth: number; clientWidth: number; scrollHeight?: number; clientHeight?: number }) {
  for (const [key, value] of Object.entries({ scrollHeight: 20, clientHeight: 20, ...box })) {
    Object.defineProperty(el, key, { configurable: true, value })
  }
}

it('sets the full text as the tooltip while the text is cut', () => {
  const el = document.createElement('span')
  el.textContent = '  A long   name '
  sized(el, { scrollWidth: 200, clientWidth: 100 })
  syncCutTitle(el)
  expect(el.getAttribute('title')).toBe('A long name')
})

it('takes its own tooltip away once the text fits', () => {
  const el = document.createElement('span')
  el.textContent = 'Name'
  sized(el, { scrollWidth: 200, clientWidth: 100 })
  syncCutTitle(el)
  sized(el, { scrollWidth: 100, clientWidth: 100 })
  syncCutTitle(el)
  expect(el.hasAttribute('title')).toBe(false)
})

it('restores a tooltip somebody else wrote once the text fits', () => {
  const el = document.createElement('span')
  el.textContent = 'Name'
  el.setAttribute('title', 'Written by hand')
  sized(el, { scrollWidth: 200, clientWidth: 100 })
  syncCutTitle(el)
  expect(el.getAttribute('title')).toBe('Name')
  sized(el, { scrollWidth: 100, clientWidth: 100 })
  syncCutTitle(el)
  expect(el.getAttribute('title')).toBe('Written by hand')
})

it('keeps a tooltip somebody else wrote while the text fits', () => {
  const el = document.createElement('span')
  el.textContent = 'Name'
  el.setAttribute('title', 'Written by hand')
  sized(el, { scrollWidth: 100, clientWidth: 100 })
  syncCutTitle(el)
  expect(el.getAttribute('title')).toBe('Written by hand')
})

it('cuts after a line clamp when the height overflows', () => {
  const el = document.createElement('p')
  el.textContent = 'Two lines and more'
  sized(el, { scrollWidth: 100, clientWidth: 100, scrollHeight: 60, clientHeight: 40 })
  syncCutTitle(el)
  expect(el.getAttribute('title')).toBe('Two lines and more')
})

it('follows a new text through the directive and uses a bound text when given', async () => {
  const Probe = defineComponent({
    props: { text: { type: String, required: true }, full: { type: String, default: undefined } },
    render() {
      return withDirectives(h('span', this.text), [[vCutTitle, this.full]])
    },
  })
  const wrapper = mount(Probe, { props: { text: 'Short' }, attachTo: document.body })
  const el = wrapper.element as HTMLElement
  sized(el, { scrollWidth: 300, clientWidth: 100 })
  await wrapper.setProps({ text: 'Longer name', full: 'The complete name' })
  await nextTick()
  expect(el.getAttribute('title')).toBe('The complete name')
  wrapper.unmount()
})
