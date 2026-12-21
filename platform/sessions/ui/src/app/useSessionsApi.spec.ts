// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The agent list behind the chat empty state, grouped as the host's own agent
 * picker groups it. An agent without a start token cannot start a chat, so it
 * must never reach the picker, and an agent in no group must not be lost.
 */
import { beforeEach, describe, expect, it } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { useSessionsApi } from './useSessionsApi.ts'

beforeEach(() => {
  ;(globalThis as any).__api__ = {}
})

const writer = { name: 'writer', title: 'Writer', start_token: 'agent:writer' }
const analyst = { name: 'analyst', title: 'Analyst', start_token: 'agent:analyst' }

async function sidebarAgents() {
  return (await useSessionsApi().chatAgents('sidebar')).groups
}

describe('chatAgents', () => {
  it('keeps the API groups and their order', async () => {
    ;(globalThis as any).__api__ = {
      '/agents/list': {
        success: true,
        agents: [writer, analyst],
        grouped: [{ title: 'Writing', agents: [writer] }, { title: 'Analysis', agents: [analyst] }],
      },
    }

    const groups = await sidebarAgents()

    expect(groups).toEqual([{ title: 'Writing', agents: [writer] }, { title: 'Analysis', agents: [analyst] }])
    expect(api.get).toHaveBeenLastCalledWith('/api/v1/agents/list?surface=sidebar')
  })

  it('drops agents that cannot start a chat, and groups left empty', async () => {
    ;(globalThis as any).__api__ = {
      '/agents/list': {
        success: true,
        agents: [writer],
        grouped: [
          { title: 'Writing', agents: [writer, { name: 'no-token', title: 'No token' }, { name: 'blank', title: 'Blank', start_token: '' }] },
          { title: 'Broken', agents: [{ title: 'No name', start_token: 'agent:orphan' }] },
        ],
      },
    }

    await expect(sidebarAgents()).resolves.toEqual([{ title: 'Writing', agents: [writer] }])
  })

  it('lists an agent that is in no group last, under Other', async () => {
    ;(globalThis as any).__api__ = {
      '/agents/list': { success: true, agents: [writer, analyst], grouped: [{ title: 'Writing', agents: [writer] }] },
    }

    await expect(sidebarAgents()).resolves.toEqual([
      { title: 'Writing', agents: [writer] },
      { title: 'Other', agents: [analyst] },
    ])
  })

  it('lists the agents unlabeled when the API sends no groups', async () => {
    ;(globalThis as any).__api__ = { '/agents/list': { success: true, agents: [writer, analyst] } }

    await expect(sidebarAgents()).resolves.toEqual([{ title: '', agents: [writer, analyst] }])
  })

  it('returns no groups when the response has no agents', async () => {
    ;(globalThis as any).__api__ = { '/agents/list': { success: true } }

    await expect(sidebarAgents()).resolves.toEqual([])
  })

  it('throws the server message when the call is not successful', async () => {
    ;(globalThis as any).__api__ = { '/agents/list': { success: false, error: 'Not allowed' } }

    await expect(sidebarAgents()).rejects.toThrow('Not allowed')
  })

  it('throws a generic message when the server gives none', async () => {
    ;(globalThis as any).__api__ = { '/agents/list': { success: false } }

    await expect(sidebarAgents()).rejects.toThrow('Failed to load agents')
  })
})
