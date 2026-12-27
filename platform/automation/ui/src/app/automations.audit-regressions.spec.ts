// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import Automations from './automations.vue'
import { useAutomationData } from './useAutomationData'

const g = globalThis as any

beforeEach(() => {
  g.__realtime__ = { on: vi.fn(() => vi.fn()) }
  g.__props__ = { config: {} }
  g.__api__ = {
    '/automations/types': {
      success: true,
      types: [
        { id: 't:1', title: 'Sample', actions: [{ name: 'pause' }, { name: 'run/now?v=1' }] },
      ],
    },
    '/api/v1/automations': { success: true, automations: [] },
  }
  vi.mocked(api.get).mockClear()
  vi.mocked(api.post).mockClear()
  vi.mocked(api.delete).mockClear()
})

describe('kickside-automation-binding-config default mode', () => {
  it('defaults mode to "create" on kickside-automation-binding-config while keeping kickside-automation-manager empty', async () => {
    const { webComponent } = await import('../index')
    const BaseEl = await webComponent()

    class BindingConfigEl extends BaseEl {}
    class ManagerEl extends BaseEl {}

    if (!customElements.get('kickside-automation-binding-config')) {
      customElements.define('kickside-automation-binding-config', BindingConfigEl)
    }
    if (!customElements.get('kickside-automation-manager')) {
      customElements.define('kickside-automation-manager', ManagerEl)
    }

    const bindingEl = document.createElement('kickside-automation-binding-config')
    document.body.appendChild(bindingEl)
    expect(bindingEl.getAttribute('mode')).toBe('create')

    // Mounting Automations with the resulting mode renders createMode (no topbar chrome)
    g.__props__ = { mode: bindingEl.getAttribute('mode') }
    const wrapper = mount(Automations)
    await flushPromises()
    expect(wrapper.find('header.kx-topbar').exists()).toBe(false)
    wrapper.unmount()
    bindingEl.remove()

    const managerEl = document.createElement('kickside-automation-manager')
    document.body.appendChild(managerEl)
    expect(managerEl.getAttribute('mode')).toBeNull()
    managerEl.remove()
  })
})

describe('useAutomationData error surfacing', () => {
  it('surfaces 5xx errors from /api/v1/automations/types across reload()', async () => {
    const automations = ref([])
    const types = ref([])
    const loading = ref(false)
    const error = ref('')
    vi.mocked(api.get).mockImplementationOnce(async () => {
      throw { response: { status: 500, data: { error: 'types backend down' } } }
    })

    const data = useAutomationData({
      automations,
      types,
      loading,
      error,
      parentId: () => undefined,
      syncRealtimeSubscriptions: () => {},
    })
    await data.reload()
    expect(types.value).toEqual([])
    expect(error.value).toBe('types backend down')
  })
})

describe('automations path parameter encoding', () => {
  it('percent-encodes automation id and action method in POST and DELETE requests', async () => {
    const encodedId = 'ns:id/a?b#c'
    g.__api__ = {
      '/automations/types': {
        success: true,
        types: [
          { id: 't:1', title: 'Sample', actions: [{ name: 'pause' }, { name: 'run/now?v=1' }] },
        ],
      },
      '/api/v1/automations': {
        success: true,
        automations: [
          {
            id: encodedId,
            type: 't:1',
            title: 'Encoded row',
            public_state: { enabled: true, status: 'active' },
          },
        ],
      },
    }

    const wrapper = mount(Automations)
    await flushPromises()

    await wrapper.get('button[aria-label="More actions for Encoded row"]').trigger('click')
    await wrapper.get('[data-testid="action-run/now?v=1"]').trigger('click')
    await flushPromises()
    expect(api.post).toHaveBeenCalledWith(
      '/api/v1/automations/ns%3Aid%2Fa%3Fb%23c/actions/run%2Fnow%3Fv%3D1',
      {},
    )

    await wrapper.get('button[aria-label="More actions for Encoded row"]').trigger('click')
    await wrapper.get('[data-testid="action-delete"]').trigger('click')
    await flushPromises()
    await wrapper.get('[data-testid="automations-confirm-delete"]').trigger('click')
    await flushPromises()
    expect(api.delete).toHaveBeenCalledWith(
      '/api/v1/automations/ns%3Aid%2Fa%3Fb%23c',
      { data: {} },
    )
    wrapper.unmount()
  })
})
