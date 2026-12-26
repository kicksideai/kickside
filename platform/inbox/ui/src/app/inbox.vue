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
const kindOf = (t: string): Kind | undefined => kinds.value[t]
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
    typeError.value = ''
  } catch (cause) { typeError.value = errMsg(cause, 'Could not load inbox item types.') }
}

function matchesFilter(item: Item): boolean {
  if (filter.value === 'all') return true
  if (filter.value === 'archived') return isArchived(item)
  if (isArchived(item)) return false
  return filter.value === 'resolved' ? item.status !== 'pending' : item.status === filter.value
}

function reconcile(projected: Item[], counts: Stats, total: number, acknowledge = true): void {
  if (acknowledge) {
    for (const item of projected) {
      if (item.status !== 'pending') resolutions.delete(item.id)
    }
  }
  if (!resolutions.size) resolvedCountFloor = 0
  const merged = new Map(projected.map(item => [item.id, item]))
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
  const now = Math.floor(Date.now() / 1000)
  patchLocalItem(item.id, { is_read: true, read_at: now })
  if (stats.value.unread_count && stats.value.unread_count > 0 && !isArchived(item)) {
    stats.value = { ...stats.value, unread_count: stats.value.unread_count - 1 }
  }
  try {
    await api.post(`/api/v1/inbox/${encodeURIComponent(item.id)}/state`, { read: true })
  } catch {
    // Non-blocking: the next reload reconciles authoritative server state.
  }
}

function selectItem(id: string) {
  const left = selected.value
  if (narrow.value) listPlace = listPane.value?.scrollTop || 0
  clearLink()
  selectedId.value = id
  const chosen = items.value.find(item => item.id === id)
  void autoMarkRead(chosen)
  // An item that ended while it was open gives up its row now.
  if (left && left.id !== id && !matchesFilter(left)) void load()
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
  error.value = ''
  stateBusy.value = true
  try {
    const { data } = await api.post(`/api/v1/inbox/${encodeURIComponent(id)}/state`, patch)
    if (disposed) return
    if (isRecord(data) && isItem(data.item)) {
      patchLocalItem(id, data.item)
    } else {
      const now = Math.floor(Date.now() / 1000)
      const local: Partial<Item> = {}
      if (patch.read !== undefined) { local.is_read = patch.read; local.read_at = patch.read ? now : undefined }
      if (patch.archived !== undefined) { local.is_archived = patch.archived; local.archived_at = patch.archived ? now : undefined }
      patchLocalItem(id, local)
    }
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
  if (!selectedIds.value.length || bulkBusy.value) return
  error.value = ''
  bulkBusy.value = true
  const ids = [...selectedIds.value]
  try {
    await api.post('/api/v1/inbox/bulk', { action, ids })
    if (disposed) return
    selectedIds.value = []
    if ((action === 'archive' || action === 'unarchive' || action === 'dismiss' || action === 'delete')
      && ids.includes(selectedId.value)) {
      clearLink()
      selectedId.value = ''
    }
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not complete bulk action.')
  } finally {
    bulkBusy.value = false
  }
}

async function resolve(payload: { id: string; action: string; form?: Record<string, unknown> }) {
  error.value = ''
  resolvingId.value = payload.id
  resolvingAction.value = payload.action
  const initialResolvedCount = stats.value.resolved_count || 0
  try {
    const body = payload.form ? { form: payload.form } : undefined
    const { data } = await api.post(`/api/v1/inbox/${encodeURIComponent(payload.id)}/${encodeURIComponent(payload.action)}`, body)
    if (disposed) return
    if (!isRecord(data) || data.success !== true || !isItem(data.item)
      || data.item.id !== payload.id || data.item.status === 'pending' || data.item.action !== payload.action) {
      throw new Error('Invalid inbox resolution response.')
    }
    ++requestId
    clearLink()
    // Side by side the next item opens; alone, the person reads the outcome.
    if (narrow.value) linkedItem.value = data.item
    resolutions.set(payload.id, data.item)
    resolvedCountFloor = Math.max(resolvedCountFloor + 1, initialResolvedCount + 1)
    reconcile(items.value, stats.value, totalCount.value, false)
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not resolve this item.')
  } finally {
    resolvingId.value = ''
    resolvingAction.value = ''
  }
}

async function del(id: string) {
  error.value = ''
  try {
    await api.delete(`/api/v1/inbox/${encodeURIComponent(id)}`)
    resolutions.delete(id)
    if (!resolutions.size) resolvedCountFloor = 0
    selectedIds.value = selectedIds.value.filter(x => x !== id)
    clearLink()
    if (selectedId.value === id) {
      if (narrow.value) back()
      else selectedId.value = ''
    }
    await load()
  } catch (e) {
    error.value = errMsg(e, 'Could not delete this item.')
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
              :disabled="bulkBusy"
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
            <button type="button" class="kx-bulk-btn" data-testid="inbox-bulk-mark-read" :disabled="bulkBusy" title="Mark read" @click="runBulk('mark_read')">
              <Icon icon="tabler:mail-opened" aria-hidden="true" />
              <span>Read</span>
            </button>
            <button type="button" class="kx-bulk-btn" data-testid="inbox-bulk-mark-unread" :disabled="bulkBusy" title="Mark unread" @click="runBulk('mark_unread')">
              <Icon icon="tabler:mail" aria-hidden="true" />
              <span>Unread</span>
            </button>
            <button
              type="button"
              class="kx-bulk-btn"
              data-testid="inbox-bulk-archive"
              :disabled="bulkBusy"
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
              :disabled="bulkBusy"
              title="Dismiss"
              @click="runBulk('dismiss')"
            >
              <Icon icon="tabler:check" aria-hidden="true" />
              <span>Dismiss</span>
            </button>
            <button type="button" class="kx-bulk-btn kx-bulk-danger" data-testid="inbox-bulk-delete" :disabled="bulkBusy" title="Delete" @click="runBulk('delete')">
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
            :key="selected.id"
            :item="selected"
            :tag="kindOf(selected.item_type)?.component_tag"
            :icon="kindOf(selected.item_type)?.icon"
            :type-label="kindOf(selected.item_type)?.name"
            :actions="kindOf(selected.item_type)?.actions"
            :action-owner="kindOf(selected.item_type)?.action_owner"
            :resolving="resolvingId === selected.id"
            :resolving-action="resolvingAction"
            :state-busy="stateBusy"
            @resolve="resolve"
            @delete="del"
            @mark-read="({ id, read }) => updateItemState(id, { read })"
            @archive="({ id, archived }) => updateItemState(id, { archived })"
            @refresh="load"
          />
        </div>
      </section>
    </main>
  </div>
</template>
