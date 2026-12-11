// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Enter workspace removes first-run through Keeper. Keeper's inventory decides
// the outcome, so a lost uninstall response still ends in the right state. The
// checkpoint stays as it is: while first-run remains, a reload resumes from it,
// and once first-run is gone nothing reads it.
import type { keeperHub } from '@hub/keeper-hub.ts'

export interface FinishDeps {
  uninstall: () => Promise<unknown>
  stillInstalled: () => Promise<boolean>
}

export class StillInstalledError extends Error {
  constructor(readonly cause?: unknown) {
    super('Setup could not remove itself.')
  }
}

export async function finishSetup(deps: FinishDeps): Promise<void> {
  let uninstallError: unknown
  try {
    await deps.uninstall()
  } catch (cause) {
    uninstallError = cause
  }
  if (await deps.stillInstalled()) throw new StillInstalledError(uninstallError)
}

export function keeperFinishDeps(hub: ReturnType<typeof keeperHub>, component: string): FinishDeps {
  const key = component.toLowerCase()
  return {
    uninstall: () => hub.uninstall({ component }),
    async stillInstalled() {
      const inventory = await hub.listDependencies({ component, includeEntries: false, includeMigrations: false })
      return (inventory.dependencies || []).some(dependency => String(dependency.component || '').toLowerCase() === key)
    },
  }
}
