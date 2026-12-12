// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { finishSetup } from '../../src/wizard/finish.ts'

function backend(open: boolean, finish: () => Promise<unknown>) {
  return {
    post: vi.fn(async (_url: string) => ({ data: await finish() })),
    get: vi.fn(async (_url: string) => ({ data: { open } })),
  }
}

describe('enter workspace', () => {
  it('asks the setup server to complete setup', async () => {
    const api = backend(false, async () => ({ success: true }))
    await finishSetup(api as never)
    expect(api.post).toHaveBeenCalledWith('/api/v1/first-run/finish')
    expect(api.get).not.toHaveBeenCalled()
  })

  it('accepts a lost response when setup is already closed', async () => {
    const api = backend(false, async () => { throw new Error('Network Error') })
    await expect(finishSetup(api as never)).resolves.toBeUndefined()
    expect(api.get).toHaveBeenCalledWith('/api/v1/first-run/setup')
  })

  it('reports the error when setup is still open', async () => {
    const api = backend(true, async () => { throw new Error('Network Error') })
    await expect(finishSetup(api as never)).rejects.toThrow('Network Error')
  })
})
