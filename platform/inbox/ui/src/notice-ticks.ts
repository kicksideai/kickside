// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'

// The rows a person has ticked off, kept in their own profile so they are the same on
// every device. The shape is { [item id]: { at, keys } }. A tick is a reading aid: it
// changes nothing about the item, which stays in the Inbox until it is dismissed.
const PATH = '/api/v1/profile'
const NAMESPACE = 'inbox'
const KEY = 'ticked_rows'
// Items leave the Inbox without telling the profile, so only the newest are kept.
const MAX_ITEMS = 100

type Ticks = Record<string, { at: number; keys: string[] }>
export type TickPatch = Record<string, 'on' | 'off' | 'default'>

async function readAll(): Promise<Ticks> {
  const { data } = await api.get(`${PATH}?namespace=${NAMESPACE}&key=${KEY}`)
  const value = (data as { success?: boolean; value?: unknown } | undefined)
  if (value?.success !== true) throw new Error('Could not read ticked rows.')
  return value.value && typeof value.value === 'object' && !Array.isArray(value.value) ? value.value as Ticks : {}
}

// Writes run one after another, each on a fresh read, so quick ticks on two items
// cannot drop each other. Reads wait behind pending writes so switching A -> B -> A
// while a write for A is still in flight never reads stale pre-write state.
let queue: Promise<unknown> = Promise.resolve()

export function loadTicks(itemId: string): Promise<string[]> {
  const op = queue.catch(() => {}).then(async () => {
    const all = await readAll()
    const keys = Object.hasOwn(all, itemId) ? all[itemId]?.keys : undefined
    return Array.isArray(keys) ? keys.filter((key) => typeof key === 'string') : []
  })
  queue = op.then(() => undefined, () => undefined)
  return op
}

function applyPatch(existing: string[], patch: TickPatch): string[] {
  const next = new Set(existing.filter((key) => typeof key === 'string'))
  for (const [key, state] of Object.entries(patch)) {
    if (!key) continue
    next.delete(key)
    next.delete(`!${key}`)
    if (state === 'on') next.add(key)
    else if (state === 'off') next.add(`!${key}`)
  }
  return [...next]
}

function enqueueWrite(itemId: string, resolveKeys: (current: string[]) => string[]): Promise<void> {
  const write = queue.then(async () => {
    const all = await readAll()
    const current = Object.hasOwn(all, itemId) && Array.isArray(all[itemId]?.keys) ? all[itemId].keys : []
    const keys = resolveKeys(current)
    if (keys.length) all[itemId] = { at: Math.floor(Date.now() / 1000), keys }
    else delete all[itemId]
    const newest = Object.entries(all).sort(([, a], [, b]) => (b?.at || 0) - (a?.at || 0)).slice(0, MAX_ITEMS)
    const { data } = await api.put(PATH, { namespace: NAMESPACE, key: KEY, value: Object.fromEntries(newest) })
    if ((data as { success?: boolean } | undefined)?.success !== true) throw new Error('Could not save ticked rows.')
  })
  queue = write.catch(() => {})
  return write
}

export function saveTicks(itemId: string, keys: string[]): Promise<void> {
  return enqueueWrite(itemId, () => keys)
}

// Delta-merging write: merges toggled row keys into the fresh server list for itemId
// so early clicks before initial loadTicks (or after a failed loadTicks) never wipe
// previously saved ticks on other rows.
export function patchTicks(itemId: string, patch: TickPatch): Promise<void> {
  return enqueueWrite(itemId, (current) => applyPatch(current, patch))
}
