// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import type { keeperHub } from '@hub/keeper-hub.ts'
import { finishSetup, keeperFinishDeps, StillInstalledError } from './finish.ts'

function hub(installedAfter: boolean, uninstall: () => Promise<unknown>) {
  return {
    uninstall: vi.fn(uninstall),
    listDependencies: vi.fn().mockResolvedValue({ dependencies: installedAfter ? [{ component: 'kickside/first-run' }] : [] }),
  }
}

describe('enter workspace', () => {
  it('clears the checkpoint, uninstalls first-run through Keeper and confirms it is gone', async () => {
    const order: string[] = []
    const fake = hub(false, async () => { order.push('uninstall'); return { success: true } })
    const deps = keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', async () => { order.push('clear') })
    await finishSetup(deps)
    expect(order).toEqual(['clear', 'uninstall'])
    expect(fake.uninstall).toHaveBeenCalledWith({ component: 'kickside/first-run' })
    expect(fake.listDependencies).toHaveBeenCalledWith(expect.objectContaining({ component: 'kickside/first-run' }))
  })

  it('treats a lost uninstall response as success when Keeper no longer lists first-run', async () => {
    const fake = hub(false, async () => { throw new Error('Network Error') })
    await expect(finishSetup(keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', async () => {}))).resolves.toBeUndefined()
  })

  it('reports that first-run remains so the owner can retry', async () => {
    const fake = hub(true, async () => { throw new Error('blocked') })
    const result = finishSetup(keeperFinishDeps(fake as unknown as ReturnType<typeof keeperHub>, 'kickside/first-run', async () => {}))
    await expect(result).rejects.toBeInstanceOf(StillInstalledError)
  })
})
