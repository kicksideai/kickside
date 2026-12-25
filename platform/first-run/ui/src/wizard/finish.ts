// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { api as hostApi } from '@wippy-fe/proxy'
import { readInstalled } from './facts.ts'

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

function uninstallMessage(reply?: UninstallReply): string {
  const apply = reply?.details?.apply_error
  // Keeper wraps the governance conflict in an HTTP 500 uninstall failure.
  if (reply?.code === 'UNINSTALL_APPLY_FAILED' && apply?.code === 'CONFLICT'
    && typeof apply.message === 'string'
    && apply.message.split('\n', 1)[0] === 'registry publish failed: Operation already in progress: apply_changes') {
    return 'Workspace changes are still being applied. Wait a moment and try again.'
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
  if ((await readInstalled(api)).has(FIRST_RUN)) {
    throw new Error(uninstallMessage(failure), { cause: uninstallError })
  }
}
