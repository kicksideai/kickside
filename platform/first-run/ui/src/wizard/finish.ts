// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Enter workspace removes first-run. The checkpoint goes first while its route
// still exists; then Keeper uninstalls the package. Keeper's inventory decides
// the outcome, so a lost uninstall response still ends in the right state.
import type { keeperHub } from '@hub/keeper-hub.ts'

export interface FinishDeps {
  clearCheckpoint: () => Promise<void>
  uninstall: () => Promise<unknown>
  stillInstalled: () => Promise<boolean>
}

export class StillInstalledError extends Error {
  constructor(readonly cause?: unknown) {
    super('Setup could not remove itself.')
  }
}

export async function finishSetup(deps: FinishDeps): Promise<void> {
  await deps.clearCheckpoint()
  let uninstallError: unknown
  try {
    await deps.uninstall()
  } catch (cause) {
    uninstallError = cause
  }
  if (await deps.stillInstalled()) throw new StillInstalledError(uninstallError)
}

export function keeperFinishDeps(hub: ReturnType<typeof keeperHub>, component: string, clearCheckpoint: () => Promise<void>): FinishDeps {
  const key = component.toLowerCase()
  return {
    clearCheckpoint,
    uninstall: () => hub.uninstall({ component }),
    async stillInstalled() {
      const inventory = await hub.listDependencies({ component, includeEntries: false, includeMigrations: false })
      return (inventory.dependencies || []).some(dependency => String(dependency.component || '').toLowerCase() === key)
    },
  }
}
