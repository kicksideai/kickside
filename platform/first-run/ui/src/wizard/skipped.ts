// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The optional steps the owner skipped, remembered per signed-in user in this
// browser only. It is a convenience that saves clicking Skip again after a
// reload: facts decide completion, and a browser that refuses storage keeps
// the skips for the session.
import { isOptionalStep, type OptionalStep } from './steps.ts'

export const SKIPPED_KEY_PREFIX = 'kickside.first-run.skipped:'

export interface SkippedStore {
  read(): OptionalStep[]
  write(steps: readonly OptionalStep[]): void
}

export function skippedStore(userId: string, storage: () => Storage = () => window.localStorage): SkippedStore {
  const key = `${SKIPPED_KEY_PREFIX}${userId}`
  return {
    read() {
      if (!userId) return []
      try {
        const raw = storage().getItem(key)
        const value: unknown = raw ? JSON.parse(raw) : []
        return Array.isArray(value) ? [...new Set(value.filter(isOptionalStep))] : []
      } catch {
        return []
      }
    },
    write(steps) {
      if (!userId) return
      try {
        storage().setItem(key, JSON.stringify(steps))
      } catch {
        // The skips stay in the session's state.
      }
    },
  }
}
