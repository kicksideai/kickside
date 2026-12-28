// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const api = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  api,
  host: { handleError: vi.fn() },
}))

import { deleteCredential, updateCredential } from './api'

describe('mcp api path encoding', () => {
  beforeEach(() => {
    api.patch.mockReset()
    api.delete.mockReset()
  })

  it('percent-encodes credential ids in PATCH and DELETE requests', async () => {
    const id = 'ns:id/a?b#c'
    const encoded = 'ns%3Aid%2Fa%3Fb%23c'
    api.patch.mockResolvedValueOnce({ data: { success: true } })
    api.delete.mockResolvedValueOnce({ data: { success: true } })

    await updateCredential(id, { label: 'Renamed' })
    expect(api.patch).toHaveBeenCalledWith(`/api/v1/mcp/credentials/${encoded}`, { label: 'Renamed' })

    await deleteCredential(id)
    expect(api.delete).toHaveBeenCalledWith(`/api/v1/mcp/credentials/${encoded}`)
  })
})
