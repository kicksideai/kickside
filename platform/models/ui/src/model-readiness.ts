// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Served as /kickside-models/model_readiness.js for setup flows that need to
// know whether the fast class is backed, without mounting the Models surface.
// A failed read rejects: an unreadable fact is never "no model".
import type { ClassGroup, ModelCard, Profile } from './types.ts'
import { usableFastModelContext, type UsableFastModelContext } from './modelReadiness.ts'

export type { UsableFastModelContext }

export interface ReadinessApi {
  get: <T = unknown>(url: string) => Promise<{ data: T }>
}

export async function readFastModel(api: ReadinessApi): Promise<UsableFastModelContext | null> {
  const [admin, classes] = await Promise.all([
    api.get<{ profiles?: Profile[]; models?: ModelCard[] }>('/api/v1/models/admin'),
    api.get<{ classes?: ClassGroup[] }>('/api/v1/models/classes'),
  ])
  return usableFastModelContext(admin.data.profiles ?? [], admin.data.models ?? [], classes.data.classes ?? [])
}
