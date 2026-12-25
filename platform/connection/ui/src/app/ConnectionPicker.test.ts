// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { loadByTagName } from '@wippy-fe/proxy'
import ConnectionPicker from './ConnectionPicker.vue'
import Connections from './connections.vue'

describe('connection provider selection', () => {
  it('preserves the custom setup and entered values when reselecting the current tile', async () => {
    const view = mount(ConnectionPicker, { props: { providers: [
      { provider: 'slack', title: 'Slack' },
      { provider: 'mcp-client', title: 'Remote MCP', create_ui_id: 'test-mcp-setup' },
    ] } })
    await flushPromises()
    await view.get('[data-provider-key="slack"]').trigger('click')
    await view.get('[data-provider-key="mcp-client"]').trigger('click')
    await flushPromises()
    const setup = view.get('.kx-engine-host').element.firstElementChild!
    const input = document.createElement('input')
    input.value = 'https://example.com/mcp'
    setup.appendChild(input)
    const mounts = vi.mocked(loadByTagName).mock.calls.length
    await view.get('[data-provider-key="mcp-client"]').trigger('click')
    await flushPromises()
    expect(view.get('.kx-engine-host').element.firstElementChild).toBe(setup)
    expect(input.value).toBe('https://example.com/mcp')
    expect(vi.mocked(loadByTagName).mock.calls.length).toBe(mounts)
    await view.get('[data-provider-key="slack"]').trigger('click')
    expect(setup.isConnected).toBe(false)
    view.unmount()
  })
})

describe('Remote MCP reconnect identity', () => {
  it('passes the existing non-OAuth connection identity to its setup component', async () => {
    ;(globalThis as any).__api__ = {
      '/api/v1/connections?': {
        success: true,
        connections: [{
          component_id: 'mcp-existing', name: 'Remote service', provider: 'mcp_remote', oauth: false,
          connection_state: 'needs_reauth', can_edit: true,
        }],
      },
      '/api/v1/oauth/providers/discover': { success: true, providers: [] },
      '/api/v1/connections/providers/discover': { success: true, providers: [{ provider: 'mcp_remote', title: 'Remote MCP', create_ui_id: 'test-mcp-setup' }] },
    }
    const view = mount(Connections)
    await flushPromises()
    await view.get('[aria-label="Reconnect Remote service"]').trigger('click')
    await flushPromises()
    const setup = view.get('.kx-engine-host').element.firstElementChild!
    expect(setup.getAttribute('component-id')).toBe('mcp-existing')
    expect(view.getComponent(ConnectionPicker).props('reauth')).toEqual({ componentId: 'mcp-existing', name: 'Remote service' })
    view.unmount()
  })
})

describe('generic credential_schema UX', () => {
  it('initializes defaults, collapses advanced fields, tracks customized count, and auto-expands on validation error', async () => {
    const k8sProvider = {
      provider: 'kubernetes_previews',
      impl_id: 'local.preview:k8s',
      title: 'Kubernetes cluster',
      icon: 'tabler:brand-kubernetes',
      group: 'Infrastructure',
      credential_schema: {
        submit_label: 'Connect cluster',
        fields: [
          { key: 'api_url', label: 'Cluster API URL', type: 'url' as const, required: true, placeholder: 'https://k8s.example.com:6443' },
          { key: 'token', label: 'Service account token', type: 'password' as const, required: true },
          { key: 'ca', label: 'CA certificate (PEM)', type: 'text' as const, required: false },
          { key: 'namespace', label: 'Namespace', type: 'text' as const, advanced: true, default: 'default' },
          { key: 'timeout_seconds', label: 'Request timeout (s)', type: 'number' as const, advanced: true, default: 30 },
          { key: 'verify_tls', label: 'Verify TLS', type: 'checkbox' as const, advanced: true, default: true },
          { key: 'required_adv', label: 'Cluster ID', type: 'text' as const, advanced: true, required: true },
        ],
      },
    }

    const view = mount(ConnectionPicker, { props: { providers: [k8sProvider], provider: 'kubernetes_previews' } })
    await flushPromises()

    // Multiline textarea for CA certificate
    expect(view.find('[data-field-key="ca"] textarea').exists()).toBe(true)

    // Password reveal toggle flips input type and aria-pressed
    const pwInput = view.get('[data-field-key="token"] input')
    const pwToggle = view.get('[data-field-key="token"] button.kx-pw-toggle')
    expect(pwInput.attributes('type')).toBe('password')
    expect(pwToggle.attributes('aria-pressed')).toBe('false')
    await pwToggle.trigger('click')
    expect(pwInput.attributes('type')).toBe('text')
    expect(pwToggle.attributes('aria-pressed')).toBe('true')

    // Advanced settings collapsed by default with count
    const advToggle = view.get('.kx-adv-toggle')
    expect(advToggle.attributes('aria-expanded')).toBe('false')
    expect(advToggle.text()).toContain('4 options')
    expect(advToggle.text()).not.toContain('customized')
    expect((view.get('.kx-adv-body').element as HTMLElement).style.display).toBe('none')

    // Defaults initialized cleanly
    expect((view.get('[data-field-key="namespace"] input').element as HTMLInputElement).value).toBe('default')
    expect((view.get('[data-field-key="timeout_seconds"] input').element as HTMLInputElement).value).toBe('30')
    expect((view.get('[data-field-key="verify_tls"] input').element as HTMLInputElement).checked).toBe(true)

    // Modifying an advanced field increments customized count
    await view.get('[data-field-key="namespace"] input').setValue('previews')
    expect(advToggle.text()).toContain('1 customized')

    // Fill primary required fields, leave required_adv empty -> auto-expands Advanced settings
    await view.get('[data-field-key="api_url"] input').setValue('https://k8s.example.com:6443')
    await view.get('[data-field-key="token"] input').setValue('tok-123')
    await view.get('[data-connect]').trigger('click')
    await flushPromises()
    expect(advToggle.attributes('aria-expanded')).toBe('true')
    expect(view.get('.kx-err').text()).toContain('Cluster ID is required')
    expect(view.get('[data-field-key="required_adv"] input').attributes('aria-invalid')).toBe('true')

    view.unmount()
  })

  it('evaluates required_if and visible_if rules dynamically', async () => {
    const provider = {
      provider: 'atlassian_generic',
      impl_id: 'kickside.atlassian.connection:atlassian_connection',
      title: 'Atlassian',
      credential_schema: {
        fields: [
          {
            key: 'deployment',
            label: 'Deployment',
            type: 'select' as const,
            required: true,
            default: 'cloud',
            options: [{ label: 'Cloud', value: 'cloud' }, { label: 'Server', value: 'server' }],
          },
          {
            key: 'email',
            label: 'Account email',
            type: 'email' as const,
            required_if: { key: 'deployment', equals: 'cloud' },
            visible_if: { key: 'deployment', equals: 'cloud' },
          },
          {
            key: 'pat',
            label: 'Personal access token',
            type: 'password' as const,
            required_if: { key: 'deployment', equals: 'server' },
            visible_if: { key: 'deployment', equals: 'server' },
          },
        ],
      },
    }

    const view = mount(ConnectionPicker, { props: { providers: [provider], provider: 'atlassian_generic' } })
    await flushPromises()

    expect(view.find('[data-field-key="email"]').exists()).toBe(true)
    expect(view.find('[data-field-key="pat"]').exists()).toBe(false)
    await view.get('[data-connect]').trigger('click')
    await flushPromises()
    expect(view.get('.kx-err').text()).toContain('Account email is required')

    view.unmount()
  })
})

describe('unified non-OAuth Edit connection dialog', () => {
  it('removes the redundant key button and opens the unified Edit dialog with name + credentials', async () => {
    const putCalls: Array<{ url: string; body: unknown }> = []
    ;(globalThis as any).__api__ = {
      '/api/v1/connections?': {
        success: true,
        connections: [{
          component_id: 'cluster-1', name: 'Shared cluster runtimes', provider: 'kubernetes_previews',
          oauth: false, connection_state: 'connected', can_edit: true,
        }],
      },
      '/api/v1/connections/cluster-1': {
        success: true,
        context_revision: 7,
        secret_fields: [{ path: ['token'], type: 'string' }],
        secrets: { token: { set: true } },
      },
      '/api/v1/oauth/providers/discover': { success: true, providers: [] },
      '/api/v1/connections/providers/discover': {
        success: true,
        providers: [{
          provider: 'kubernetes_previews',
          title: 'Kubernetes cluster',
          icon: 'tabler:brand-kubernetes',
          credential_schema: {
            fields: [
              { key: 'api_url', label: 'Cluster API URL', type: 'url' },
              { key: 'token', label: 'Service account token', type: 'password' },
            ],
          },
        }],
      },
    }
    const { api } = await import('@wippy-fe/proxy')
    const putSpy = vi.spyOn(api, 'put').mockImplementation(async (url: string, body: unknown) => {
      putCalls.push({ url, body })
      return { data: { success: true } } as never
    })

    const view = mount(Connections)
    await flushPromises()

    // No redundant Credentials key button or Reconnect button on credential_schema connections
    expect(view.find('button[aria-label^="Credentials "]').exists()).toBe(false)
    expect(view.find('button[aria-label="Reconnect Shared cluster runtimes"]').exists()).toBe(false)
    const editBtn = view.get('button[aria-label="Edit Shared cluster runtimes"]')
    await editBtn.trigger('click')
    await flushPromises()

    // Single-pane unified dialog shows provider label, editable name, and Configured credential card (no <fieldset> radios)
    expect(view.find('fieldset').exists()).toBe(false)
    expect(view.find('input[type="radio"]').exists()).toBe(false)
    expect(view.text()).toContain('Edit Shared cluster runtimes')
    expect(view.text()).toContain('Service account token')
    expect(view.text()).toContain('Configured')

    await view.get('input[aria-label="Connection name"]').setValue('Production cluster')
    await view.get('button[aria-label="Replace Service account token"]').trigger('click')
    await view.get('input[aria-label="Replace token"]').setValue('new-k8s-token')
    await view.get('button[data-action="save-connection"]').trigger('click')
    await flushPromises()

    expect(putCalls).toEqual([{
      url: '/api/v1/connections/cluster-1',
      body: {
        name: 'Production cluster',
        secrets: [{ path: ['token'], value: 'new-k8s-token' }],
        expected_revision: 7,
      },
    }])
    putSpy.mockRestore()
    view.unmount()
  })
})
