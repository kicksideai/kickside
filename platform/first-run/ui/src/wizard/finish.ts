// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { api as hostApi } from '@wippy-fe/proxy'
import { readInstalled } from './facts.ts'

type SetupApi = Pick<typeof hostApi, 'get' | 'post'>
const FIRST_RUN = 'kickside/first-run'
const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'

type FinishResult =
  | { success: true; outcome: 'completed' | 'already_closed' }
  | { success: false; error: string }

export async function finishSetup(api: SetupApi): Promise<void> {
  const { data: finish } = await api.post<FinishResult>('/api/v1/first-run/finish')
  if (finish?.success !== true) throw new Error(finish?.error || 'Setup could not be completed.')

  let uninstallError: unknown
  try {
    const { data } = await api.post<{ success?: boolean; error?: string }>(
      `${DEPENDENCIES}/uninstall`, { component: FIRST_RUN },
    )
    if (data?.success === false) throw new Error(data.error || 'Setup could not remove itself.')
  } catch (cause) {
    uninstallError = cause
  }

  // Keeper may have removed the module even if the uninstall reply was lost.
  if ((await readInstalled(api)).has(FIRST_RUN)) {
    throw new Error('Setup could not remove itself.', { cause: uninstallError })
  }
}
