// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import Settings from './settings.vue'

describe('Settings retained-surface refresh', () => {
  it('reloads blocks after false to true without remounting or losing the selected block', async () => {
    ;(globalThis as any).__api__ = {
      '/api/v1/settings/blocks': {
        success: true,
        blocks: [
          { key: 'general', title: 'General', namespace: 'general' },
          { key: 'advanced', title: 'Advanced', namespace: 'advanced' },
        ],
      },
    }
    ;(api.get as any).mockClear()
    const wrapper = mount(Settings)
    await flushPromises()
    const root = wrapper.element
    const rail = () => wrapper.get('nav[aria-label="Settings sections"]')
    const selected = () => rail().get('button[aria-current="true"]').text()

    expect(selected()).toBe('General')
    const advanced = rail().findAll('button').find(button => button.text() === 'Advanced')
    expect(advanced).toBeDefined()
    await advanced!.trigger('click')
    expect(selected()).toBe('Advanced')
    const blockRequests = () => (api.get as any).mock.calls
      .filter(([url]: [string]) => url === '/api/v1/settings/blocks')
    expect(blockRequests()).toHaveLength(1)

    ;(globalThis as any).__hostVisibility__.value = true
    await flushPromises()

    expect(blockRequests()).toHaveLength(2)
    expect(wrapper.element).toBe(root)
    expect(selected()).toBe('Advanced')

    ;(globalThis as any).__hostVisibility__.value = false
    wrapper.unmount()
  })
})
