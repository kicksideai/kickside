// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import AnchoredPanel from './AnchoredPanel.vue'

describe('AnchoredPanel with a point anchor', () => {
  it('opens at the point and closes on Escape', async () => {
    const view = mount(AnchoredPanel, {
      attachTo: document.body,
      props: { open: true, anchor: { x: 40, y: 60 }, width: 200, gap: 0 },
      slots: { default: '<div class="body">menu</div>' },
    })
    await nextTick(); await nextTick()
    const panel = view.get('.anchored-panel')
    expect(panel.attributes('style')).toContain('left: 40px')
    expect(panel.attributes('style')).toContain('top: 60px')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(view.emitted('update:open')?.[0]).toEqual([false])
    view.unmount()
  })
})
