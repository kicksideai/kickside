// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { KeeperHubError, type Api } from '@hub/keeper-hub.ts'
import { pendingRequiredSetups, REQUIRED_SETUP_TYPE } from '../../src/instruments/requiredSetups.ts'

function registry(pages: string[][]): Api {
  const get = vi.fn(async (_url: string, config?: { params?: Record<string, unknown> }) => {
    const page = Number(config?.params?.offset || 0) / 100
    return { data: { entries: (pages[page] || []).map(id => ({ id })), has_more: page < pages.length - 1 } }
  })
  return { get, post: vi.fn(), delete: vi.fn() } as unknown as Api
}

describe('required setup of installed modules', () => {
  it('lists every installed descriptor through Keeper and keeps the ones the Hub reports not ready', async () => {
    const api = registry([['a.mod:setup'], ['b.mod:setup', 'c.mod:setup']])
    const hub = {
      requiredSetupStatus: vi.fn(async (descriptor: string) => {
        if (descriptor === 'a.mod:setup') return { success: true, descriptor, contract: 'x', ready: true, status: 'ready' }
        if (descriptor === 'b.mod:setup') return { success: true, descriptor, contract: 'x', ready: false, status: 'pending', title: 'Connect B' }
        throw new KeeperHubError('SETUP_STATUS_UNAVAILABLE', 'status unavailable', 500)
      }),
    }
    expect(await pendingRequiredSetups(api, hub)).toEqual([
      { descriptor: 'b.mod:setup', title: 'Connect B' },
      { descriptor: 'c.mod:setup', title: 'c.mod:setup' },
    ])
    expect(api.get).toHaveBeenCalledWith('/api/v1/keeper/registry/entries', {
      params: { kind: 'registry.entry', 'meta.type': REQUIRED_SETUP_TYPE, limit: 100, offset: 100 },
    })
  })

  it('fails the read when the Hub cannot be reached', async () => {
    const hub = { requiredSetupStatus: vi.fn().mockRejectedValue(new KeeperHubError('NETWORK', 'Network Error')) }
    await expect(pendingRequiredSetups(registry([['a.mod:setup']]), hub)).rejects.toThrow('Network Error')
  })
})
