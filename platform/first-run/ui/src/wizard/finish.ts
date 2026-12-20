// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { api as hostApi } from '@wippy-fe/proxy'

type SetupApi = Pick<typeof hostApi, 'get' | 'post'>
const FIRST_RUN = 'kickside/first-run'
const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'

type FinishResult =
  | { success: true; outcome: 'completed' | 'already_closed' }
  | { success: false; error: string }

interface UninstallReply {
  success?: boolean
  error?: string
  code?: string
  details?: { apply_error?: { code?: string; message?: string } }
}

interface Inventory {
  success?: boolean
  error?: string
  dependencies?: { component?: unknown; installed?: boolean }[]
  modules?: { name?: unknown; installed?: boolean }[]
}

// Whether Keeper's inventory still reports first-run installed. A read that
// fails rejects: an unreadable inventory is never an uninstalled module.
async function stillInstalled(api: SetupApi): Promise<boolean> {
  const { data } = await api.get<Inventory>(DEPENDENCIES, { params: { entries: '0', migrations: '0' } })
  if (!data || typeof data !== 'object') throw new Error('The installed modules returned no answer.')
  if (data.success === false) throw new Error(data.error || 'The installed modules could not be read.')
  const named = (value: unknown) => typeof value === 'string' && value.toLowerCase() === FIRST_RUN
  return (data.dependencies || []).some((row: { component?: unknown; installed?: boolean }) => row.installed !== false && named(row.component))
    || (data.modules || []).some((row: { name?: unknown; installed?: boolean }) => row.installed !== false && named(row.name))
}

function uninstallMessage(reply?: UninstallReply): string {
  const apply = reply?.details?.apply_error
  // Keeper wraps the governance conflict in an HTTP 500 uninstall failure.
  if (reply?.code === 'UNINSTALL_APPLY_FAILED' && apply?.code === 'CONFLICT'
    && typeof apply.message === 'string'
    && apply.message.split('\n', 1)[0] === 'registry publish failed: Operation already in progress: apply_changes') {
    return 'Keeper is applying registry changes.'
  }
  return 'Setup could not remove itself.'
}

export async function finishSetup(api: SetupApi): Promise<void> {
  const { data: finish } = await api.post<FinishResult>('/api/v1/first-run/finish')
  if (finish?.success !== true) throw new Error(finish?.error || 'Setup could not be completed.')

  let uninstallError: unknown
  let failure: UninstallReply | undefined
  try {
    const { data } = await api.post<UninstallReply>(
      `${DEPENDENCIES}/uninstall`, { component: FIRST_RUN },
    )
    if (data?.success === false) {
      failure = data
      uninstallError = new Error(data.error || 'Setup could not remove itself.')
    }
  } catch (cause) {
    failure = (cause as { response?: { data?: UninstallReply } } | null)?.response?.data
    uninstallError = cause
  }

  // Keeper may have removed the module even if the uninstall reply was lost.
  if (await stillInstalled(api)) {
    throw new Error(uninstallMessage(failure), { cause: uninstallError })
  }
}
