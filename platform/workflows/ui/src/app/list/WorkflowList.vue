<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useComponentDeletion } from '@kickside/ui-kit/useComponentDeletion'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'
import Dialog from 'primevue/dialog'
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useHostVisibilityRefresh, useProps } from '@wippy-fe/webcomponent-vue'
import {
  applyCommands,
  createWorkflow,
  createWorkflowGroup,
  deleteWorkflow,
  deleteWorkflowGroup,
  humanError,
  listWorkflowGroups,
  listWorkflows,
  setWorkflowGroup,
  setWorkflowLabels,
  updateWorkflowGroup,
} from '../api/api'
import { restoreOverlayFocusAfterHide } from '../overlay-focus'
import type { WorkflowGroup, WorkflowGroupColor, WorkflowSummary } from '../types'
import type { GroupByMode, ListItem, ListViewMode, StatusFilter, WorkflowRow, WorkflowSection } from './workflow-row'
import { groupByFolder, groupByStatus, mapWorkflowRows } from './workflow-row'
import { allLabels, groupByLabel, NO_LABEL_KEY } from './workflow-labels'
import { WorkflowCreateFlow } from './create-flow'
import { boundaryScaffold } from './boundary-scaffold'
import WorkflowListHeader from './WorkflowListHeader.vue'
import WorkflowTable from './WorkflowTable.vue'
import WorkflowCards from './WorkflowCards.vue'
import ImportModal from './ImportModal.vue'
import { mountWorkflowShare, type WorkflowShareHandle } from '../share'

const emit = defineEmits<{ (e: 'open', id: string, title?: string): void }>()

const props = useProps<Record<string, unknown>>()
const parentId = computed(() => {
  const v = props.value || {}
  const camel = typeof v.parentId === 'string' ? v.parentId : ''
  return camel.trim()
})

const COLLAPSE_STORAGE_KEY = 'kickside.workflows.collapsedGroups'
function readCollapsed(): Set<string> {
  try {
    const raw = localStorage.getItem(COLLAPSE_STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set()
  } catch {
    return new Set()
  }
}
function saveCollapsed(set: Set<string>) {
  try {
    localStorage.setItem(COLLAPSE_STORAGE_KEY, JSON.stringify([...set]))
  } catch {
    // Ignore storage quota / sandbox restrictions
  }
}

const rows = ref<WorkflowSummary[]>([])
const folders = ref<WorkflowGroup[]>([])
const loading = ref(true)
const listError = ref('')
const listLoaded = ref(false)
const loadingList = computed(() => loading.value && rows.value.length === 0)
const error = ref('')
const labelError = ref('')
const q = ref('')
const selectedLabels = ref<string[]>([])
const statusFilter = ref<StatusFilter>(null)
const groupBy = ref<GroupByMode>('folder')
const viewMode = ref<ListViewMode>('list')
const collapsedKeys = ref<Set<string>>(readCollapsed())

const newTitle = ref('')
const newLabel = ref('')
const submitting = ref(false)
const createOpen = ref(false)
const importOpen = ref(false)

// Folder create / rename modal
const folderModalOpen = ref(false)
const folderEditId = ref<string | null>(null)
const folderName = ref('')
const folderColor = ref<WorkflowGroupColor>('coral')
const folderBusy = ref(false)
const folderColors: WorkflowGroupColor[] = ['coral', 'blue', 'emerald', 'amber', 'violet', 'slate']

const shareTarget = ref<WorkflowRow | null>(null)
const shareHost = ref<HTMLElement | null>(null)
const rootEl = ref<HTMLElement | null>(null)
const overlayInvoker = ref<HTMLElement | null>(null)
const overlayFallback = ref<HTMLElement | null>(null)
let overlayFocusGeneration = 0

function rememberOverlayInvoker(fallback: HTMLElement | null = null) {
  overlayFocusGeneration += 1
  const root = rootEl.value?.getRootNode() as ShadowRoot | undefined
  overlayInvoker.value = root?.activeElement instanceof HTMLElement ? root.activeElement : null
  overlayFallback.value = fallback
}

async function restoreOverlayFocusFallback() {
  const generation = overlayFocusGeneration
  const target = overlayInvoker.value
  const fallback = overlayFallback.value
  await nextTick()
  const root = rootEl.value?.getRootNode() as ShadowRoot | undefined
  const restored = await restoreOverlayFocusAfterHide({
    root: root ?? null,
    target,
    fallback,
    isCurrent: () => generation === overlayFocusGeneration,
  })
  if (!restored) return
  overlayFocusGeneration += 1
  overlayInvoker.value = null
  overlayFallback.value = null
}

const createFlow = new WorkflowCreateFlow({
  createWorkflow: (title, parent) => createWorkflow(title, parent),
  applyScaffold: (id) => applyCommands(id, boundaryScaffold()).then(() => {}),
  setLabels: (id, labels) => setWorkflowLabels(id, labels).then(() => {}),
  deleteWorkflow: (id) => deleteWorkflow(id),
})

const allRows = computed(() => mapWorkflowRows(rows.value))
const labelVocab = computed(() => allLabels(allRows.value))

const labelCounts = computed(() => {
  const counts = new Map<string, { label: string; count: number }>()
  for (const row of allRows.value) {
    for (const lbl of row.labels) {
      const key = lbl.toLowerCase()
      const existing = counts.get(key)
      if (existing) existing.count += 1
      else counts.set(key, { label: lbl, count: 1 })
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }))
})

const filteredRows = computed(() => {
  const ql = q.value.trim().toLowerCase()
  return allRows.value.filter((r) => {
    if (statusFilter.value && r.status.filterKey !== statusFilter.value) return false
    if (selectedLabels.value.length > 0) {
      const rowLabels = new Set(r.labels.map((l) => l.toLowerCase()))
      for (const req of selectedLabels.value) {
        if (!rowLabels.has(req.toLowerCase())) return false
      }
    }
    if (ql) {
      const hay = `${r.title} ${r.description} ${r.groupName} ${r.labels.join(' ')} ${r.id}`.toLowerCase()
      if (!hay.includes(ql)) return false
    }
    return true
  })
})

const hasActiveFilters = computed(() => !!statusFilter.value || selectedLabels.value.length > 0)

function sectionSummary(sectionRows: WorkflowRow[]): string {
  if (!sectionRows.length) return 'Empty — drop workflows here'
  const pub = sectionRows.filter((r) => r.status.published).length
  const drafts = sectionRows.length - pub
  return [pub > 0 ? `${pub} published` : '', drafts > 0 ? `${drafts} draft` : ''].filter(Boolean).join(' · ')
}

const sections = computed<WorkflowSection[]>(() => {
  if (groupBy.value === 'flat') {
    return [{
      key: '__flat__',
      folderId: undefined,
      header: '',
      color: 'slate',
      empty: false,
      editable: false,
      rows: filteredRows.value,
    }]
  }
  if (groupBy.value === 'folder') {
    const showEmpty = !q.value.trim() && !hasActiveFilters.value
    return groupByFolder(filteredRows.value, folders.value, showEmpty)
  }
  if (groupBy.value === 'status') {
    return groupByStatus(filteredRows.value)
  }
  return groupByLabel(filteredRows.value).map((g) => ({
    key: `label:${g.key}`,
    folderId: undefined,
    header: g.header,
    color: g.key === NO_LABEL_KEY ? 'slate' : 'coral',
    empty: g.key === NO_LABEL_KEY,
    editable: false,
    rows: g.rows,
  }))
})

const showGroupHeaders = computed(() => {
  if (groupBy.value === 'flat') return false
  // When in folder mode with zero user-created folders, render cleanly as a flat list
  // without an unnecessary lone "Uncategorized" header.
  if (groupBy.value === 'folder' && folders.value.length === 0) return false
  return true
})

const listItems = computed<ListItem[]>(() => {
  if (!showGroupHeaders.value) {
    return filteredRows.value.map((row) => ({ kind: 'row', key: row.id, row }))
  }
  const items: ListItem[] = []
  for (const s of sections.value) {
    const collapsed = collapsedKeys.value.has(s.key)
    items.push({
      kind: 'header',
      key: s.key,
      header: s.header,
      empty: s.empty,
      count: s.rows.length,
      color: s.color,
      folderId: s.folderId,
      editable: s.editable,
      summary: sectionSummary(s.rows),
      collapsed,
    })
    if (!collapsed) {
      for (const row of s.rows) {
        items.push({ kind: 'row', key: `${s.key}:${row.id}`, row })
      }
    }
  }
  return items
})

const totalCount = computed(() => rows.value.length)

function toggleGroup(key: string) {
  const next = new Set(collapsedKeys.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  collapsedKeys.value = next
  saveCollapsed(next)
}

function onLabelsSaved(id: string, labels: string[]) {
  rows.value = rows.value.map((r) => (r.id === id ? { ...r, labels } : r))
}

async function moveToFolder(workflowId: string, folderId: string | null) {
  error.value = ''
  const targetFolder = folderId ? folders.value.find((f) => f.id === folderId) ?? null : null
  const prevRows = rows.value
  // Optimistic update
  rows.value = rows.value.map((r) =>
    r.id === workflowId
      ? {
          ...r,
          group_id: folderId,
          group_name: targetFolder?.name ?? undefined,
          group_color: targetFolder?.color ?? undefined,
        }
      : r,
  )
  try {
    await setWorkflowGroup(workflowId, folderId)
  } catch (e) {
    rows.value = prevRows
    error.value = humanError(e, 'Couldn’t move this Workflow.')
  }
}

function openCreateFolder() {
  rememberOverlayInvoker()
  folderEditId.value = null
  folderName.value = ''
  folderColor.value = 'coral'
  error.value = ''
  folderModalOpen.value = true
}

function openRenameFolder(id: string) {
  const f = folders.value.find((x) => x.id === id)
  if (!f) return
  rememberOverlayInvoker()
  folderEditId.value = f.id
  folderName.value = f.name
  folderColor.value = f.color
  error.value = ''
  folderModalOpen.value = true
}

function closeFolderModal() {
  folderModalOpen.value = false
  void restoreOverlayFocusFallback()
}

async function saveFolderModal() {
  const name = folderName.value.trim()
  if (!name || folderBusy.value) return
  folderBusy.value = true
  error.value = ''
  try {
    if (folderEditId.value) {
      const updated = await updateWorkflowGroup(folderEditId.value, { name, color: folderColor.value })
      folders.value = folders.value.map((f) => (f.id === updated.id ? { ...f, ...updated } : f))
      rows.value = rows.value.map((r) =>
        r.group_id === updated.id ? { ...r, group_name: updated.name, group_color: updated.color } : r,
      )
    } else {
      const created = await createWorkflowGroup(name, folderColor.value)
      folders.value = [...folders.value, created]
      groupBy.value = 'folder'
    }
    folderModalOpen.value = false
  } catch (e) {
    error.value = humanError(e, 'Couldn’t save folder.')
  } finally {
    folderBusy.value = false
  }
}

async function handleDeleteFolder(id: string) {
  error.value = ''
  try {
    await deleteWorkflowGroup(id)
    folders.value = folders.value.filter((f) => f.id !== id)
    rows.value = rows.value.map((r) =>
      r.group_id === id ? { ...r, group_id: null, group_name: undefined, group_color: undefined } : r,
    )
  } catch (e) {
    error.value = humanError(e, 'Couldn’t delete folder.')
  }
}

function clearFilters() {
  statusFilter.value = null
  selectedLabels.value = []
}

function removeLabelFilter(label: string) {
  selectedLabels.value = selectedLabels.value.filter((l) => l.toLowerCase() !== label.toLowerCase())
}

const beginLoad = latestRequest()
async function load() {
  const current = beginLoad()
  loading.value = true
  listError.value = ''
  try {
    const listed = await listWorkflows({ includeInterfaces: false, includePreviews: true, limit: 100 })
    if (!current()) return
    rows.value = listed
    listLoaded.value = true
    const grpRes = await listWorkflowGroups().catch(() => null)
    if (current() && grpRes) {
      folders.value = grpRes.groups
    }
  } catch (e) {
    if (current()) listError.value = humanError(e, 'Couldn’t load your Workflows.')
  } finally {
    if (current()) loading.value = false
  }
}

const canCreate = computed(() => !!newTitle.value.trim() && !submitting.value)

function startCreate() {
  rememberOverlayInvoker()
  newTitle.value = ''
  newLabel.value = ''
  error.value = ''
  createOpen.value = true
}
function closeCreate() {
  createOpen.value = false
  void restoreOverlayFocusFallback()
  if (createFlow.pendingDraftId) createFlow.abandon().then(load)
}

async function submitCreate() {
  if (!createOpen.value || submitting.value) return
  const title = newTitle.value.trim()
  if (!title) { error.value = 'Name your Workflow first.'; return }
  submitting.value = true
  error.value = ''
  try {
    const id = await createFlow.create(title, newLabel.value, parentId.value || undefined)
    createOpen.value = false
    emit('open', id, title)
  } catch (e) {
    error.value = humanError(e, 'Couldn’t create the Workflow.')
  } finally {
    submitting.value = false
  }
}

const deleteTarget = ref<WorkflowRow | null>(null)
const deleteBusy = ref(false)
const focusAfterDelete = ref(false)
const dialogPt = {
  header: { class: 'kx-modal-head' },
  content: { style: 'padding: 0' },
  footer: { class: 'kx-modal-foot' },
}

function openImport() {
  rememberOverlayInvoker()
  importOpen.value = true
}
function closeImport() {
  importOpen.value = false
  void restoreOverlayFocusFallback()
}
function askDelete(row: WorkflowRow) {
  const actions = Array.from(rootEl.value?.querySelectorAll<HTMLElement>('button[aria-label]') ?? [])
    .find((button) => button.getAttribute('aria-label') === `Actions for ${row.title}`) ?? null
  rememberOverlayInvoker(actions)
  focusAfterDelete.value = false
  deleteTarget.value = row
}
function cancelDelete() {
  focusAfterDelete.value = false
  deleteTarget.value = null
  void restoreOverlayFocusFallback()
}
async function focusDeleteFallback() {
  if (!focusAfterDelete.value) return
  focusAfterDelete.value = false
  await nextTick()
  rootEl.value?.querySelector<HTMLElement>('button[aria-label^="Actions for"]')?.focus()
  overlayFocusGeneration += 1
  overlayInvoker.value = null
  overlayFallback.value = null
}
async function confirmDelete() {
  const row = deleteTarget.value
  if (!row || deleteBusy.value) return
  deleteBusy.value = true
  error.value = ''
  try {
    await deleteWorkflow(row.id)
    acceptDeletion(row.id)
    await load()
    focusAfterDelete.value = true
    deleteTarget.value = null
  } catch (e) {
    error.value = humanError(e, 'Couldn’t delete this Workflow.')
  } finally {
    deleteBusy.value = false
  }
}

let shareHandle: WorkflowShareHandle | null = null
let shareSeq = 0
let shareAlive = true

async function openShare(row: WorkflowRow) {
  const actions = Array.from(rootEl.value?.querySelectorAll<HTMLElement>('button[aria-label]') ?? [])
    .find((button) => button.getAttribute('aria-label') === `Actions for ${row.title}`) ?? null
  rememberOverlayInvoker(actions)
  shareHandle?.dispose()
  shareHandle = null
  const seq = ++shareSeq
  shareTarget.value = row
  await nextTick()
  if (!shareAlive || seq !== shareSeq || !shareHost.value) return
  const handle = await mountWorkflowShare(shareHost.value, row.id, row.title, closeShare, (msg) => {
    error.value = msg
  })
  if (!shareAlive || seq !== shareSeq || !shareTarget.value) {
    handle?.dispose()
    return
  }
  shareHandle = handle
}
function closeShare() {
  shareSeq++
  shareHandle?.dispose()
  shareHandle = null
  shareTarget.value = null
  void restoreOverlayFocusFallback()
}
onBeforeUnmount(() => {
  shareAlive = false
  shareSeq++
  shareHandle?.dispose()
  shareHandle = null
})

function openRow(id: string) {
  const hit = rows.value.find((r) => r.id === id)
  emit('open', id, hit?.title)
}

useHostVisibilityRefresh(load)
const { acceptDeletion } = useComponentDeletion(rows, (row: WorkflowSummary) => row.id, undefined, load)
</script>

<template>
  <div ref="rootEl" class="wf-list kx">
    <WorkflowListHeader
      :total-count="listLoaded ? totalCount : null"
      :filtered-count="listLoaded ? filteredRows.length : null"
      :label-counts="labelCounts"
      :label-vocab="labelVocab"
      v-model:q="q"
      v-model:selected-labels="selectedLabels"
      v-model:status-filter="statusFilter"
      v-model:group-by="groupBy"
      v-model:view-mode="viewMode"
      @create-folder="openCreateFolder"
      @import="openImport"
      @create="startCreate"
    />

    <!-- Active filter strip: ONLY rendered when filters are applied (zero empty bar by default!) -->
    <div v-if="hasActiveFilters" class="wf-active-filters" role="region" aria-label="Active filters">
      <span class="wf-af-label">Active filters:</span>
      <span v-if="statusFilter" class="wf-af-pill">
        <span>Status: {{ statusFilter === 'published' ? 'Published' : statusFilter === 'edits' ? 'Draft edits' : 'Draft' }}</span>
        <button type="button" aria-label="Clear status filter" @click="statusFilter = null">×</button>
      </span>
      <span v-for="lbl in selectedLabels" :key="lbl" class="wf-af-pill">
        <span>Label: {{ lbl }}</span>
        <button type="button" :aria-label="`Remove label filter ${lbl}`" @click="removeLabelFilter(lbl)">×</button>
      </span>
      <button type="button" class="wf-af-clear" @click="clearFilters">Clear all</button>
    </div>

    <Message v-if="error" class="wf-banner" severity="error" @close="error = ''">{{ error }}</Message>
    <Message v-if="labelError" class="wf-banner" severity="error" @close="labelError = ''">{{ labelError }}</Message>

    <!-- Create / Rename Folder Dialog -->
    <Dialog
      :visible="folderModalOpen"
      :modal="true"
      :dismissable-mask="true"
      class="kx-modal"
      :pt="dialogPt"
      :aria-label="folderEditId ? 'Rename Folder' : 'New Folder'"
      @update:visible="(v) => { if (!v) closeFolderModal() }"
    >
      <template #header>
        <span class="kx-modal-head-icon"><Icon icon="tabler:folder-plus" aria-hidden="true" /></span>
        <div class="kx-modal-head-text" style="flex: 1">
          <div class="kx-modal-head-title">{{ folderEditId ? 'Rename folder' : 'New workflow folder' }}</div>
          <div class="kx-modal-head-sub">Group related workflows together. Deleting a folder keeps its workflows.</div>
        </div>
      </template>
      <div class="kx-modal-body">
        <div class="kx-field">
          <label class="kx-field-lbl">Folder name</label>
          <InputText
            v-model="folderName"
            class="kx-input"
            type="text"
            placeholder="e.g. Revenue & Deal Desk"
            aria-label="Folder name"
            autofocus
            @keydown.enter="saveFolderModal"
          />
        </div>
        <div class="kx-field">
          <label class="kx-field-lbl">Color marker</label>
          <div class="wf-color-picker" role="radiogroup" aria-label="Folder color">
            <button
              v-for="c in folderColors"
              :key="c"
              type="button"
              class="wf-color-opt"
              :class="[`wf-dot--${c}`, folderColor === c && 'is-selected']"
              :aria-label="c"
              :aria-checked="folderColor === c"
              role="radio"
              @click="folderColor = c"
            />
          </div>
        </div>
      </div>
      <template #footer>
        <Button severity="secondary" outlined @click="closeFolderModal">Cancel</Button>
        <Button :disabled="!folderName.trim() || folderBusy" :loading="folderBusy" @click="saveFolderModal">
          <span>{{ folderEditId ? 'Save changes' : 'Create folder' }}</span>
        </Button>
      </template>
    </Dialog>

    <!-- New Workflow Dialog -->
    <Dialog
      :visible="createOpen"
      :modal="true"
      :dismissable-mask="true"
      class="kx-modal"
      :pt="dialogPt"
      aria-label="New Workflow"
      @update:visible="(v) => { if (!v) closeCreate() }"
    >
      <template #header>
        <span class="kx-modal-head-icon"><Icon icon="tabler:route" aria-hidden="true" /></span>
        <div class="kx-modal-head-text" style="flex: 1">
          <div class="kx-modal-head-title">New Workflow</div>
          <div class="kx-modal-head-sub">Start with inputs and a result. Add an Error exit only when you need one.</div>
        </div>
      </template>
      <div class="kx-modal-body">
        <div class="kx-field">
          <label class="kx-field-lbl">Name</label>
          <InputText
            v-model="newTitle"
            class="kx-input"
            type="text"
            placeholder="Name your Workflow"
            aria-label="Workflow name"
            autofocus
            @keydown.enter="submitCreate"
          />
        </div>
        <div class="kx-field">
          <label class="kx-field-lbl">Label <span class="kx-field-opt">optional</span></label>
          <InputText
            v-model="newLabel"
            class="kx-input"
            type="text"
            placeholder="e.g. sales"
            aria-label="Workflow label"
            @keydown.enter="submitCreate"
          />
        </div>
        <p v-if="parentId" class="wf-create-place">
          <Icon icon="tabler:folder" aria-hidden="true" />
          <span>Placed in the selected folder.</span>
        </p>
      </div>
      <template #footer>
        <Button severity="secondary" outlined @click="closeCreate">Cancel</Button>
        <Button :disabled="!canCreate" :loading="submitting" @click="submitCreate">
          <Icon v-if="!submitting" icon="tabler:check" aria-hidden="true" />
          <span>Create</span>
        </Button>
      </template>
    </Dialog>

    <ImportModal
      :open="importOpen"
      @close="closeImport"
      @open="(id) => emit('open', id)"
    />

    <Dialog
      :visible="!!deleteTarget"
      :modal="true"
      :dismissable-mask="true"
      class="kx-modal wf-del-modal"
      :pt="dialogPt"
      aria-label="Delete Workflow"
      @update:visible="(v) => { if (!v) cancelDelete() }"
      @after-hide="focusDeleteFallback"
    >
      <template #header>
        <span class="kx-modal-head-icon wf-del-icon"><Icon icon="tabler:trash" aria-hidden="true" /></span>
        <div class="kx-modal-head-text" style="flex: 1">
          <div class="kx-modal-head-title">Delete Workflow</div>
          <div class="kx-modal-head-sub">This removes the Workflow and its history. It can’t be undone.</div>
        </div>
      </template>
      <div class="kx-modal-body">
        <p class="wf-del-note">Delete <strong>{{ deleteTarget?.title }}</strong>?</p>
      </div>
      <template #footer>
        <Button severity="secondary" outlined @click="cancelDelete">Cancel</Button>
        <Button severity="danger" :disabled="deleteBusy" :loading="deleteBusy" @click="confirmDelete">
          <Icon v-if="!deleteBusy" icon="tabler:trash" aria-hidden="true" />
          <span>Delete</span>
        </Button>
      </template>
    </Dialog>

    <main class="kx-body" :class="{ 'kx-body--state': !loadingList && !filteredRows.length }">
      <Message v-if="listError && rows.length" class="wf-banner" severity="error">
        {{ listError }}
        <Button label="Retry" size="small" text @click="load" />
      </Message>

      <div v-if="loadingList" role="status" aria-label="Loading Workflows">
        <div class="wf-list-skeleton" aria-hidden="true">
          <div v-for="row in 3" :key="row" class="wf-list-skeleton-row">
            <Skeleton width="2rem" height="2rem" animation="none" />
            <Skeleton width="min(12rem, 45%)" height="0.875rem" animation="none" />
          </div>
        </div>
      </div>

      <div v-else-if="listError && !rows.length" class="kx-empty" role="alert">
        <p class="kx-empty-title">Couldn’t load Workflows</p>
        <p class="kx-empty-sub">{{ listError }}</p>
        <Button label="Retry" @click="load" />
      </div>

      <div v-else-if="!filteredRows.length && !q.trim() && !hasActiveFilters" class="kx-empty">
        <div class="kx-empty-ico"><Icon icon="tabler:route" aria-hidden="true" /></div>
        <p class="kx-empty-title">No Workflows yet</p>
        <p class="kx-empty-sub">Create a Workflow from typed Blocks, then publish it when it’s ready.</p>
      </div>

      <div v-else-if="!filteredRows.length" class="kx-empty">
        <div class="kx-empty-ico"><Icon icon="tabler:search" aria-hidden="true" /></div>
        <p class="kx-empty-title">No matching Workflows</p>
        <p class="kx-empty-sub">{{ hasActiveFilters ? 'Try clearing one of your active status or label filters.' : `Nothing matches "${q}".` }}</p>
        <Button v-if="hasActiveFilters" severity="secondary" outlined label="Clear filters" @click="clearFilters" />
      </div>

      <WorkflowCards
        v-else-if="viewMode === 'cards'"
        :sections="sections"
        :collapsed-keys="collapsedKeys"
        :folders="folders"
        :all-labels="labelVocab"
        :draggable="groupBy === 'folder' && folders.length > 0"
        :show-headers="showGroupHeaders"
        @open="openRow"
        @labels-saved="onLabelsSaved"
        @label-error="(m) => labelError = m"
        @export-error="(m) => error = m"
        @share="openShare"
        @ask-delete="askDelete"
        @toggle-group="toggleGroup"
        @move-to-folder="moveToFolder"
        @rename-folder="openRenameFolder"
        @delete-folder="handleDeleteFolder"
      />

      <WorkflowTable
        v-else
        :items="listItems"
        :folders="folders"
        :all-labels="labelVocab"
        :show-folder-col="groupBy !== 'folder' && folders.length > 0"
        :draggable="groupBy === 'folder' && folders.length > 0"
        @open="openRow"
        @labels-saved="onLabelsSaved"
        @label-error="(m) => labelError = m"
        @export-error="(m) => error = m"
        @share="openShare"
        @ask-delete="askDelete"
        @toggle-group="toggleGroup"
        @move-to-folder="moveToFolder"
        @rename-folder="openRenameFolder"
        @delete-folder="handleDeleteFolder"
      />
    </main>

    <div v-if="shareTarget" ref="shareHost"></div>
  </div>
</template>
