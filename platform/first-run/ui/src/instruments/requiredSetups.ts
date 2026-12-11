// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Required setup of installed modules, read from its owners: a module ships its
// setup descriptor as a registry entry of the Hub's descriptor type, Keeper
// lists the installed ones, and the Hub reports whether each is ready.
import { KeeperHubError, type Api, type keeperHub } from '@hub/keeper-hub.ts'
import type { PendingSetup } from '../wizard/steps.ts'

// The Hub's required setup descriptor type (kickside.hub.api:required_setup).
export const REQUIRED_SETUP_TYPE = 'kickside.hub.required_setup'

const PAGE = 100

interface EntryPage {
  entries?: { id?: unknown }[]
  has_more?: boolean
}

export async function installedSetupDescriptors(api: Api): Promise<string[]> {
  const ids: string[] = []
  for (let offset = 0; ; offset += PAGE) {
    const { data } = await api.get<EntryPage>('/api/v1/keeper/registry/entries', {
      params: { kind: 'registry.entry', 'meta.type': REQUIRED_SETUP_TYPE, limit: PAGE, offset },
    })
    for (const entry of data?.entries || []) {
      if (typeof entry.id === 'string' && entry.id) ids.push(entry.id)
    }
    if (!data?.has_more) return [...new Set(ids)]
  }
}

// The Hub answers with a refusal body and 404 while a descriptor is not visible
// yet, 400 for an invalid descriptor and 500 when the module's status check
// fails: each is a setup that is not ready. Sign-in and transport failures
// carry no Hub refusal and mean the read itself failed.
const TRANSPORT_CODES = new Set(['NETWORK', 'UNAUTHORIZED', 'FORBIDDEN'])

function notReadyAnswer(cause: unknown): boolean {
  return cause instanceof KeeperHubError && !TRANSPORT_CODES.has(cause.code) && [400, 404, 500].includes(cause.status ?? 0)
}

export async function pendingRequiredSetups(api: Api, hub: Pick<ReturnType<typeof keeperHub>, 'requiredSetupStatus'>): Promise<PendingSetup[]> {
  const descriptors = await installedSetupDescriptors(api)
  const rows = await Promise.all(descriptors.map(async (descriptor): Promise<PendingSetup | null> => {
    try {
      const status = await hub.requiredSetupStatus(descriptor)
      if (status.success && status.ready && status.status === 'ready') return null
      return { descriptor, title: status.title || descriptor }
    } catch (cause) {
      if (notReadyAnswer(cause)) return { descriptor, title: descriptor }
      throw cause
    }
  }))
  return rows.filter((row): row is PendingSetup => row !== null)
}
