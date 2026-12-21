// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  serverUrl: 'https://workspace.example/mcp',
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: vi.fn(async (url: string) => {
      if (url === '/api/v1/keeper/mcp/scopes') {
        return { data: { config: { url: state.serverUrl } } }
      }
      return { data: {} }
    }),
    post: vi.fn(async (url: string) => {
      if (url === '/api/v1/keeper/mcp/tokens') {
        return { data: { success: true, token: { token: 'token-1' } } }
      }
      return { data: {} }
    }),
  },
}))

vi.mock('@iconify/vue', () => ({
  Icon: { props: ['icon'], template: '<span aria-hidden="true" />' },
}))

import AgentStep from '../../src/steps/AgentStep.vue'

async function issueWithUrl(url: string) {
  state.serverUrl = url
  const wrapper = mount(AgentStep, {
    props: { workspaceName: 'Test', existingTokens: 0 },
  })
  await wrapper.get('[data-primary]').trigger('click')
  await flushPromises()
  return wrapper
}

describe('AgentStep local address guidance', () => {
  beforeEach(() => {
    state.serverUrl = 'https://workspace.example/mcp'
  })

  it.each([
    'http://localhost:8080/mcp',
    'http://127.0.0.1:8080/mcp',
    'http://[::1]:8080/mcp',
  ])('explains cloud connector reachability and local clients for %s', async (url) => {
    const wrapper = await issueWithUrl(url)
    const alert = wrapper.findAll('.fr-alert').map(node => node.text()).join('\n')
    expect(alert).toContain('claude.ai')
    expect(alert).toContain('Claude Desktop connectors')
    expect(alert).toContain('public HTTPS address')
    expect(alert).toContain('Claude Code')
    expect(alert).toContain('Cursor')
  })

  it.each([
    'https://workspace.example/mcp',
    'https://localhost.example/mcp',
  ])('omits the local address notice for public endpoint %s', async (url) => {
    const wrapper = await issueWithUrl(url)
    expect(wrapper.text()).not.toContain('call from the internet')
  })
})
