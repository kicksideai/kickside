// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { isItem, isRecord, type Item } from './item'

export const ITEM_NOT_FOUND = 'This inbox item does not exist, or you cannot open it.'

/** The item id a route names: the path after the Inbox base, without slashes. */
export function routeItemId(route: string | undefined): string {
  const id = String(route ?? '').replace(/^\/+|\/+$/g, '')
  try { return decodeURIComponent(id) } catch { return id }
}

/** The folder that lists an item: archived items live in Archived, resolved in Resolved, the rest in Pending. */
export function folderOf(item: Item): 'pending' | 'resolved' | 'archived' {
  if (item.is_archived === true || item.archived_at !== undefined) return 'archived'
  return item.status === 'pending' ? 'pending' : 'resolved'
}

/**
 * The item a link names, read by id across every folder. A link to an item the
 * person cannot read leaves an error and no item, so no other item stands in.
 */
export function useItemLink() {
  const linkedItem = ref<Item | null>(null)
  const linkError = ref('')
  const linkPending = ref(false)
  let read = 0

  function clear() {
    ++read
    linkPending.value = false
    linkedItem.value = null
    linkError.value = ''
  }

  async function readItem(id: string): Promise<Item | null> {
    const { data } = await api.get(`/api/v1/inbox?status=all&id=${encodeURIComponent(id)}`)
    if (!isRecord(data) || !Array.isArray(data.items) || !data.items.every(isItem)) {
      throw new Error('Invalid inbox item response.')
    }
    return data.items.find(candidate => candidate.id === id) ?? null
  }

  /**
   * Keeps the open item once its folder no longer lists it: another device, its
   * producer or a deadline ended it. A deleted item leaves nothing to keep.
   */
  async function follow(id: string): Promise<void> {
    const current = read
    const item = await readItem(id)
    if (current === read) linkedItem.value = item
  }

  async function open(id: string): Promise<Item | null> {
    clear()
    const current = read
    linkPending.value = true
    try {
      const item = await readItem(id)
      if (current !== read) return null
      if (item) linkedItem.value = item
      else linkError.value = ITEM_NOT_FOUND
      return item
    } catch (cause) {
      if (current === read) linkError.value = errMsg(cause, 'Could not load this inbox item.')
      return null
    } finally {
      if (current === read) linkPending.value = false
    }
  }

  return { linkedItem, linkError, linkPending, open, follow, clear }
}
