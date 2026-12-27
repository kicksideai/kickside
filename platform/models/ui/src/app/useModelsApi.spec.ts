// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { useModelsApi } from './useModelsApi'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

describe('provider connection diagnostics', () => {
  beforeEach(() => vi.resetAllMocks())

  it('preserves the failure message while reloading the stored profile status', async () => {
    const message = 'connection test failed (RateLimited, retryable=true, HTTP 429)'
    const profile = { id: 'test-profile', status: 'unhealthy', message }
    vi.mocked(api.post).mockRejectedValue({ response: { data: {
      success: false, error: message,
      diagnostics: { kind: 'RateLimited', retryable: true, status_code: 429 },
    } } })
    vi.mocked(api.get).mockResolvedValue({ data: { profiles: [profile] } } as any)
    const store = useModelsApi()
    expect(await store.testProfile(profile.id)).toEqual({ ok: false, message })
    expect(store.profiles.value).toEqual([profile])
    expect(store.error.value).toBe(message)
    expect(api.get).toHaveBeenCalledWith('/api/v1/models/admin')
  })

  it('surfaces 5xx errors from loadClasses instead of silently collapsing to empty', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/api/v1/models/classes') {
        throw { response: { status: 500, data: { error: 'class catalog failed' } } }
      }
      return { data: { success: true, ready: true } } as any
    })
    const store = useModelsApi()
    await store.loadClasses()
    expect(store.classes.value).toEqual([])
    expect(store.error.value).toBe('class catalog failed')
  })
})
