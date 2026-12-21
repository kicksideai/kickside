// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import AnchoredPanel from './AnchoredPanel.vue'

describe('AnchoredPanel', () => {
  it.each(['anchor', 'content'] as const)('owns Escape from %s before enclosing document handlers', async (target) => {
    const dismiss = vi.fn()
    document.addEventListener('keydown', dismiss)
    const anchor = document.createElement('button')
    document.body.appendChild(anchor)
    const wrapper = mount(AnchoredPanel, { attachTo: document.body,
      props: { open: true, anchor }, slots: { default: '<button>Option</button>' },
    })
    try {
      await flushPromises()
      const owner = target === 'anchor' ? anchor : wrapper.get('button').element
      const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
      owner.dispatchEvent(escape)
      expect(wrapper.emitted('update:open')).toEqual([[false]])
      expect(escape.defaultPrevented).toBe(true)
      expect(dismiss).not.toHaveBeenCalled()

      await wrapper.setProps({ open: false })
      anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      expect(dismiss).toHaveBeenCalledTimes(1)
      expect(wrapper.emitted('update:open')).toHaveLength(1)
    } finally {
      wrapper.unmount()
      anchor.remove()
      document.removeEventListener('keydown', dismiss)
    }
  })

  it('clamps requested width and exposes the actual available height', async () => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 260 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 220 })
    const anchor = document.createElement('button')
    anchor.getBoundingClientRect = () => ({
      left: 230, right: 254, top: 70, bottom: 102, width: 24, height: 32,
      x: 230, y: 70, toJSON: () => ({}),
    }) as DOMRect
    const w = mount(AnchoredPanel, {
      props: { open: true, anchor, width: 320, maxHeight: 340 },
      slots: { default: '<div class="content">Options</div>' },
    })
    await flushPromises()
    const panel = w.find('.anchored-panel')
    expect(panel.attributes('style')).toContain('left: 8px')
    expect(panel.attributes('style')).toContain('width: 244px')
    expect(panel.attributes('style')).toContain('--anchored-panel-available-height: 106px')
    expect(panel.attributes('style')).toContain('z-index: 2000')
    w.unmount()
  })

  it('allows a dialog owner to select its overlay layer', async () => {
    const anchor = document.createElement('button')
    anchor.getBoundingClientRect = () => ({
      left: 20, right: 60, top: 20, bottom: 52, width: 40, height: 32,
      x: 20, y: 20, toJSON: () => ({}),
    }) as DOMRect
    const w = mount(AnchoredPanel, {
      props: { open: true, anchor, zIndex: 2400 },
      slots: { default: '<div>Options</div>' },
    })
    await flushPromises()
    expect(w.find('.anchored-panel').attributes('style')).toContain('z-index: 2400')
    w.unmount()
  })
})
