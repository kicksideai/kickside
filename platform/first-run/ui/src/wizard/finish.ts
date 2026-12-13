// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { api as hostApi } from '@wippy-fe/proxy'
import { readInstalled } from './facts.ts'

type SetupApi = Pick<typeof hostApi, 'get' | 'post'>
const FIRST_RUN = 'kickside/first-run'
const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'

async function closeSetup(api: SetupApi): Promise<void> {
  try {
    const { data } = await api.post<{ success?: boolean; error?: string }>('/api/v1/first-run/finish')
    if (data?.success !== true) throw new Error(data?.error || 'Setup could not be completed.')
  } catch (cause) {
    // A concurrent finish or a lost response can leave setup closed.
    const status = await api.get<{ open?: boolean }>('/api/v1/first-run/setup').catch(() => null)
    if (status?.data.open !== false) throw cause
  }
}

export async function finishSetup(api: SetupApi): Promise<void> {
  await closeSetup(api)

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
