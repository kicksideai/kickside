// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  mcpUrl: 'https://workspace.example/api/public/mcp',
}))

const api = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  api,
  host: {
    toast: vi.fn(),
    confirm: vi.fn(async () => true),
  },
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (load: () => unknown) => { void load() },
}))

vi.mock('@iconify/vue', () => ({
  Icon: { props: ['icon'], template: '<span aria-hidden="true" />' },
}))

import Mcp from './mcp.vue'

const BUTTON_STUB = {
  props: ['label', 'disabled', 'loading', 'ariaLabel', 'title'],
  emits: ['click'],
  template: '<button type="button" :disabled="disabled || loading" :aria-label="ariaLabel" @click="$emit(\'click\')">{{ label }}<slot name="icon" :class="\'\'" /></button>',
}

const DIALOG_STUB = {
  props: ['visible'],
  template: '<div v-if="visible" class="kx-dialog"><slot name="header" /><slot /><slot name="footer" /></div>',
}

async function mountMcp(mcpUrl: string) {
  state.mcpUrl = mcpUrl
  const wrapper = mount(Mcp, {
    global: {
      stubs: {
        Button: BUTTON_STUB,
        Dialog: DIALOG_STUB,
        'wc-agent-trait-picker': true,
      },
    },
  })
  await flushPromises()
  return wrapper
}

describe('MCP endpoint guidance', () => {
  beforeEach(() => {
    api.get.mockReset()
    api.post.mockReset()
    api.get.mockImplementation(async (url: string) => {
      if (url === '/api/v1/mcp/credentials') {
        return { data: { success: true, credentials: [], mcp_url: state.mcpUrl } }
      }
      if (url.startsWith('/api/v1/mcp/components')) {
        return { data: { success: true, components: [] } }
      }
      return { data: { success: true } }
    })
    api.post.mockImplementation(async (url: string, body: { label?: string }) => {
      if (url === '/api/v1/mcp/credentials') {
        return {
          data: {
            success: true,
            credential: {
              credential_id: 'cred-1',
              label: body.label || 'local-agent',
              token: 'tok-123',
              token_prefix: 'tok-',
              mcp_url: state.mcpUrl,
            },
          },
        }
      }
      return { data: { success: true } }
    })
  })

  it.each([
    'http://localhost:8080/api/public/mcp',
    'http://LOCALHOST:8080/api/public/mcp',
    'http://127.0.0.1:8080/api/public/mcp',
    'http://[::1]:8080/api/public/mcp',
    'https://localhost/api/public/mcp',
  ])('explains cloud connector reachability and local clients for %s', async (url) => {
    const wrapper = await mountMcp(url)
    const hint = wrapper.get('.kx-connect-hint').text()
    expect(hint).toContain('claude.ai')
    expect(hint).toContain('Claude Desktop connectors')
    expect(hint).toContain('public HTTPS address')
    expect(hint).toContain('Claude Code')
    expect(hint).toContain('Cursor')
    expect(hint).not.toContain('Add custom connector')
  })

  it.each([
    'https://workspace.example/api/public/mcp',
    'https://localhost.example/api/public/mcp',
  ])('keeps the claude.ai custom connector instruction for public endpoint %s', async (url) => {
    const wrapper = await mountMcp(url)
    expect(wrapper.get('.kx-connect-hint').text()).toBe(
      'Claude (claude.ai): Settings → Connectors → Add custom connector → paste this URL — sign-in happens here via OAuth, no token needed. Tokens below are for clients without OAuth.',
    )
  })

  it('shows local endpoint guidance after minting a credential for a loopback address', async () => {
    const wrapper = await mountMcp('http://127.0.0.1:8080/api/public/mcp')
    await wrapper.get('header button').trigger('click')
    await flushPromises()
    await wrapper.get('.kx-dialog input.kx-input').setValue('local-agent')
    const createBtn = wrapper.findAll('.kx-dialog button').find(b => b.text().includes('Create credential'))
    expect(createBtn).toBeDefined()
    await createBtn!.trigger('click')
    await flushPromises()

    const dialogText = wrapper.get('.kx-dialog').text()
    expect(dialogText).toContain('local MCP endpoint')
    expect(dialogText).not.toContain('public MCP endpoint')
    const note = wrapper.get('.kx-connect-note').text()
    expect(note).toContain('claude.ai')
    expect(note).toContain('Claude Desktop connectors')
    expect(note).toContain('public HTTPS address')
    expect(note).toContain('Claude Code')
    expect(note).toContain('Cursor')
    expect(note).not.toContain('custom connector')
  })

  it('keeps the OAuth custom connector note after minting a credential for a public address', async () => {
    const wrapper = await mountMcp('https://workspace.example/api/public/mcp')
    await wrapper.get('header button').trigger('click')
    await flushPromises()
    await wrapper.get('.kx-dialog input.kx-input').setValue('cloud-agent')
    const createBtn = wrapper.findAll('.kx-dialog button').find(b => b.text().includes('Create credential'))
    expect(createBtn).toBeDefined()
    await createBtn!.trigger('click')
    await flushPromises()

    expect(wrapper.get('.kx-dialog').text()).toContain('public MCP endpoint')
    expect(wrapper.get('.kx-connect-note').text()).toBe(
      "Connecting from Claude (claude.ai)? You don't need this token — add the endpoint URL as a custom connector and approve the OAuth consent instead.",
    )
    const pres = wrapper.findAll('.kx-dialog pre').map(node => node.text())
    const vscodePre = pres.find(text => text.includes('"servers"'))
    expect(vscodePre).toBeDefined()
    const parsed = JSON.parse(vscodePre!)
    expect(parsed.servers.kickside).toEqual({
      type: 'http',
      url: 'https://workspace.example/api/public/mcp',
      headers: { Authorization: 'Bearer tok-123' },
    })
  })
})
