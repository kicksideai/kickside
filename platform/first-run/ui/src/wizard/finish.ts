// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Enter workspace removes first-run through Keeper. Keeper's inventory decides
// the outcome, so a lost uninstall response still ends in the right state.
// While first-run remains the checkpoint stays, so a reload resumes from it;
// once Keeper confirms the removal the owner's checkpoint is cleared.
import type { keeperHub } from '@hub/keeper-hub.ts'

export interface FinishDeps {
  uninstall: () => Promise<unknown>
  stillInstalled: () => Promise<boolean>
  clearProgress: () => Promise<unknown>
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
  await deps.clearProgress()
}

// The owner's profile field that holds the checkpoint; clearing it through the
// profile API needs no first-run code, so it works after the removal.
export const CHECKPOINT_FIELD = { namespace: 'kickside.first-run', key: 'checkpoint' }

type ProfileWriter = { put: (url: string, body: unknown) => Promise<unknown> }

export function keeperFinishDeps(hub: ReturnType<typeof keeperHub>, component: string, profile: ProfileWriter): FinishDeps {
  const key = component.toLowerCase()
  return {
    clearProgress: () => profile.put('/api/v1/profile', { ...CHECKPOINT_FIELD, value: null }),
    uninstall: () => hub.uninstall({ component }),
    async stillInstalled() {
      const inventory = await hub.listDependencies({ component, includeEntries: false, includeMigrations: false })
      return (inventory.dependencies || []).some(dependency => String(dependency.component || '').toLowerCase() === key)
    },
  }
}
