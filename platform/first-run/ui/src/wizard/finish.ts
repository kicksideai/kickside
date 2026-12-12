// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Enter workspace removes first-run through Keeper. Keeper's inventory decides
// the outcome, so a lost uninstall response still ends in the right state.
import { ApiResponseError } from '../../../../ui/ui/src/apiMessage.ts'
import type { FactApi, FactResponse } from './facts.ts'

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
  post: <T = unknown>(url: string, body?: unknown) => Promise<FactResponse<T>>
}

export function keeperFinishDeps(api: KeeperApi, component: string): FinishDeps {
  return {
    async uninstall() {
      const response = await api.post<{ success?: boolean }>('/api/v1/keeper/hub/dependencies/uninstall', { component })
      if (response.data?.success === false) throw new ApiResponseError(response, 'Setup could not remove itself.')
    },
    async stillInstalled() {
      const response = await api.get<{ success?: boolean; dependencies?: { component?: unknown }[] }>(
        '/api/v1/keeper/hub/dependencies', { params: { component, entries: '0', migrations: '0', modules: '0' } })
      const { data } = response
      if (!data || data.success === false) throw new ApiResponseError(response, 'The installed modules could not be read.')
      return (data.dependencies || []).some(dependency => String(dependency.component || '').toLowerCase() === component.toLowerCase())
    },
  }
}
