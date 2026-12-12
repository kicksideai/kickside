// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { api as hostApi } from '@wippy-fe/proxy'

export async function finishSetup(api: Pick<typeof hostApi, 'get' | 'post'>): Promise<void> {
  try {
    const { data } = await api.post<{ success?: boolean; error?: string }>('/api/v1/first-run/finish')
    if (data?.success !== true) throw new Error(data?.error || 'Setup could not be completed.')
  } catch (cause) {
    // A concurrent finish or a lost response can leave setup closed.
    const status = await api.get<{ open?: boolean }>('/api/v1/first-run/setup').catch(() => null)
    if (status?.data.open !== false) throw cause
  }
}
