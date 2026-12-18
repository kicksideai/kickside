// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Whether the signed-in user went through the module picker, remembered per
// user in this browser only. The included modules are installed before setup
// starts, so the installed facts alone say nothing about it; a browser that
// refuses storage keeps the answer for the session.
export const REVIEWED_KEY_PREFIX = 'kickside.first-run.skipped:'
const MODULES = 'instruments'

export interface ReviewedStore {
  read(): boolean
  write(): void
}

function listed(raw: string | null): string[] {
  try {
    const value: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []
  } catch {
    return []
  }
}

export function reviewedStore(userId: string, storage: () => Storage = () => window.localStorage): ReviewedStore {
  const key = `${REVIEWED_KEY_PREFIX}${userId}`
  let session = false
  return {
    read() {
      if (!userId) return false
      if (session) return true
      try {
        return listed(storage().getItem(key)).includes(MODULES)
      } catch {
        return false
      }
    },
    write() {
      if (!userId) return
      session = true
      try {
        const stored = listed(storage().getItem(key))
        if (!stored.includes(MODULES)) storage().setItem(key, JSON.stringify([...stored, MODULES]))
      } catch {
        // The answer stays in the session's state.
      }
    },
  }
}
