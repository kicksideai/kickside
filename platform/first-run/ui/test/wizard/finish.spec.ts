// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import type { keeperHub } from '@hub/keeper-hub.ts'
import { finishSetup, keeperFinishDeps, StillInstalledError } from '../../src/wizard/finish.ts'

function hub(installedAfter: boolean, uninstall: () => Promise<unknown>) {
  return {
    uninstall: vi.fn(uninstall),
    listDependencies: vi.fn().mockResolvedValue({ dependencies: installedAfter ? [{ component: 'kickside/first-run' }] : [] }),
  }
}

function profile() {
  return { put: vi.fn().mockResolvedValue({ data: { success: true } }) }
}

describe('enter workspace', () => {
  it('uninstalls first-run through Keeper, confirms it is gone, then clears the checkpoint', async () => {
    const fake = hub(false, async () => ({ success: true }))
    const writer = profile()
    await finishSetup(keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', writer))
    expect(fake.uninstall).toHaveBeenCalledWith({ component: 'kickside/first-run' })
    expect(fake.listDependencies).toHaveBeenCalledWith(expect.objectContaining({ component: 'kickside/first-run' }))
    expect(writer.put).toHaveBeenCalledWith('/api/v1/profile', { namespace: 'kickside.first-run', key: 'checkpoint', value: null })
    expect(fake.listDependencies.mock.invocationCallOrder[0]).toBeLessThan(writer.put.mock.invocationCallOrder[0])
  })

  it('treats a lost uninstall response as success when Keeper no longer lists first-run', async () => {
    const fake = hub(false, async () => { throw new Error('Network Error') })
    await expect(finishSetup(keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', profile()))).resolves.toBeUndefined()
  })

  it('reports that first-run remains so the owner can retry', async () => {
    const fake = hub(true, async () => { throw new Error('blocked') })
    const writer = profile()
    const result = finishSetup(keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', writer))
    await expect(result).rejects.toBeInstanceOf(StillInstalledError)
    expect(writer.put).not.toHaveBeenCalled()
  })
})
