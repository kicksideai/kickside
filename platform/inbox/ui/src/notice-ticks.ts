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

async function readAll(): Promise<Ticks> {
  const { data } = await api.get(`${PATH}?namespace=${NAMESPACE}&key=${KEY}`)
  const value = (data as { success?: boolean; value?: unknown } | undefined)
  if (value?.success !== true) throw new Error('Could not read ticked rows.')
  return value.value && typeof value.value === 'object' && !Array.isArray(value.value) ? value.value as Ticks : {}
}

export async function loadTicks(itemId: string): Promise<string[]> {
  const keys = (await readAll())[itemId]?.keys
  return Array.isArray(keys) ? keys.filter((key) => typeof key === 'string') : []
}

// Writes run one after another, each on a fresh read, so quick ticks on two items
// cannot drop each other.
let queue: Promise<unknown> = Promise.resolve()
export function saveTicks(itemId: string, keys: string[]): Promise<void> {
  const write = queue.then(async () => {
    const all = await readAll()
    if (keys.length) all[itemId] = { at: Math.floor(Date.now() / 1000), keys }
    else delete all[itemId]
    const newest = Object.entries(all).sort(([, a], [, b]) => (b?.at || 0) - (a?.at || 0)).slice(0, MAX_ITEMS)
    const { data } = await api.put(PATH, { namespace: NAMESPACE, key: KEY, value: Object.fromEntries(newest) })
    if ((data as { success?: boolean } | undefined)?.success !== true) throw new Error('Could not save ticked rows.')
  })
  queue = write.catch(() => {})
  return write
}
