<script setup lang="ts">
import { ref, computed, nextTick, onUnmounted, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import Tabs from 'primevue/tabs'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import { api } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import InboxItem from './InboxItem.vue'
import { isItem, isRecord, type Item } from './item'
import { subscribeComponentMeta } from '@kickside/ui-kit/componentRealtime'
import { relativeTime as relativeTimeBase } from '@widgets/app/datetime'
import { errMsg } from '@kickside/ui-kit/errMsg'
import KxButton from '@kickside/ui-kit/KxButton.vue'
import { statusLabel, INBOX_META_FIELD_TYPES } from './labels'
import { itemPreview } from './preview'
import { useComponentEvents, useComponentProps } from '../constants'
import { folderOf, routeItemId, useItemLink } from './useItemLink'
import { useNarrow } from './useNarrow'

// Inbox host (the container). A master/detail review surface: folder tabs
// (Pending / Resolved / Archived / All), compact search + unread/type/priority
// filters, multi-select bulk actions, a compact native list, and a detail pane
// that renders the selected item through its declared item-type web component.

interface Kind {
  value: string
  name: string
  icon?: string
  component_tag?: string
  actions?: string[]
  action_owner?: 'component'
}
interface Stats {
  item_count?: number
  pending_count?: number
  resolved_count?: number
  archived_count?: number
  unread_count?: number
  urgent_count?: number
  high_count?: number
}

const FILTERS = [
  { key: 'pending', label: 'Pending', icon: 'tabler:clock' },
  { key: 'resolved', label: 'Resolved', icon: 'tabler:checks' },
  { key: 'archived', label: 'Archived', icon: 'tabler:archive' },
  { key: 'all', label: 'All', icon: 'tabler:inbox' },
]

const PRIORITIES = [
  { value: '', label: 'All priorities' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'high', label: 'High' },
  { value: 'normal', label: 'Normal' },
  { value: 'low', label: 'Low' },
]

const items = ref<Item[]>([])
const stats = ref<Stats>({})
const totalCount = ref(0)
const kinds = ref<Record<string, Kind>>({})
const kindsLoaded = ref(false)
const loading = ref(true)
const error = ref('')
const typeError = ref('')
const listError = ref('')
const loadedFolder = ref('')
const filter = ref('pending')
const unreadOnly = ref(false)
const searchQuery = ref('')
const typeFilter = ref('')
const priorityFilter = ref('')
const selectedId = ref('')
const selectedIds = ref<string[]>([])
const resolvingId = ref('')
const resolvingAction = ref('')
const stateBusy = ref(false)
const bulkBusy = ref(false)
let componentUnsub: (() => void) | null = null
let connectedComponentId = ''
let requestId = 0
let searchTimer: ReturnType<typeof setTimeout> | null = null
let disposed = false
// A terminal write receipt remains authoritative until the projection returns it.
const resolutions = new Map<string, Item>()
// Tracks explicit read/unread commits (and autoMarkRead on items already in `resolutions`)
// so lagging projections never revert them while non-explicit resolved receipts never pin eviction.
const explicitReadPatches = new Map<string, boolean>()
// Track in-flight auto-mark-read writes so concurrent GET /inbox reloads cannot revert them
// and explicit state mutations serialize strictly after any in-flight read write.
let markReadSeq = 0
const readMutationSeq = new Map<string, number>()
const inFlightMarkRead = new Map<string, { readAt: number; seq: number; appliedToStats: boolean; promise: Promise<void> }>()
let resolvedCountFloor = 0

const hostProps = useComponentProps()
const emit = useComponentEvents()
const { linkedItem, linkError, linkPending, open: openLink, follow: followItem, clear: clearLink } = useItemLink()

const hasSnapshot = computed(() => loadedFolder.value === filter.value)
const selected = computed(() => items.value.find(i => i.id === selectedId.value)
  || (linkedItem.value?.id === selectedId.value ? linkedItem.value : null))
// A narrow screen shows the item alone while one is open or a link is being read.
const narrow = useNarrow()
const reading = computed(() => narrow.value && !!(selected.value || linkError.value || linkPending.value))
const listPane = ref<HTMLElement | null>(null)
let listPlace = 0
const previews = computed(() => new Map(items.value.map(item => [item.id, itemPreview(item)])))
const NOTICE_TAG = 'kickside-inbox-notice'
const kindOf = (t: string): Kind | undefined => kinds.value[t]
// Any item may list work or carry a conversation, so once item types have loaded,
// the notice body serves every type that declares no component of its own (except
// flow_decision, which collects a form in its own native body).
function tagFor(item: Item): string | undefined {
  const declared = kindOf(item.item_type)?.component_tag
  if (declared) return declared
  if (kindsLoaded.value && item.item_type !== 'flow_decision') return NOTICE_TAG
  return undefined
}
const kindOptions = computed(() => Object.values(kinds.value).sort((a, b) => a.name.localeCompare(b.name)))
const hasOwn = (obj: Record<string, unknown>, key: string): boolean => Object.prototype.hasOwnProperty.call(obj, key)
const hasActiveFilters = computed(() => unreadOnly.value || searchQuery.value.trim() !== '' || typeFilter.value !== '' || priorityFilter.value !== '')
const selectedSet = computed(() => new Set(selectedIds.value))
const allVisibleSelected = computed(() => items.value.length > 0 && items.value.every(item => selectedSet.value.has(item.id)))
const hasSelectedPending = computed(() => items.value.some(item => selectedSet.value.has(item.id) && item.status === 'pending'))
const unreadCount = computed(() => Number(stats.value.unread_count ?? 0))
const headerCount = computed(() => {
  if (hasActiveFilters.value) return Number(totalCount.value ?? items.value.length)
  if (filter.value === 'pending') return Number(stats.value.pending_count ?? totalCount.value ?? items.value.length)
  if (filter.value === 'resolved') return Number(stats.value.resolved_count ?? totalCount.value ?? items.value.length)
  if (filter.value === 'archived') return Number(stats.value.archived_count ?? totalCount.value ?? items.value.length)
  if (filter.value === 'all') return Number(stats.value.item_count ?? totalCount.value ?? items.value.length)
  return Number(totalCount.value || items.value.length)
})

function isUnread(item: Item): boolean {
  if (item.is_read === true || item.read_at !== undefined) return false
  if (item.is_read === false) return true
  return item.status === 'pending'
}

function isArchived(item: Item): boolean {
  return item.is_archived === true || item.archived_at !== undefined
}

// The dot and the icon tile are not Tags, so they take a class named for the
// priority rather than for a colour; the colour itself still comes from the
// theme's severity ramp, in styles.css.
function priorityClass(p?: string): string {
  return `kx-priority-${p === 'urgent' || p === 'high' || p === 'low' ? p : 'normal'}`
}

function applyMeta(meta: Record<string, unknown>) {
  const patch: Record<string, number> = {}
  for (const key of Object.keys(INBOX_META_FIELD_TYPES)) {
    const value = meta[key]
    if (hasOwn(meta, key) && typeof value === 'number') patch[key] = value
  }
  if (Object.keys(patch).length) stats.value = { ...stats.value, ...patch }
}

function relativeTime(unix?: number): string {
  return relativeTimeBase(unix, { suffix: false })
}
// The absolute timestamp stays one hover away from the compact relative label.
function absoluteTime(unix?: number): string {
  return unix ? new Date(unix * 1000).toLocaleString() : ''
}

function listQueryUrl(): string {
  let url = '/api/v1/inbox?status=' + encodeURIComponent(filter.value)
  if (unreadOnly.value) url += '&unread=true'
  if (typeFilter.value) url += '&type=' + encodeURIComponent(typeFilter.value)
  if (priorityFilter.value) url += '&priority=' + encodeURIComponent(priorityFilter.value)
  const q = searchQuery.value.trim()
  if (q) url += '&q=' + encodeURIComponent(q)
  return url
}

async function loadKinds() {
  try {
    const { data } = await api.get('/api/v1/inbox/item-types')
    const map: Record<string, Kind> = {}
    if (isRecord(data) && Array.isArray(data.item_types)) {
      for (const value of data.item_types) {
        if (isRecord(value) && typeof value.value === 'string' && typeof value.name === 'string'
          && (value.icon === undefined || typeof value.icon === 'string')
          && (value.component_tag === undefined || typeof value.component_tag === 'string')
          && (value.actions === undefined || (Array.isArray(value.actions) && value.actions.every((action: unknown) => typeof action === 'string')))
          && (value.action_owner === undefined || value.action_owner === 'component')) {
          map[value.value] = { value: value.value, name: value.name, icon: value.icon, component_tag: value.component_tag, actions: value.actions, action_owner: value.action_owner }
        }
      }
    }
    kinds.value = map
    kindsLoaded.value = true
    typeError.value = ''
  } catch (cause) { typeError.value = errMsg(cause, 'Could not load inbox item types.') }
}

function matchesFilter(item: Item): boolean {
  if (filter.value === 'all') return true
  if (filter.value === 'archived') return isArchived(item)
  if (isArchived(item)) return false
  return filter.value === 'resolved' ? item.status !== 'pending' : item.status === filter.value
}

function findKnownItem(id: string): Item | undefined {
  return resolutions.get(id)
    || items.value.find(item => item.id === id)
    || (linkedItem.value?.id === id ? linkedItem.value : undefined)
}

function isUnarchivedResolved(item: Item | undefined): boolean {
  return !!item && item.status !== 'pending' && !isArchived(item)
}

function hasUnarchivedResolutions(): boolean {
  for (const item of resolutions.values()) {
    if (!isArchived(item)) return true
  }
  return false
}

function reconcile(projected: Item[], counts: Stats, total: number, acknowledge = true): void {
  if (acknowledge) {
    for (const item of projected) {
      if (item.is_read === true || item.read_at !== undefined) {
        readMutationSeq.set(item.id, ++markReadSeq)
      }
      const receipt = resolutions.get(item.id)
      if (!receipt) continue
      const explicitRead = explicitReadPatches.get(item.id)
      const readMatches = explicitRead === undefined || isUnread(item) === !explicitRead
      if (item.status !== 'pending'
        && readMatches
        && isArchived(item) === isArchived(receipt)) {
        resolutions.delete(item.id)
        explicitReadPatches.delete(item.id)
      }
    }
  }
  if (!hasUnarchivedResolutions()) resolvedCountFloor = 0
  let unreadAdjusted = 0
  const adjustedIds = new Set<string>()
  const merged = new Map<string, Item>()
  for (const item of projected) {
    const pending = inFlightMarkRead.get(item.id)
    if (pending !== undefined && item.is_read === false && item.read_at === undefined) {
      merged.set(item.id, { ...item, is_read: true, read_at: pending.readAt })
      if (!isArchived(item)) {
        unreadAdjusted += 1
        adjustedIds.add(item.id)
      }
    } else {
      merged.set(item.id, item)
    }
  }
  for (const item of resolutions.values()) {
    const wasListed = merged.has(item.id)
    if (matchesFilter(item)) {
      merged.set(item.id, item)
      if (!wasListed) total += 1
    } else if (merged.delete(item.id)) total -= 1
  }
  const priorityRank: Record<string, number> = { urgent: 4, high: 3, normal: 2, low: 1 }
  items.value = [...merged.values()].sort((a, b) =>
    (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0) || (b.created_at || 0) - (a.created_at || 0))
  const archived = counts.archived_count || 0
  const unarchivedTotal = Math.max(0, (counts.item_count || 0) - archived)
  const resolved = Math.min(unarchivedTotal, Math.max(counts.resolved_count || 0, resolvedCountFloor))
  stats.value = {
    ...counts,
    archived_count: archived,
    resolved_count: resolved,
    pending_count: Math.max(0, unarchivedTotal - resolved),
    unread_count: Math.max(0, (counts.unread_count || 0) - unreadAdjusted),
  }
  if (acknowledge) {
    let remainingUnreadBudget = counts.unread_count || 0
    for (const [id, entry] of inFlightMarkRead) {
      if (adjustedIds.has(id) && remainingUnreadBudget > 0) {
        entry.appliedToStats = true
        remainingUnreadBudget -= 1
      } else {
        entry.appliedToStats = false
      }
    }
  }
  totalCount.value = total
  // Drop selected IDs that are no longer visible in the list.
  const visible = new Set(items.value.map(i => i.id))
  if (selectedIds.value.length) selectedIds.value = selectedIds.value.filter(id => visible.has(id))
  chooseFirst()
}

// Side by side, the detail always shows an item; alone, the person chooses one.
function chooseFirst() {
  if (!narrow.value && !selected.value && !linkPending.value && !linkError.value) selectedId.value = items.value[0]?.id || ''
}
watch(narrow, chooseFirst)

async function load() {
  if (disposed) return
  const current = ++requestId
  loading.value = true
  try {
    const { data } = await api.get(listQueryUrl())
    if (current !== requestId || disposed) return
    if (!isRecord(data) || !Array.isArray(data.items) || !data.items.every(isItem)) {
      throw new Error('Invalid inbox list response.')
    }
    // The first response discovers the owner's topic; its snapshot predates
    // our subscription. Subscribe, then read the snapshot we actually render
    // so a delivery during discovery cannot fall into a load/subscribe gap.
    if (typeof data.component_id === 'string' && connectRealtime(data.component_id)) {
      await load()
      return
    }
    // The person may be about to press a button of the open item: when it ends
    // elsewhere it stays open and says so. Its row stays too, until the person
    // opens another item: on a phone the list is above the detail, and a row
    // that leaves would move the buttons under the finger.
    const listed: Item[] = data.items
    const open = selected.value
    if (open && !resolutions.has(open.id) && !listed.some(item => item.id === open.id)) {
      const hadRow = items.value.some(item => item.id === open.id)
      await followItem(open.id)
      if (current !== requestId || disposed) return
      if (hadRow && linkedItem.value && !hasActiveFilters.value) listed.push(linkedItem.value)
    }
    reconcile(listed, {
      item_count: Number(data.item_count ?? 0),
      pending_count: Number(data.pending_count ?? 0),
      resolved_count: Number(data.resolved_count ?? 0),
      archived_count: Number(data.archived_count ?? 0),
      unread_count: Number(data.unread_count ?? 0),
      urgent_count: Number(data.urgent_count ?? 0),
      high_count: Number(data.high_count ?? 0),
    }, Number(data.total_count ?? listed.length))
    loadedFolder.value = filter.value
    listError.value = ''
  } catch (e) {
    if (current === requestId && !disposed) listError.value = errMsg(e, 'Could not load the inbox.')
  } finally {
    if (current === requestId && !disposed) loading.value = false
  }
}

watch(filter, () => {
  selectedIds.value = []
  selectedId.value = linkedItem.value?.id || ''
  listError.value = ''
  void load()
})
watch([unreadOnly, typeFilter, priorityFilter], () => {
  selectedIds.value = []
  void load()
})
watch(searchQuery, () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    searchTimer = null
    selectedIds.value = []
    void load()
  }, 200)
})

function patchLocalItem(id: string, patch: Partial<Item>) {
  items.value = items.value.map(item => (item.id === id ? { ...item, ...patch } : item))
  if (linkedItem.value?.id === id) linkedItem.value = { ...linkedItem.value, ...patch }
}

async function autoMarkRead(item: Item | undefined) {
  if (!item || item.is_read !== false || item.read_at !== undefined) return
  if (typeof api.post !== 'function') return
  const existing = inFlightMarkRead.get(item.id)
  if (existing) return existing.promise
  const seq = ++markReadSeq
  readMutationSeq.set(item.id, seq)
  const now = Math.floor(Date.now() / 1000)
  const prevUnreadDecremented = !!(stats.value.unread_count && stats.value.unread_count > 0 && !isArchived(item))
  patchLocalItem(item.id, { is_read: true, read_at: now })
  const prevRes = resolutions.get(item.id)
  const hadRes = prevRes !== undefined
  const prevResRead = prevRes?.is_read
  const prevResReadAt = prevRes?.read_at
  const hadExplicitRead = explicitReadPatches.has(item.id)
  const prevExplicitRead = explicitReadPatches.get(item.id)
  if (prevRes) {
    resolutions.set(item.id, { ...prevRes, is_read: true, read_at: now })
    explicitReadPatches.set(item.id, true)
  }
  if (prevUnreadDecremented) {
    stats.value = { ...stats.value, unread_count: (stats.value.unread_count || 1) - 1 }
  }
  const entry = { readAt: now, seq, appliedToStats: prevUnreadDecremented, promise: Promise.resolve() }
  entry.promise = (async () => {
    try {
      await api.post(`/api/v1/inbox/${encodeURIComponent(item.id)}/state`, { read: true })
    } catch {
      const live = findKnownItem(item.id)
      if (!disposed && live && readMutationSeq.get(item.id) === seq) {
        patchLocalItem(item.id, { is_read: false, read_at: undefined })
        if (entry.appliedToStats && !isArchived(live)) {
          stats.value = { ...stats.value, unread_count: (stats.value.unread_count || 0) + 1 }
        }
        const curRes = resolutions.get(item.id)
        if (curRes) {
          resolutions.set(item.id, {
            ...curRes,
            is_read: hadRes ? prevResRead : false,
            read_at: hadRes ? prevResReadAt : undefined,
          })
          if (hadExplicitRead && prevExplicitRead !== undefined) explicitReadPatches.set(item.id, prevExplicitRead)
          else explicitReadPatches.delete(item.id)
        }
      }
    } finally {
      if (inFlightMarkRead.get(item.id)?.seq === seq) inFlightMarkRead.delete(item.id)
    }
  })()
  inFlightMarkRead.set(item.id, entry)
  return entry.promise
}

function selectItem(id: string) {
  const left = selected.value
  if (narrow.value) listPlace = listPane.value?.scrollTop || 0
  clearLink()
  selectedId.value = id
  const chosen = items.value.find(item => item.id === id)
  const markRead = autoMarkRead(chosen)
  // An item that ended while it was open gives up its row now; wait for mark-read so reload does not revert it.
  if (left && left.id !== id && !matchesFilter(left)) {
    const snapshotFilter = filter.value
    const snapshotQuery = listQueryUrl()
    void markRead.finally(() => {
      if (!disposed && filter.value === snapshotFilter && listQueryUrl() === snapshotQuery) {
        void load()
      }
    })
  } else {
    void markRead
  }
}

// The open item's place in the list, from 1; 0 for a linked item the list does not hold.
const position = computed(() => items.value.findIndex(item => item.id === selectedId.value) + 1)
function step(by: 1 | -1) {
  const next = items.value[position.value ? position.value - 1 + by : 0]
  if (next) selectItem(next.id)
}

// Leaves the open item for the list, at the place the person left it.
function showList() {
  const left = selected.value
  clearLink()
  selectedId.value = ''
  if (left && !matchesFilter(left)) void load()
  void nextTick(() => { if (listPane.value) listPane.value.scrollTop = listPlace })
}

// Back is the browser's own Back when the list was the page before.
function back() {
  showList()
  emit('navigate', { path: '', back: { within: '' } })
}

function selectFolder(key: string) {
  clearLink()
  filter.value = key
}

function toggleSelect(id: string) {
  if (selectedSet.value.has(id)) selectedIds.value = selectedIds.value.filter(x => x !== id)
  else selectedIds.value = [...selectedIds.value, id]
}

function toggleSelectAll() {
  if (allVisibleSelected.value) selectedIds.value = []
  else selectedIds.value = items.value.map(item => item.id)
}

function clearFilters() {
  unreadOnly.value = false
  searchQuery.value = ''
  typeFilter.value = ''
  priorityFilter.value = ''
}

// The address follows the open item, so a copied link opens the item shown.
watch(selectedId, (id) => {
  if (id && id !== routeItemId(hostProps.value.route)) emit('navigate', { path: id })
})

// A link opens its item in the folder that holds it.
watch(() => hostProps.value.route, async (route) => {
  const id = routeItemId(route)
  if (!id) { if (narrow.value) showList(); else clearLink(); return }
  if (id === selectedId.value && !linkError.value) return
  selectedId.value = ''
  const item = await openLink(id)
  if (!item) return
  selectedId.value = item.id
  filter.value = folderOf(item)
  void autoMarkRead(item)
}, { immediate: true })

async function updateItemState(id: string, patch: { read?: boolean; archived?: boolean }) {
  if (stateBusy.value || bulkBusy.value || resolvingId.value !== '') return
  error.value = ''
  stateBusy.value = true
  try {
    const pending = inFlightMarkRead.get(id)
    if (pending) await pending.promise
    if (disposed) return
    const prevKnown = findKnownItem(id)
    if (patch.read !== undefined) readMutationSeq.set(id, ++markReadSeq)
    const { data } = await api.post(`/api/v1/inbox/${encodeURIComponent(id)}/state`, patch)
    if (disposed) return
    const prevRes = resolutions.get(id)
    let nextItem: Item | undefined
    if (isRecord(data) && isItem(data.item)) {
      nextItem = data.item
      patchLocalItem(id, data.item)
      if (prevRes) {
        resolutions.set(id, nextItem)
        if (patch.read !== undefined) explicitReadPatches.set(id, patch.read)
      }
    } else {
      const now = Math.floor(Date.now() / 1000)
      const local: Partial<Item> = {}
      if (patch.read !== undefined) { local.is_read = patch.read; local.read_at = patch.read ? now : undefined }
      if (patch.archived !== undefined) { local.is_archived = patch.archived; local.archived_at = patch.archived ? now : undefined }
      patchLocalItem(id, local)
      if (prevRes) {
        nextItem = { ...prevRes, ...local }
        resolutions.set(id, nextItem)
        if (patch.read !== undefined) explicitReadPatches.set(id, patch.read)
      } else if (prevKnown) {
        nextItem = { ...prevKnown, ...local }
      }
    }
    if (isUnarchivedResolved(prevKnown) && (!nextItem || !isUnarchivedResolved(nextItem))) {
      resolvedCountFloor = Math.max(0, resolvedCountFloor - 1)
    } else if (prevKnown && prevKnown.status !== 'pending' && isArchived(prevKnown)
      && isUnarchivedResolved(nextItem) && hasUnarchivedResolutions()) {
      resolvedCountFloor = Math.max(resolvedCountFloor, stats.value.resolved_count || 0) + 1
    }
    if (!hasUnarchivedResolutions()) resolvedCountFloor = 0
    if (patch.archived !== undefined && selectedId.value === id) {
      clearLink()
      if (narrow.value) back()
      else selectedId.value = ''
    }
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not update this item.')
  } finally {
    stateBusy.value = false
  }
}

async function runBulk(action: 'mark_read' | 'mark_unread' | 'archive' | 'unarchive' | 'dismiss' | 'delete') {
  if (!selectedIds.value.length || bulkBusy.value || stateBusy.value || resolvingId.value !== '') return
  error.value = ''
  bulkBusy.value = true
  const ids = [...selectedIds.value]
  try {
    const pending = ids.map(id => inFlightMarkRead.get(id)?.promise).filter((p): p is Promise<void> => !!p)
    if (pending.length) await Promise.all(pending)
    if (disposed) return
    const prevById = new Map(ids.map(id => [id, findKnownItem(id)]))
    if (action === 'mark_read' || action === 'mark_unread' || action === 'delete') {
      for (const id of ids) readMutationSeq.set(id, ++markReadSeq)
    }
    const { data } = await api.post('/api/v1/inbox/bulk', { action, ids })
    if (disposed) return
    const failedList = isRecord(data) && Array.isArray(data.failed) ? data.failed : []
    const failedIds = new Set<string>(
      failedList
        .map(entry => (isRecord(entry) && typeof entry.id === 'string' ? entry.id : typeof entry === 'string' ? entry : ''))
        .filter(Boolean),
    )
    const succeeded: string[] = isRecord(data) && Array.isArray(data.succeeded)
      ? data.succeeded.filter((id): id is string => typeof id === 'string')
      : ids.filter(id => !failedIds.has(id))
    const succeededSet = new Set(succeeded)
    const now = Math.floor(Date.now() / 1000)
    const baseResolved = stats.value.resolved_count || 0
    const unarchivingHasRes = action === 'unarchive'
      && (hasUnarchivedResolutions() || succeeded.some(id => resolutions.has(id)))
    for (const id of succeeded) {
      const prevKnown = prevById.get(id)
      const prevRes = resolutions.get(id)
      if (action === 'delete') {
        if (isUnarchivedResolved(prevKnown)) resolvedCountFloor = Math.max(0, resolvedCountFloor - 1)
        resolutions.delete(id)
        explicitReadPatches.delete(id)
      } else if (action === 'archive') {
        if (isUnarchivedResolved(prevKnown)) resolvedCountFloor = Math.max(0, resolvedCountFloor - 1)
        if (prevRes) resolutions.set(id, { ...prevRes, is_archived: true, archived_at: now })
      } else if (action === 'unarchive') {
        if (prevRes) resolutions.set(id, { ...prevRes, is_archived: false, archived_at: undefined })
        if (prevKnown && prevKnown.status !== 'pending' && isArchived(prevKnown) && unarchivingHasRes) {
          resolvedCountFloor = Math.max(resolvedCountFloor, baseResolved) + 1
        }
      } else if (action === 'mark_read' && prevRes) {
        resolutions.set(id, { ...prevRes, is_read: true, read_at: now })
        explicitReadPatches.set(id, true)
      } else if (action === 'mark_unread' && prevRes) {
        resolutions.set(id, { ...prevRes, is_read: false, read_at: undefined })
        explicitReadPatches.set(id, false)
      } else if (action === 'dismiss' && prevKnown && prevKnown.status === 'pending') {
        const receipt: Item = { ...prevKnown, status: 'dismissed', action: 'dismiss', resolved_at: now }
        resolutions.set(id, receipt)
        explicitReadPatches.delete(id)
        if (!isArchived(receipt)) {
          resolvedCountFloor = Math.max(resolvedCountFloor, baseResolved) + 1
        }
      }
    }
    if (!hasUnarchivedResolutions()) resolvedCountFloor = 0
    selectedIds.value = selectedIds.value.filter(id => !succeededSet.has(id))
    if ((action === 'archive' || action === 'unarchive' || action === 'dismiss' || action === 'delete')
      && succeededSet.has(selectedId.value)) {
      clearLink()
      selectedId.value = ''
    }
    if (failedList.length > 0) {
      error.value = `${failedList.length} of ${ids.length} items could not be updated.`
    }
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not complete bulk action.')
  } finally {
    bulkBusy.value = false
  }
}

async function resolve(payload: { id: string; action: string; form?: Record<string, unknown> }) {
  if (resolvingId.value !== '' || stateBusy.value || bulkBusy.value) return
  error.value = ''
  resolvingId.value = payload.id
  resolvingAction.value = payload.action
  // Working through the list goes on from where it was, not back to its top.
  const index = items.value.findIndex(item => item.id === payload.id)
  const following = index < 0 ? '' : (items.value[index + 1] || items.value[index - 1])?.id || ''
  const initialResolvedCount = stats.value.resolved_count || 0
  try {
    const body = payload.form ? { form: payload.form } : undefined
    const { data } = await api.post(`/api/v1/inbox/${encodeURIComponent(payload.id)}/${encodeURIComponent(payload.action)}`, body)
    if (disposed) return
    if (!isRecord(data) || data.success !== true || !isItem(data.item)
      || data.item.id !== payload.id || data.item.status === 'pending' || data.item.action !== payload.action) {
      throw new Error('Invalid inbox resolution response.')
    }
    const pendingRead = inFlightMarkRead.get(payload.id)
    if (pendingRead) {
      await pendingRead.promise.catch(() => {})
      if (disposed) return
    }
    ++requestId
    if (data.item.is_read === true || data.item.read_at != null) {
      readMutationSeq.set(payload.id, ++markReadSeq)
    }
    clearLink()
    const settledItem = findKnownItem(payload.id)
    // `resolve_item.lua` omits `is_read` (setting `read_at` only when read),
    // while `list_inbox.lua` returns `is_read: read_at ~= nil`. Normalize so
    // an unread item resolved without `read_at` matches list projection parity.
    const receipt: Item = data.item.is_read === undefined
      ? {
          ...data.item,
          is_read: data.item.read_at != null || (settledItem ? !isUnread(settledItem) : false),
        }
      : data.item
    // Side by side the next item opens; alone, the person reads the outcome.
    let autoOpened: Item | undefined
    if (narrow.value) linkedItem.value = receipt
    else if (filter.value === 'pending' && selectedId.value === payload.id && following) {
      selectedId.value = following
      autoOpened = items.value.find(row => row.id === following)
    }
    const hadPrevRes = resolutions.has(payload.id)
    resolutions.set(payload.id, receipt)
    explicitReadPatches.delete(payload.id)
    if (!hadPrevRes && !isArchived(receipt)) {
      resolvedCountFloor = Math.max(resolvedCountFloor + 1, initialResolvedCount + 1)
    }
    reconcile(items.value, stats.value, totalCount.value, false)
    if (resolvingId.value === payload.id) {
      resolvingId.value = ''
      resolvingAction.value = ''
    }
    if (autoOpened) await autoMarkRead(autoOpened)
    if (disposed) return
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not resolve this item.')
  } finally {
    if (resolvingId.value === payload.id) {
      resolvingId.value = ''
      resolvingAction.value = ''
    }
  }
}

async function del(id: string) {
  if (stateBusy.value || bulkBusy.value || resolvingId.value !== '') return
  error.value = ''
  stateBusy.value = true
  try {
    const pending = inFlightMarkRead.get(id)
    if (pending) await pending.promise
    if (disposed) return
    const prevKnown = findKnownItem(id)
    readMutationSeq.set(id, ++markReadSeq)
    await api.delete(`/api/v1/inbox/${encodeURIComponent(id)}`)
    if (disposed) return
    if (isUnarchivedResolved(prevKnown)) resolvedCountFloor = Math.max(0, resolvedCountFloor - 1)
    resolutions.delete(id)
    explicitReadPatches.delete(id)
    if (!hasUnarchivedResolutions()) resolvedCountFloor = 0
    selectedIds.value = selectedIds.value.filter(x => x !== id)
    if (selectedId.value === id) {
      clearLink()
      if (narrow.value) back()
      else selectedId.value = ''
    }
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not delete this item.')
  } finally {
    stateBusy.value = false
  }
}

function connectRealtime(id: string): boolean {
  if (!id || connectedComponentId === id) return false
  if (componentUnsub) componentUnsub()
  componentUnsub = null
  connectedComponentId = ''
  componentUnsub = subscribeComponentMeta(id, (event) => {
    applyMeta(event.meta)
    void load()
  }, INBOX_META_FIELD_TYPES)
  if (!componentUnsub) throw new Error('Could not subscribe to the inbox.')
  connectedComponentId = id
  return true
}

useHostVisibilityRefresh(async () => {
  await Promise.all([loadKinds(), load()])
})

onUnmounted(() => {
  disposed = true
  ++requestId
  if (searchTimer) clearTimeout(searchTimer)
  resolutions.clear()
  explicitReadPatches.clear()
  readMutationSeq.clear()
  inFlightMarkRead.clear()
  if (componentUnsub) componentUnsub()
  componentUnsub = null
  connectedComponentId = ''
})
</script>

<template>
  <div class="kx-inbox">
    <header v-show="!reading" class="kx-head-bar">
      <div class="kx-head-row">
        <div class="kx-head-icon"><Icon icon="tabler:inbox" aria-hidden="true" /></div>
        <div class="kx-head-text">
          <h1 class="kx-title">Inbox</h1>
          <p v-if="hasSnapshot && !listError" class="kx-sub">{{ headerCount }} {{ filter }}<template v-if="unreadCount > 0"> · {{ unreadCount }} unread</template><template v-if="connectedComponentId"> · live</template></p>
        </div>
      </div>
      <Tabs class="kx-head-tabs" :value="filter" data-kx-separator="surface" @update:value="selectFolder(String($event))">
        <TabList :pt="{ tabList: { class: 'kx-tabs-list', 'aria-label': 'Inbox folders' } }">
          <Tab class="kx-tab" v-for="f in FILTERS" :key="f.key" :value="f.key" :data-testid="`inbox-tab-${f.key}`">
            <Icon :icon="f.icon" aria-hidden="true" />
            {{ f.label }}
          </Tab>
        </TabList>
      </Tabs>
    </header>

    <section v-show="!reading" class="kx-filter-bar" aria-label="Search and filter inbox">
      <div class="kx-search-wrap" role="search">
        <Icon icon="tabler:search" class="kx-search-icon" aria-hidden="true" />
        <input
          v-model="searchQuery"
          type="search"
          class="kx-search-input"
          data-testid="inbox-search"
          placeholder="Search inbox…"
          aria-label="Search inbox"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="kx-search-clear"
          aria-label="Clear search"
          @click="searchQuery = ''"
        >
          <Icon icon="tabler:x" aria-hidden="true" />
        </button>
      </div>

      <span class="kx-filter-sep" aria-hidden="true" />

      <div class="kx-filter-controls">
        <button
          type="button"
          class="kx-filter-pill"
          :class="{ active: unreadOnly }"
          data-testid="inbox-filter-unread"
          :aria-pressed="unreadOnly"
          @click="unreadOnly = !unreadOnly"
        >
          <Icon :icon="unreadOnly ? 'tabler:mail-opened' : 'tabler:mail'" class="kx-filter-ico" aria-hidden="true" />
          <span>Unread</span>
          <span v-if="unreadCount > 0" class="kx-filter-badge">{{ unreadCount }}</span>
        </button>

        <div v-if="kindOptions.length > 0" class="kx-select-wrap" :class="{ active: !!typeFilter }">
          <Icon icon="tabler:category" class="kx-select-ico" aria-hidden="true" />
          <select
            v-model="typeFilter"
            class="kx-filter-select"
            data-testid="inbox-filter-type"
            aria-label="Filter by type"
          >
            <option value="">All types</option>
            <option v-for="k in kindOptions" :key="k.value" :value="k.value">{{ k.name }}</option>
          </select>
          <Icon icon="tabler:chevron-down" class="kx-select-chev" aria-hidden="true" />
        </div>

        <div class="kx-select-wrap" :class="{ active: !!priorityFilter }">
          <Icon icon="tabler:flag" class="kx-select-ico" aria-hidden="true" />
          <select
            v-model="priorityFilter"
            class="kx-filter-select"
            data-testid="inbox-filter-priority"
            aria-label="Filter by priority"
          >
            <option v-for="p in PRIORITIES" :key="p.value" :value="p.value">{{ p.label }}</option>
          </select>
          <Icon icon="tabler:chevron-down" class="kx-select-chev" aria-hidden="true" />
        </div>

        <button
          v-if="hasActiveFilters"
          type="button"
          class="kx-filter-clear"
          data-testid="inbox-filter-clear"
          @click="clearFilters"
        >
          <Icon icon="tabler:x" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </section>

    <Message v-if="typeError" severity="error" class="kx-alert">{{ typeError }}</Message>
    <Message v-if="error" severity="error" class="kx-alert">{{ error }}</Message>

    <div v-if="reading" class="kx-back-bar">
      <KxButton variant="ghost" small icon="tabler:arrow-left" data-testid="inbox-back" @click="back">Inbox</KxButton>
    </div>

    <main class="kx-shell">
      <aside v-show="!reading" ref="listPane" class="kx-list-pane">
        <div
          class="kx-list-head"
          :class="{ 'is-bulk': selectedIds.length > 0 }"
          :role="selectedIds.length > 0 ? 'region' : undefined"
          :aria-label="selectedIds.length > 0 ? 'Bulk actions' : undefined"
          :data-testid="selectedIds.length > 0 ? 'inbox-bulk-bar' : undefined"
        >
          <div class="kx-list-head-row">
            <label class="kx-select-all-lbl">
              <input
                type="checkbox"
                class="kx-check"
                data-testid="inbox-select-all"
                aria-label="Select all visible items"
                :checked="allVisibleSelected"
                :disabled="!items.length"
                @change="toggleSelectAll"
              />
              <span v-if="selectedIds.length > 0" class="kx-bulk-count">{{ selectedIds.length }} selected</span>
              <span v-else class="kx-select-all-txt">Select all</span>
            </label>
            <button
              v-if="selectedIds.length > 0"
              type="button"
              class="kx-bulk-clear"
              data-testid="inbox-bulk-clear"
              :disabled="bulkBusy || !!resolvingId"
              aria-label="Clear selection"
              @click="selectedIds = []"
            >
              Clear
            </button>
            <span v-else-if="hasSnapshot" class="kx-list-count">
              {{ items.length }} {{ items.length === 1 ? 'item' : 'items' }}
            </span>
          </div>

          <div v-if="selectedIds.length > 0" class="kx-bulk-actions">
            <button type="button" class="kx-bulk-btn" data-testid="inbox-bulk-mark-read" :disabled="bulkBusy || !!resolvingId" title="Mark read" @click="runBulk('mark_read')">
              <Icon icon="tabler:mail-opened" aria-hidden="true" />
              <span>Read</span>
            </button>
            <button type="button" class="kx-bulk-btn" data-testid="inbox-bulk-mark-unread" :disabled="bulkBusy || !!resolvingId" title="Mark unread" @click="runBulk('mark_unread')">
              <Icon icon="tabler:mail" aria-hidden="true" />
              <span>Unread</span>
            </button>
            <button
              type="button"
              class="kx-bulk-btn"
              data-testid="inbox-bulk-archive"
              :disabled="bulkBusy || !!resolvingId"
              :title="filter === 'archived' ? 'Unarchive' : 'Archive'"
              @click="runBulk(filter === 'archived' ? 'unarchive' : 'archive')"
            >
              <Icon :icon="filter === 'archived' ? 'tabler:archive-off' : 'tabler:archive'" aria-hidden="true" />
              <span>{{ filter === 'archived' ? 'Unarchive' : 'Archive' }}</span>
            </button>
            <button
              v-if="hasSelectedPending"
              type="button"
              class="kx-bulk-btn"
              data-testid="inbox-bulk-dismiss"
              :disabled="bulkBusy || !!resolvingId"
              title="Dismiss"
              @click="runBulk('dismiss')"
            >
              <Icon icon="tabler:check" aria-hidden="true" />
              <span>Dismiss</span>
            </button>
            <button type="button" class="kx-bulk-btn kx-bulk-danger" data-testid="inbox-bulk-delete" :disabled="bulkBusy || !!resolvingId" title="Delete" @click="runBulk('delete')">
              <Icon icon="tabler:trash" aria-hidden="true" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        <Message v-if="listError" severity="error">
          {{ listError }}
          <Button type="button" label="Retry" size="small" text :disabled="loading" @click="load" />
        </Message>
        <div v-else-if="!hasSnapshot && loading" class="kx-loading">Loading...</div>
        <div v-else-if="hasSnapshot && !items.length" class="kx-list-empty">
          <template v-if="hasActiveFilters">No items match these filters.</template>
          <template v-else-if="filter === 'pending'">Inbox zero — nothing to review.</template>
          <template v-else-if="filter === 'archived'">No archived items.</template>
          <template v-else>Nothing here.</template>
        </div>
        <div
          v-for="item in hasSnapshot ? items : []"
          :key="item.id"
          class="kx-item"
          :class="{ active: selectedId === item.id, unread: isUnread(item), selected: selectedSet.has(item.id) }"
          @click="selectItem(item.id)"
        >
          <input
            type="checkbox"
            class="kx-check"
            :data-testid="`inbox-select-${item.id}`"
            :aria-label="`Select ${item.title}`"
            :checked="selectedSet.has(item.id)"
            @click.stop
            @change="toggleSelect(item.id)"
          />
          <button
            type="button"
            class="kx-item-btn"
            @click.stop="selectItem(item.id)"
          >
            <span class="kx-priority-dot" :class="[priorityClass(item.priority), { 'kx-read-dot': !isUnread(item) }]" />
            <div class="kx-item-main">
              <div class="kx-item-line">
                <span class="kx-item-title" :class="{ pending: item.status === 'pending', unread: isUnread(item) }" :title="item.title">
                  {{ item.title }}
                </span>
                <span class="kx-time" :title="absoluteTime(item.created_at)">{{ relativeTime(item.created_at) }}</span>
              </div>
              <span v-if="previews.get(item.id)" class="kx-preview" :title="previews.get(item.id)">{{ previews.get(item.id) }}</span>
              <div v-if="item.status !== 'pending' || isArchived(item)" class="kx-item-badges">
                <Tag
                  v-if="item.status !== 'pending'"
                  severity="secondary"
                  :value="statusLabel(item)"
                  class="kx-status kx-tag-sm"
                />
                <Tag
                  v-if="isArchived(item)"
                  severity="secondary"
                  value="Archived"
                  class="kx-status kx-tag-sm"
                />
              </div>
            </div>
          </button>
        </div>
      </aside>

      <section v-show="!narrow || reading" class="kx-detail-pane">
        <div v-if="linkError" class="kx-detail-empty" role="alert" data-testid="inbox-link-error">
          {{ linkError }}
        </div>
        <div v-else-if="hasSnapshot && items.length && !selected" class="kx-detail-empty">
          Select an item to view it.
        </div>
        <div v-else-if="hasSnapshot && selected" class="kx-detail-card">
          <InboxItem
            :item="selected"
            :tag="tagFor(selected)"
            :icon="kindOf(selected.item_type)?.icon"
            :type-label="kindOf(selected.item_type)?.name"
            :actions="kindOf(selected.item_type)?.actions"
            :action-owner="kindOf(selected.item_type)?.action_owner"
            :resolving="resolvingId === selected.id"
            :resolving-action="resolvingAction"
            :state-busy="stateBusy || bulkBusy"
            :position="position"
            :count="items.length"
            @resolve="resolve"
            @delete="del"
            @mark-read="({ id, read }) => updateItemState(id, { read })"
            @archive="({ id, archived }) => updateItemState(id, { archived })"
            @refresh="load"
            @step="step"
          />
        </div>
      </section>
    </main>
  </div>
</template>
