// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { handleModelCapabilityRequest } from '../../src/instruments/modelCapabilities.ts'

describe('model capability requests', () => {
  it('answers each capability from the Models discovery read', async () => {
    const get = vi.fn(async (_url: string, config?: { params?: Record<string, string> }) =>
      ({ data: { count: config?.params?.capability === 'vision' ? 2 : 0 } }))
    const respond = vi.fn()
    const accept = vi.fn()
    await handleModelCapabilityRequest({ get }, { capabilities: ['vision', 'audio', 'bad name'], accept, respond })
    expect(accept).toHaveBeenCalled()
    expect(get).toHaveBeenCalledWith('/api/v1/models/list', { params: { capability: 'vision' }, signal: undefined })
    expect(respond).toHaveBeenCalledWith({ vision: true, audio: false })
  })

  it('reports a capability as unavailable when the read fails', async () => {
    const respond = vi.fn()
    await handleModelCapabilityRequest({ get: vi.fn().mockRejectedValue(new Error('offline')) }, { capabilities: ['vision'], respond })
    expect(respond).toHaveBeenCalledWith({ vision: false })
  })
})
