// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { finishSetup, keeperFinishDeps, StillInstalledError } from '../../src/wizard/finish.ts'

const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'
const UNINSTALL = '/api/v1/keeper/hub/dependencies/uninstall'

function keeper(installedAfter: boolean, uninstall: () => Promise<unknown>) {
  return {
    post: vi.fn(async (_url: string, _body?: unknown) => ({ data: await uninstall() })),
    get: vi.fn(async (_url: string, _config?: { params?: Record<string, unknown> }) => ({
      data: { success: true, dependencies: installedAfter ? [{ component: 'kickside/first-run' }] : [] },
    })),
  }
}

function deps(fake: ReturnType<typeof keeper>) {
  return keeperFinishDeps(fake as never, 'kickside/first-run')
}

describe('enter workspace', () => {
  it('uninstalls first-run through Keeper and confirms it is gone', async () => {
    const fake = keeper(false, async () => ({ success: true }))
    await finishSetup(deps(fake))
    expect(fake.post).toHaveBeenCalledWith(UNINSTALL, { component: 'kickside/first-run' })
    expect(fake.get).toHaveBeenCalledWith(DEPENDENCIES, { params: expect.objectContaining({ component: 'kickside/first-run' }) })
    expect(fake.post.mock.invocationCallOrder[0]).toBeLessThan(fake.get.mock.invocationCallOrder[0])
  })

  it('treats a lost uninstall response as success when Keeper no longer lists first-run', async () => {
    const fake = keeper(false, async () => { throw new Error('Network Error') })
    await expect(finishSetup(deps(fake))).resolves.toBeUndefined()
  })

  it('reports that first-run remains so the owner can retry', async () => {
    const fake = keeper(true, async () => { throw new Error('blocked') })
    await expect(finishSetup(deps(fake))).rejects.toBeInstanceOf(StillInstalledError)
  })
})
