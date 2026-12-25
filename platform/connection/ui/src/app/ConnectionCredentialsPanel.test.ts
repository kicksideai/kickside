// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import ConnectionCredentialsPanel from './ConnectionCredentialsPanel.vue'

vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => ({ value: {} }), useEvents: () => vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), put: vi.fn() } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const options = {
  props: {
    componentId: 'example-connection',
    standalone: true,
    schemaFields: [{ key: 'api_key', label: 'API key', type: 'password' as const }],
  },
  global: {
    plugins: [PrimeVuePlugin],
    stubs: {
      Button: { props: ['label', 'disabled'], template: '<button :disabled="disabled">{{ label }}</button>' },
    },
  },
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(api.get).mockResolvedValue({
    data: {
      success: true,
      context_revision: 4,
      secret_fields: [{ path: ['api_key'], type: 'string' }, { path: ['secondary_secret'], type: 'string' }],
      secrets: { api_key: { set: true }, secondary_secret: { set: false } },
    },
  } as never)
  vi.mocked(api.put).mockResolvedValue({ data: { success: true } } as never)
})

describe('ConnectionCredentialsPanel', () => {
  it('shows Configured / Not set pills, uses schema labels, and leaves replacement inputs empty', async () => {
    const wrapper = mount(ConnectionCredentialsPanel, options)
    await flushPromises()
    const apiRow = wrapper.get('[data-secret-key="api_key"]')
    const unusedRow = wrapper.get('[data-secret-key="secondary_secret"]')
    expect(apiRow.text()).toContain('API key')
    expect(apiRow.text()).toContain('Configured')
    expect(unusedRow.text()).toContain('Secondary secret')
    expect(unusedRow.text()).toContain('Not set')
    expect(unusedRow.find('button[aria-label^="Clear"]').exists()).toBe(false)

    await apiRow.get('button[aria-label="Replace API key"]').trigger('click')
    const pw = apiRow.get('input[type="password"]')
    expect((pw.element as HTMLInputElement).value).toBe('')
    expect(wrapper.html()).not.toContain('stored-secret-sentinel')

    await apiRow.get('button.kx-pw-toggle').trigger('click')
    expect(apiRow.get('input[type="text"]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('sends only an explicit clear and the original revision', async () => {
    const saved = vi.fn()
    const wrapper = mount(ConnectionCredentialsPanel, { ...options, props: { ...options.props, onSaved: saved } })
    await flushPromises()
    await wrapper.get('button[aria-label="Clear API key"]').trigger('click')
    expect(wrapper.text()).toContain('Will be cleared')
    await wrapper.get('button[data-action="save-secrets"]').trigger('click')
    await flushPromises()
    expect(api.put).toHaveBeenCalledWith('/api/v1/connections/example-connection', {
      secrets: [{ path: ['api_key'], clear: true }],
      expected_revision: 4,
    })
    expect(saved).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('sends a replacement as a new write and clears the input after saving', async () => {
    const wrapper = mount(ConnectionCredentialsPanel, options)
    await flushPromises()
    await wrapper.get('button[aria-label="Replace API key"]').trigger('click')
    await wrapper.get('input[type="password"]').setValue('replacement-sentinel')
    await wrapper.get('button[data-action="save-secrets"]').trigger('click')
    await flushPromises()
    expect(api.put).toHaveBeenCalledWith('/api/v1/connections/example-connection', {
      secrets: [{ path: ['api_key'], value: 'replacement-sentinel' }],
      expected_revision: 4,
    })
    expect(wrapper.find('input[type="password"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('refuses malformed presence without rendering the returned value', async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: {
        success: true,
        context_revision: 4,
        secret_fields: [{ path: ['api_key'], type: 'string' }],
        secrets: { api_key: 'stored-secret-sentinel' },
      },
    } as never)
    const wrapper = mount(ConnectionCredentialsPanel, options)
    await flushPromises()
    expect(wrapper.text()).toContain('Credential presence is unavailable')
    expect(wrapper.html()).not.toContain('stored-secret-sentinel')
    wrapper.unmount()
  })
})
