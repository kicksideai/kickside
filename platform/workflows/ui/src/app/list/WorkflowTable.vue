<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import ComponentDeletion from '@kickside/ui-kit/ComponentDeletion.vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'
import Tag from 'primevue/tag'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import { computed, nextTick, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { exportWorkflow, humanError, setWorkflowLabels } from '../api/api'
import { downloadJson, flowFilename } from '../mapping/portable'
import { addLabel, removeLabel } from './workflow-labels'
import { normalizeLabels } from '../domain/workflow-labels'
import type { WorkflowGroup, WorkflowPreviewKind } from '../types'
import type { ListItem, WorkflowRow } from './workflow-row'
import MiniDagPreview from './MiniDagPreview.vue'

type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary'

function workflowStatusSeverity(tone: WorkflowRow['status']['tone']): TagSeverity {
  return tone === 'published' ? 'success' : 'warn'
}

function runStatusSeverity(row: WorkflowRow): TagSeverity {
  if (!row.lastRun.present) return 'secondary'
  if (row.lastRun.tone === 'ok') return 'success'
  if (row.lastRun.tone === 'error') return 'danger'
  return 'info'
}

function previewKindIcon(k: WorkflowPreviewKind): string {
  switch (k) {
    case 'trigger': return 'tabler:player-play'
    case 'agent': return 'tabler:robot'
    case 'condition': return 'tabler:git-branch'
    case 'tool': return 'tabler:code'
    case 'review': return 'tabler:inbox'
    case 'subflow': return 'tabler:subtask'
    case 'end': return 'tabler:check'
    default: return 'tabler:bolt'
  }
}

const props = withDefaults(defineProps<{
  items: ListItem[]
  folders?: WorkflowGroup[]
  allLabels?: string[]
  showFolderCol?: boolean
  draggable?: boolean
}>(), {
  folders: () => [],
  allLabels: () => [],
  showFolderCol: false,
  draggable: false,
})

const emit = defineEmits<{
  (e: 'open', id: string): void
  (e: 'labels-saved', id: string, labels: string[]): void
  (e: 'label-error', message: string): void
  (e: 'export-error', message: string): void
  (e: 'share', row: WorkflowRow, invoker: HTMLElement | null): void
  (e: 'ask-delete', row: WorkflowRow, invoker: HTMLElement | null): void
  (e: 'toggle-group', key: string): void
  (e: 'move-to-folder', workflowId: string, folderId: string | null): void
  (e: 'rename-folder', folderId: string): void
  (e: 'delete-folder', folderId: string): void
}>()

// ── Single Shared Anchored Popovers (1 instance total regardless of 500 rows!) ──
const activeLabelsRowId = ref<string | null>(null)
const labelsAnchor = ref<HTMLElement | null>(null)
const labelDraft = ref('')
const labelBusy = ref('')
const labelInputRef = ref<{ $el?: HTMLElement } | null>(null)

const labelsPopoverOpen = computed({
  get: () => activeLabelsRowId.value !== null,
  set: (v: boolean) => { if (!v) closeLabelPopover() },
})

const activeLabelsRow = computed(() => findRow(activeLabelsRowId.value))

const activeDagRowId = ref<string | null>(null)
const dagAnchor = ref<HTMLElement | null>(null)
const dagPopoverOpen = computed({
  get: () => activeDagRowId.value !== null,
  set: (v: boolean) => { if (!v) closeDagPopover() },
})
const activeDagRow = computed(() => findRow(activeDagRowId.value))

const openMenuFor = ref<string | null>(null)
const exportBusy = ref('')
const rowMenuInvoker = ref<HTMLElement | null>(null)
const rowMenuOpen = computed({
  get: () => openMenuFor.value !== null,
  set: (v: boolean) => { if (!v) closeRowMenu() },
})
const activeMenuRow = computed(() => findRow(openMenuFor.value))

// Drag & Drop state (Folder grouping mode)
const draggedWfId = ref<string | null>(null)
const dragOverKey = ref<string | null>(null)

function findRow(id: string | null): WorkflowRow | null {
  if (!id) return null
  const found = props.items.find((candidate) => candidate.kind === 'row' && candidate.row.id === id)
  return found?.kind === 'row' ? found.row : null
}

function openLabelPopover(id: string, event: Event) {
  event.stopPropagation()
  closeRowMenu()
  closeDagPopover()
  if (activeLabelsRowId.value === id) {
    closeLabelPopover()
    return
  }
  activeLabelsRowId.value = id
  labelsAnchor.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  labelDraft.value = ''
  emit('label-error', '')
  nextTick(() => {
    const el = labelInputRef.value?.$el
    if (el instanceof HTMLInputElement) el.focus()
  })
}

function closeLabelPopover() {
  activeLabelsRowId.value = null
  labelsAnchor.value = null
  labelDraft.value = ''
}

function openDagPopover(id: string, event: Event) {
  event.stopPropagation()
  closeRowMenu()
  closeLabelPopover()
  if (activeDagRowId.value === id) {
    closeDagPopover()
    return
  }
  activeDagRowId.value = id
  dagAnchor.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
}

function closeDagPopover() {
  activeDagRowId.value = null
  dagAnchor.value = null
}

const labelSuggestions = computed(() => {
  const row = activeLabelsRow.value
  if (!row) return []
  const assigned = new Set(row.labels.map((l) => l.toLowerCase()))
  const q = labelDraft.value.trim().toLowerCase()
  return props.allLabels
    .filter((l) => !assigned.has(l.toLowerCase()) && (!q || l.toLowerCase().includes(q)))
    .slice(0, 14)
})

async function saveLabels(id: string, next: string[]) {
  labelBusy.value = id
  emit('label-error', '')
  try {
    const saved = await setWorkflowLabels(id, next)
    emit('labels-saved', id, saved)
  } catch (e) {
    emit('label-error', humanError(e, 'Couldn’t update labels.'))
  } finally {
    labelBusy.value = ''
  }
}

async function addRowLabel(row: WorkflowRow, explicit?: string) {
  const value = explicit ?? labelDraft.value
  const current = normalizeLabels(row.labels)
  const next = addLabel(current, value)
  if (!explicit) labelDraft.value = ''
  if (next === current) return
  await saveLabels(row.id, next)
}

async function removeRowLabel(row: WorkflowRow, label: string) {
  await saveLabels(row.id, removeLabel(normalizeLabels(row.labels), label))
}

function toggleRowMenu(id: string, event: Event) {
  event.stopPropagation()
  closeLabelPopover()
  closeDagPopover()
  if (openMenuFor.value === id) {
    closeRowMenu()
    return
  }
  openMenuFor.value = id
  rowMenuInvoker.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
}

function closeRowMenu() {
  openMenuFor.value = null
  rowMenuInvoker.value = null
}

async function exportRow(row: WorkflowRow) {
  closeRowMenu()
  exportBusy.value = row.id
  emit('export-error', '')
  try {
    const artifact = await exportWorkflow(row.id)
    downloadJson(flowFilename(row.title), artifact)
  } catch (e) {
    emit('export-error', humanError(e, 'Couldn’t export this Workflow.'))
  } finally {
    exportBusy.value = ''
  }
}

function onDragStart(id: string, e: DragEvent) {
  if (!props.draggable) return
  draggedWfId.value = id
  e.dataTransfer?.setData('text/plain', id)
}

function onDragEnd() {
  draggedWfId.value = null
  dragOverKey.value = null
}

function onGroupDragOver(key: string, e: DragEvent) {
  if (!props.draggable || !draggedWfId.value) return
  e.preventDefault()
  dragOverKey.value = key
}

function onGroupDrop(folderId: string | null | undefined, e: DragEvent) {
  if (!props.draggable || folderId === undefined) return
  e.preventDefault()
  const wfId = draggedWfId.value || e.dataTransfer?.getData('text/plain') || ''
  draggedWfId.value = null
  dragOverKey.value = null
  if (wfId) emit('move-to-folder', wfId, folderId)
}

function hiddenLabelsTitle(labels: string[]): string {
  return labels.slice(2).join(', ')
}
</script>

<template>
  <div class="kx-list wf-table" :class="{ 'wf-table--with-folder': showFolderCol }" role="table" aria-label="Workflows">
    <div class="wf-table-head" role="row">
      <span role="columnheader">Workflow &amp; Labels</span>
      <span v-if="showFolderCol" role="columnheader">Folder</span>
      <span class="wf-col-flow" role="columnheader">Flow Preview</span>
      <span role="columnheader">Status</span>
      <span role="columnheader">Last run</span>
      <span role="columnheader" class="wf-th-right">Updated</span>
      <span role="columnheader" class="wf-sr-only">Actions</span>
    </div>

    <template v-for="item in items" :key="item.key">
      <div
        v-if="item.kind === 'header'"
        class="wf-group-head"
        :class="{
          'wf-group-head--empty': item.empty,
          'is-collapsed': item.collapsed,
          'is-drag-over': dragOverKey === item.key,
        }"
        role="row"
        tabindex="0"
        @click="emit('toggle-group', item.key)"
        @keydown.enter.prevent="emit('toggle-group', item.key)"
        @keydown.space.prevent="emit('toggle-group', item.key)"
        @dragover="onGroupDragOver(item.key, $event)"
        @dragleave="dragOverKey === item.key && (dragOverKey = null)"
        @drop="onGroupDrop(item.folderId, $event)"
      >
        <Icon icon="tabler:chevron-down" class="wf-group-chev" aria-hidden="true" />
        <span v-if="item.color" class="wf-folder-dot" :class="`wf-dot--${item.color}`" aria-hidden="true" />
        <Icon v-else :icon="item.empty ? 'tabler:tag-off' : 'tabler:tag'" aria-hidden="true" />
        <span class="wf-group-title" :title="item.header">{{ item.header }}</span>
        <span class="wf-group-count">{{ item.count }}</span>
        <span v-if="item.summary" class="wf-group-summary">{{ item.summary }}</span>
        <span v-if="item.editable && item.folderId" class="wf-group-actions" @click.stop>
          <button
            type="button"
            class="wf-group-act-btn"
            :aria-label="`Rename ${item.header}`"
            title="Rename folder"
            @click="emit('rename-folder', item.folderId)"
          >
            <Icon icon="tabler:pencil" aria-hidden="true" />
            <span>Rename</span>
          </button>
          <button
            type="button"
            class="wf-group-act-btn wf-group-act-btn--danger"
            :aria-label="`Delete ${item.header}`"
            title="Delete folder (keeps workflows)"
            @click="emit('delete-folder', item.folderId)"
          >
            <Icon icon="tabler:trash" aria-hidden="true" />
          </button>
        </span>
      </div>

      <div
        v-else
        class="kx-row wf-row"
        :class="{
          'kx-row-deleting': !!item.row.deleting_at,
          'is-dragging': draggedWfId === item.row.id,
        }"
        role="row"
        :tabindex="item.row.deleting_at ? -1 : 0"
        :aria-disabled="item.row.deleting_at ? 'true' : undefined"
        :draggable="draggable && !item.row.deleting_at"
        @dragstart="onDragStart(item.row.id, $event)"
        @dragend="onDragEnd"
        @click="!item.row.deleting_at && emit('open', item.row.id)"
        @keydown.enter.self="!item.row.deleting_at && emit('open', item.row.id)"
      >
        <!-- Primary cell: Drag grip + Icon + Title + Inline max-2 Labels + 1-line Description -->
        <span class="wf-row-main" role="cell">
          <span v-if="draggable" class="wf-drag-grip" aria-hidden="true" title="Drag to another folder">
            <Icon icon="tabler:grip-vertical" />
          </span>
          <span class="wf-row-ico"><Icon icon="tabler:route" aria-hidden="true" /></span>
          <span class="wf-row-text">
            <span class="wf-title-line">
              <span v-cut-title class="wf-row-name">{{ item.row.title }}</span>
              <span class="wf-labels-cell" role="group" aria-label="Labels" @click.stop>
                <span
                  v-for="(label, idx) in item.row.labels"
                  :key="label"
                  class="wf-label-chip"
                  :class="idx >= 2 && 'wf-label-chip--overflow'"
                >
                  <span class="wf-label-chip-text" :title="label">{{ label }}</span>
                </span>
                <button
                  v-if="item.row.labels.length > 2"
                  type="button"
                  class="wf-label-more"
                  :title="hiddenLabelsTitle(item.row.labels)"
                  :aria-label="`Manage all ${item.row.labels.length} labels for ${item.row.title}`"
                  :disabled="!!item.row.deleting_at || labelBusy === item.row.id"
                  @click.stop="openLabelPopover(item.row.id, $event)"
                >+{{ item.row.labels.length - 2 }}</button>
                <button
                  v-else
                  type="button"
                  class="wf-label-add-inline"
                  :class="{ 'wf-label-add-inline--empty': !item.row.labels.length }"
                  :aria-label="`Manage labels for ${item.row.title}`"
                  :disabled="!!item.row.deleting_at || labelBusy === item.row.id"
                  @click.stop="openLabelPopover(item.row.id, $event)"
                >
                  <Icon icon="tabler:plus" aria-hidden="true" />
                  <span v-if="!item.row.labels.length">Label</span>
                </button>
              </span>
            </span>
            <ComponentDeletion v-if="item.row.deleting_at" :state="item.row" inline />
            <span v-else-if="item.row.description" class="wf-row-sub" :title="item.row.description">{{ item.row.description }}</span>
            <span v-else-if="item.row.subline" class="wf-row-sub">{{ item.row.subline }}</span>
          </span>
        </span>

        <!-- Folder badge cell (ONLY in Flat / Label / Status views — replaces confusing "Location") -->
        <span v-if="showFolderCol" class="wf-folder-cell" role="cell" data-label="Folder">
          <span v-if="item.row.groupName" class="wf-folder-pill" :title="item.row.groupName">
            <span class="wf-folder-dot" :class="`wf-dot--${item.row.groupColor}`" aria-hidden="true" />
            <span class="wf-folder-pill-name">{{ item.row.groupName }}</span>
          </span>
          <span v-else class="wf-folder-pill wf-folder-pill--uncat">Uncategorized</span>
        </span>

        <!-- Inline Flow Preview Strip (click opens single shared Mini-DAG Popover!) -->
        <span class="wf-flow-cell" role="cell" data-label="Flow" @click.stop>
          <button
            v-if="item.row.preview && item.row.preview.nodes.length"
            type="button"
            class="wf-flow-strip"
            :class="{ 'is-active': activeDagRowId === item.row.id }"
            :aria-label="`Preview workflow graph for ${item.row.title}`"
            :title="`Preview ${item.row.preview.n} steps`"
            @click.stop="openDagPopover(item.row.id, $event)"
          >
            <template v-for="(node, idx) in item.row.preview.nodes.slice(0, 5)" :key="node.id">
              <Icon v-if="idx > 0" icon="tabler:arrow-narrow-right" class="wf-fs-arrow" aria-hidden="true" />
              <span class="wf-fs-node" :class="`wf-fs--${node.k}`" :title="node.l">
                <Icon :icon="previewKindIcon(node.k)" aria-hidden="true" />
              </span>
            </template>
            <span v-if="item.row.preview.n > 5" class="wf-fs-extra">+{{ item.row.preview.n - 5 }}</span>
          </button>
          <span v-else class="wf-flow-empty">{{ item.row.steps > 0 ? `${item.row.steps} steps` : 'Empty draft' }}</span>
        </span>

        <!-- Status -->
        <span class="wf-status-cell" role="cell" data-label="Status">
          <Tag
            class="wf-status-tag"
            :severity="workflowStatusSeverity(item.row.status.tone)"
            :title="item.row.status.hasDraft && item.row.status.published ? 'Published, with unpublished draft edits' : item.row.status.published ? 'Published' : 'Not published yet'"
          >
            <Icon v-if="item.row.status.hasDraft && item.row.status.published" icon="tabler:pencil" class="wf-pill-ico" aria-hidden="true" />
            {{ item.row.status.label }}
          </Tag>
        </span>

        <!-- Last Run -->
        <span class="wf-lastrun" role="cell" data-label="Last run">
          <Tag class="wf-last-run-tag" :severity="runStatusSeverity(item.row)" :title="item.row.lastRun.title">
            <ProgressSpinner
              v-if="item.row.lastRun.present && item.row.lastRun.tone === 'pending'"
              class="wf-status-spinner"
              stroke-width="4"
              aria-label="Run in progress"
            />
            <Icon v-else :icon="item.row.lastRun.icon" aria-hidden="true" />
            <span>{{ item.row.lastRun.label }}</span>
          </Tag>
          <span v-if="item.row.lastRun.cause" class="wf-last-run-cause" :title="item.row.lastRun.cause">{{ item.row.lastRun.cause }}</span>
          <span v-else-if="item.row.lastRun.duration || item.row.runs > 0" class="wf-last-run-meta">
            {{ [item.row.lastRun.duration, item.row.runs > 0 ? `${item.row.runs} run${item.row.runs === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ') }}
          </span>
        </span>

        <!-- Updated -->
        <span class="wf-row-updated" role="cell" data-label="Updated">{{ item.row.updated }}</span>

        <!-- Row Overflow Menu Button -->
        <span class="wf-row-actions" role="cell" @click.stop>
          <Button
            class="wf-row-menu-btn"
            :disabled="!!item.row.deleting_at"
            text
            rounded
            severity="secondary"
            :class="openMenuFor === item.row.id && 'is-open'"
            :aria-label="`Actions for ${item.row.title}`"
            :aria-expanded="openMenuFor === item.row.id"
            @click.stop="toggleRowMenu(item.row.id, $event)"
          >
            <Icon icon="tabler:dots-vertical" aria-hidden="true" />
          </Button>
        </span>
      </div>
    </template>
  </div>

  <!-- 1 Single Shared Anchored Labels Popover (NEVER stretches row height!) -->
  <AnchoredPanel v-model:open="labelsPopoverOpen" :anchor="labelsAnchor" align="left" :width="310">
    <div v-if="activeLabelsRow" class="wf-popover" role="dialog" :aria-label="`Labels for ${activeLabelsRow.title}`" @click.stop>
      <div class="wf-pop-head">
        <span class="wf-pop-title" :title="activeLabelsRow.title">{{ activeLabelsRow.title }}</span>
        <button type="button" class="wf-pop-close" aria-label="Close labels" @click="closeLabelPopover">×</button>
      </div>
      <div class="wf-pop-sec">Assigned ({{ activeLabelsRow.labels.length }})</div>
      <div class="wf-pop-chips">
        <span v-for="lbl in activeLabelsRow.labels" :key="lbl" class="wf-pop-chip is-selected">
          <span>{{ lbl }}</span>
          <button
            type="button"
            class="wf-pop-chip-rm"
            :aria-label="`Remove label ${lbl} from ${activeLabelsRow.title}`"
            :disabled="labelBusy === activeLabelsRow.id"
            @click="removeRowLabel(activeLabelsRow, lbl)"
          >×</button>
        </span>
        <span v-if="!activeLabelsRow.labels.length" class="wf-pop-empty">No labels assigned</span>
      </div>
      <div class="wf-pop-sec">Add label</div>
      <InputText
        ref="labelInputRef"
        v-model="labelDraft"
        class="wf-pop-input"
        type="text"
        placeholder="Type label and press Enter…"
        :aria-label="`Add a label to ${activeLabelsRow.title}`"
        @keydown.enter.stop.prevent="addRowLabel(activeLabelsRow)"
        @keydown.escape.stop="closeLabelPopover"
      />
      <div v-if="labelSuggestions.length" class="wf-pop-chips wf-pop-chips--scroll">
        <button
          v-for="sug in labelSuggestions"
          :key="sug"
          type="button"
          class="wf-pop-chip"
          :disabled="labelBusy === activeLabelsRow.id"
          @click="addRowLabel(activeLabelsRow, sug)"
        >+ {{ sug }}</button>
      </div>
    </div>
  </AnchoredPanel>

  <!-- 1 Single Shared Anchored Mini-DAG Preview Popover (Mounted strictly on demand!) -->
  <AnchoredPanel v-model:open="dagPopoverOpen" :anchor="dagAnchor" align="left" :width="380">
    <div v-if="activeDagRow" class="wf-dag-popover" role="dialog" :aria-label="`Graph preview for ${activeDagRow.title}`" @click.stop>
      <div class="wf-dag-pop-head">
        <div class="wf-dag-pop-titles">
          <div class="wf-dag-pop-name">{{ activeDagRow.title }}</div>
          <div class="wf-dag-pop-sub">
            {{ activeDagRow.preview ? `${activeDagRow.preview.n} steps · ${activeDagRow.preview.e} connections` : activeDagRow.subline }}
          </div>
        </div>
        <button type="button" class="wf-pop-close" aria-label="Close preview" @click="closeDagPopover">×</button>
      </div>
      <div class="wf-dag-pop-canvas">
        <MiniDagPreview
          :preview="activeDagRow.preview"
          :width="380"
          :height="164"
          :top-pad="18"
          :run-tone="activeDagRow.lastRun.present ? activeDagRow.lastRun.tone : ''"
        />
      </div>
      <div class="wf-dag-pop-foot">
        <span class="wf-dag-pop-meta">{{ activeDagRow.lastRun.title }}</span>
        <Button size="small" severity="secondary" outlined @click="closeDagPopover(); emit('open', activeDagRow.id)">
          <span>Open in Builder</span>
          <Icon icon="tabler:arrow-right" aria-hidden="true" />
        </Button>
      </div>
    </div>
  </AnchoredPanel>

  <!-- 1 Single Shared Row Actions Menu (includes Move to Folder!) -->
  <AnchoredPanel v-model:open="rowMenuOpen" :anchor="rowMenuInvoker" align="right" :width="216">
    <div v-if="activeMenuRow" class="wf-row-menu" role="menu" aria-label="Workflow actions" @click.stop>
      <template v-if="folders.length">
        <div class="wf-row-menu-sec">Move to folder</div>
        <button
          v-for="f in folders"
          :key="f.id"
          type="button"
          class="wf-row-menu-item"
          role="menuitem"
          @click="emit('move-to-folder', activeMenuRow.id, f.id); closeRowMenu()"
        >
          <span class="wf-folder-dot" :class="`wf-dot--${f.color}`" aria-hidden="true" />
          <span class="wf-menu-grow">{{ f.name }}</span>
          <Icon v-if="activeMenuRow.groupId === f.id" icon="tabler:check" class="wf-menu-check" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="wf-row-menu-item"
          role="menuitem"
          @click="emit('move-to-folder', activeMenuRow.id, null); closeRowMenu()"
        >
          <span class="wf-folder-dot wf-dot--slate" aria-hidden="true" />
          <span class="wf-menu-grow">Uncategorized</span>
          <Icon v-if="!activeMenuRow.groupId" icon="tabler:check" class="wf-menu-check" aria-hidden="true" />
        </button>
        <div class="wf-row-menu-sep" role="separator" />
      </template>

      <button
        v-if="activeMenuRow.preview && activeMenuRow.preview.nodes.length"
        type="button"
        class="wf-row-menu-item"
        role="menuitem"
        @click="openDagPopover(activeMenuRow.id, { currentTarget: rowMenuInvoker, stopPropagation() {} } as unknown as Event)"
      >
        <Icon icon="tabler:hierarchy-2" aria-hidden="true" />
        <span>Preview graph</span>
      </button>
      <button
        type="button"
        class="wf-row-menu-item"
        role="menuitem"
        @click="openLabelPopover(activeMenuRow.id, { currentTarget: rowMenuInvoker, stopPropagation() {} } as unknown as Event)"
      >
        <Icon icon="tabler:tag" aria-hidden="true" />
        <span>Manage labels ({{ activeMenuRow.labels.length }})</span>
      </button>
      <button
        type="button"
        class="wf-row-menu-item"
        role="menuitem"
        @click="emit('share', activeMenuRow, rowMenuInvoker); closeRowMenu()"
      >
        <Icon icon="tabler:share" aria-hidden="true" />
        <span>Share</span>
      </button>
      <div class="wf-row-menu-sep" role="separator" />
      <button
        type="button"
        class="wf-row-menu-item"
        role="menuitem"
        :disabled="!activeMenuRow.status.published || exportBusy === activeMenuRow.id"
        :title="activeMenuRow.status.published ? 'Download this Workflow as JSON' : 'Publish this Workflow before exporting'"
        @click="exportRow(activeMenuRow)"
      >
        <Icon icon="tabler:download" aria-hidden="true" />
        <span>{{ exportBusy === activeMenuRow.id ? 'Exporting…' : 'Export' }}</span>
      </button>
      <div class="wf-row-menu-sep" role="separator" />
      <button
        type="button"
        class="wf-row-menu-item wf-row-menu-item--danger"
        role="menuitem"
        aria-label="Delete"
        @click="emit('ask-delete', activeMenuRow, rowMenuInvoker); closeRowMenu()"
      >
        <Icon icon="tabler:trash" aria-hidden="true" />
        <span>Delete</span>
      </button>
    </div>
  </AnchoredPanel>
</template>
