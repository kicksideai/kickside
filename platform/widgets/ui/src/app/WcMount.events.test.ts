// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import WcMount from './WcMount.vue'
vi.mock('@wippy-fe/proxy', () => ({ loadByTagName: vi.fn(async () => {}) }))
customElements.define('wc-events-test', class extends HTMLElement {})

async function mounted(props: Record<string, unknown> = {}) {
  const parent = document.createElement('div')
  const wrapper = mount(WcMount, { props: { tag: 'wc-events-test', ...props }, attachTo: parent })
  await flushPromises()
  return { parent, wrapper, element: wrapper.get('wc-events-test').element }
}

describe('WcMount attributes', () => {
  it('writes the config prop to the config attribute and never to a value attribute', async () => {
    const { wrapper, element } = await mounted({ config: { thread_id: 'x' } })
    expect(element.getAttribute('config')).toBe(JSON.stringify({ thread_id: 'x' }))
    expect(element.hasAttribute('value')).toBe(false)
    await wrapper.setProps({ config: { thread_id: 'y' } })
    expect(element.getAttribute('config')).toBe(JSON.stringify({ thread_id: 'y' }))
    expect(element.hasAttribute('value')).toBe(false)
  })
})

describe('WcMount reports', () => {
  const reports: Array<[string, string]> = [['change', 'change'], ['config-changed', 'change'], ['error', 'error']]
  for (const [domEvent, emitted] of reports) {
    it(`forwards only the mounted element's own ${domEvent} and consumes it`, async () => {
      const { parent, wrapper, element } = await mounted()
      const escaped = vi.fn()
      parent.addEventListener(domEvent, escaped)
      const inner = document.createElement('span')
      element.append(inner)
      inner.dispatchEvent(new CustomEvent(domEvent, { detail: 'nested', bubbles: true, composed: true }))
      expect(wrapper.emitted(emitted)).toBeUndefined()
      expect(escaped).toHaveBeenCalledTimes(1)
      escaped.mockClear()
      element.dispatchEvent(new CustomEvent(domEvent, { detail: 'own', bubbles: true, composed: true }))
      expect(wrapper.emitted(emitted)).toEqual([['own']])
      expect(escaped).not.toHaveBeenCalled()
      wrapper.unmount()
    })
  }
})
