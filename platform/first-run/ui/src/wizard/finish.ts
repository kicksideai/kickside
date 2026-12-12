// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Enter workspace removes first-run through Keeper. Keeper's inventory decides
// the outcome, so a lost uninstall response still ends in the right state.
import type { FactApi } from './facts.ts'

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

interface KeeperApi extends FactApi {
  post: <T = unknown>(url: string, body?: unknown) => Promise<{ data: T }>
}

export function keeperFinishDeps(api: KeeperApi, component: string): FinishDeps {
  return {
    async uninstall() {
      const { data } = await api.post<{ success?: boolean; error?: string }>('/api/v1/keeper/hub/dependencies/uninstall', { component })
      if (data?.success === false) throw new Error(data.error || 'Setup could not remove itself.')
    },
    async stillInstalled() {
      const { data } = await api.get<{ success?: boolean; error?: string; dependencies?: { component?: unknown }[] }>(
        '/api/v1/keeper/hub/dependencies', { params: { component, entries: '0', migrations: '0', modules: '0' } })
      if (!data || data.success === false) throw new Error(data?.error || 'The installed modules could not be read.')
      return (data.dependencies || []).some(dependency => String(dependency.component || '').toLowerCase() === component.toLowerCase())
    },
  }
}
