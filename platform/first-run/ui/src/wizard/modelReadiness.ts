// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Models serves its fast-model readiness read as an ES module; setup loads it
// at run time from Models' own static mount.
import type { FactApi } from './facts.ts'

interface ModelReadinessModule {
  readFastModel: (api: FactApi) => Promise<unknown | null>
}

export const MODEL_READINESS_URL = '/kickside-models/model_readiness.js'

export async function fastModelReady(api: FactApi): Promise<boolean> {
  const module = await import(/* @vite-ignore */ MODEL_READINESS_URL) as ModelReadinessModule
  return (await module.readFastModel(api)) !== null
}
