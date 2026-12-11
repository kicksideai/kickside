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

function deps(fake: ReturnType<typeof hub>) {
  return keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run')
}

describe('enter workspace', () => {
  it('uninstalls first-run through Keeper and confirms it is gone', async () => {
    const fake = hub(false, async () => ({ success: true }))
    await finishSetup(deps(fake))
    expect(fake.uninstall).toHaveBeenCalledWith({ component: 'kickside/first-run' })
    expect(fake.listDependencies).toHaveBeenCalledWith(expect.objectContaining({ component: 'kickside/first-run' }))
    expect(fake.uninstall.mock.invocationCallOrder[0]).toBeLessThan(fake.listDependencies.mock.invocationCallOrder[0])
  })

  it('treats a lost uninstall response as success when Keeper no longer lists first-run', async () => {
    const fake = hub(false, async () => { throw new Error('Network Error') })
    await expect(finishSetup(deps(fake))).resolves.toBeUndefined()
  })

  it('reports that first-run remains so the owner can retry', async () => {
    const fake = hub(true, async () => { throw new Error('blocked') })
    await expect(finishSetup(deps(fake))).rejects.toBeInstanceOf(StillInstalledError)
  })
})
