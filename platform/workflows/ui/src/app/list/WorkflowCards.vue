<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Visual Cards view grouped inside the exact same collapsible Folders as List view.
// Each card renders a lazy IntersectionObserver-gated pure-SVG MiniDagPreview at the top,
// keeping DOM weight bounded even across 500+ workflows.

import ComponentDeletion from '@kickside/ui-kit/ComponentDeletion.vue'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import { computed, nextTick, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { exportWorkflow, humanError, setWorkflowLabels } from '../api/api'
import { downloadJson, flowFilename } from '../mapping/portable'
import { addLabel, removeLabel } from './workflow-labels'
import { normalizeLabels } from '../domain/workflow-labels'
import type { WorkflowGroup } from '../types'
import type { WorkflowRow, WorkflowSection } from './workflow-row'
import MiniDagPreview from './MiniDagPreview.vue'

type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary'

function workflowStatusSeverity(tone: WorkflowRow['status']['tone']): TagSeverity {
  return tone === 'published' ? 'success' : 'warn'
}

const props = withDefaults(defineProps<{
  sections: WorkflowSection[]
  collapsedKeys: Set<string>
  folders: WorkflowGroup[]
  allLabels: string[]
  draggable?: boolean
  showHeaders?: boolean
}>(), {
  draggable: false,
  showHeaders: true,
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

const activeLabelsRowId = ref<string | null>(null)
const labelsAnchor = ref<HTMLElement | null>(null)
const labelDraft = ref('')
const labelBusy = ref('')
const labelInputRef = ref<{ $el?: HTMLElement } | null>(null)
const labelsPopoverOpen = computed({
  get: () => activeLabelsRowId.value !== null,
  set: (v: boolean) => { if (!v) { activeLabelsRowId.value = null; labelsAnchor.value = null } },
})

const openMenuFor = ref<string | null>(null)
const rowMenuInvoker = ref<HTMLElement | null>(null)
const exportBusy = ref('')
const rowMenuOpen = computed({
  get: () => openMenuFor.value !== null,
  set: (v: boolean) => { if (!v) { openMenuFor.value = null; rowMenuInvoker.value = null } },
})

const draggedWfId = ref<string | null>(null)
const dragOverKey = ref<string | null>(null)

function findRow(id: string | null): WorkflowRow | null {
  if (!id) return null
  for (const s of props.sections) {
    const hit = s.rows.find((r) => r.id === id)
    if (hit) return hit
  }
  return null
}

const activeLabelsRow = computed(() => findRow(activeLabelsRowId.value))
const activeMenuRow = computed(() => findRow(openMenuFor.value))

const labelSuggestions = computed(() => {
  const row = activeLabelsRow.value
  if (!row) return []
  const assigned = new Set(row.labels.map((l) => l.toLowerCase()))
  const q = labelDraft.value.trim().toLowerCase()
  return props.allLabels
    .filter((l) => !assigned.has(l.toLowerCase()) && (!q || l.toLowerCase().includes(q)))
    .slice(0, 14)
})

function sectionSummary(section: WorkflowSection): string {
  if (!section.rows.length) return 'Empty — drop workflows here'
  const pub = section.rows.filter((r) => r.status.published).length
  const drafts = section.rows.length - pub
  return [pub > 0 ? `${pub} published` : '', drafts > 0 ? `${drafts} draft` : ''].filter(Boolean).join(' · ')
}

function openLabelPopover(id: string, event: Event) {
  event.stopPropagation()
  openMenuFor.value = null
  if (activeLabelsRowId.value === id) {
    activeLabelsRowId.value = null
    return
  }
  activeLabelsRowId.value = id
  labelsAnchor.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  labelDraft.value = ''
  nextTick(() => {
    const el = labelInputRef.value?.$el
    if (el instanceof HTMLInputElement) el.focus()
  })
}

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
  activeLabelsRowId.value = null
  if (openMenuFor.value === id) {
    openMenuFor.value = null
    return
  }
  openMenuFor.value = id
  rowMenuInvoker.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
}

async function exportRow(row: WorkflowRow) {
  openMenuFor.value = null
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
</script>

<template>
  <div class="wf-cards-root">
    <section v-for="section in sections" :key="section.key" class="wf-cards-section">
      <div
        v-if="showHeaders"
        class="wf-cards-group-head"
        :class="{
          'is-collapsed': collapsedKeys.has(section.key),
          'is-drag-over': dragOverKey === section.key,
        }"
        role="button"
        tabindex="0"
        @click="emit('toggle-group', section.key)"
        @keydown.enter.prevent="emit('toggle-group', section.key)"
        @keydown.space.prevent="emit('toggle-group', section.key)"
        @dragover="onGroupDragOver(section.key, $event)"
        @dragleave="dragOverKey === section.key && (dragOverKey = null)"
        @drop="onGroupDrop(section.folderId, $event)"
      >
        <Icon icon="tabler:chevron-down" class="wf-group-chev" aria-hidden="true" />
        <span class="wf-folder-dot" :class="`wf-dot--${section.color}`" aria-hidden="true" />
        <span class="wf-group-title" :title="section.header">{{ section.header }}</span>
        <span class="wf-group-count">{{ section.rows.length }}</span>
        <span class="wf-group-summary">{{ sectionSummary(section) }}</span>
        <span v-if="section.editable && section.folderId" class="wf-group-actions" @click.stop>
          <button
            type="button"
            class="wf-group-act-btn"
            :aria-label="`Rename ${section.header}`"
            @click="emit('rename-folder', section.folderId)"
          >
            <Icon icon="tabler:pencil" aria-hidden="true" />
            <span>Rename</span>
          </button>
          <button
            type="button"
            class="wf-group-act-btn wf-group-act-btn--danger"
            :aria-label="`Delete ${section.header}`"
            @click="emit('delete-folder', section.folderId)"
          >
            <Icon icon="tabler:trash" aria-hidden="true" />
          </button>
        </span>
      </div>

      <div v-if="!collapsedKeys.has(section.key)" class="wf-cards-grid">
        <article
          v-for="row in section.rows"
          :key="row.id"
          class="wf-card"
          :class="{
            'kx-row-deleting': !!row.deleting_at,
            'is-dragging': draggedWfId === row.id,
          }"
          :draggable="draggable && !row.deleting_at"
          @dragstart="onDragStart(row.id, $event)"
          @dragend="onDragEnd"
          @click="!row.deleting_at && emit('open', row.id)"
        >
          <div class="wf-card-canvas">
            <div class="wf-card-canvas-badges">
              <span v-if="row.groupName && !showHeaders" class="wf-canvas-badge">
                <span class="wf-folder-dot" :class="`wf-dot--${row.groupColor}`" aria-hidden="true" />
                <span>{{ row.groupName }}</span>
              </span>
              <span v-else class="wf-canvas-badge">{{ row.updated }}</span>
              <span class="wf-canvas-badge">{{ row.steps }} step{{ row.steps === 1 ? '' : 's' }}</span>
            </div>
            <MiniDagPreview
              :preview="row.preview"
              :width="420"
              :height="132"
              :top-pad="32"
              lazy
              :run-tone="row.lastRun.present ? row.lastRun.tone : ''"
            />
          </div>

          <div class="wf-card-body">
            <div class="wf-card-title-row">
              <span class="wf-card-title" :title="row.title">{{ row.title }}</span>
              <Tag class="wf-status-tag" :severity="workflowStatusSeverity(row.status.tone)">
                <Icon v-if="row.status.hasDraft && row.status.published" icon="tabler:pencil" class="wf-pill-ico" aria-hidden="true" />
                {{ row.status.label }}
              </Tag>
            </div>
            <ComponentDeletion v-if="row.deleting_at" :state="row" inline />
            <p v-else-if="row.description" class="wf-card-desc" :title="row.description">{{ row.description }}</p>
            <p v-else-if="row.subline" class="wf-card-desc">{{ row.subline }}</p>

            <div class="wf-labels-cell wf-card-tags" @click.stop>
              <span
                v-for="(label, idx) in row.labels"
                :key="label"
                class="wf-label-chip"
                :class="idx >= 2 && 'wf-label-chip--overflow'"
              >
                <span class="wf-label-chip-text" :title="label">{{ label }}</span>
              </span>
              <button
                v-if="row.labels.length > 2"
                type="button"
                class="wf-label-more"
                :title="row.labels.slice(2).join(', ')"
                :disabled="!!row.deleting_at || labelBusy === row.id"
                @click.stop="openLabelPopover(row.id, $event)"
              >+{{ row.labels.length - 2 }}</button>
              <button
                v-else
                type="button"
                class="wf-label-add-inline"
                :class="{ 'wf-label-add-inline--empty': !row.labels.length }"
                :disabled="!!row.deleting_at || labelBusy === row.id"
                @click.stop="openLabelPopover(row.id, $event)"
              >
                <Icon icon="tabler:plus" aria-hidden="true" />
                <span v-if="!row.labels.length">Label</span>
              </button>
            </div>
          </div>

          <div class="wf-card-foot" @click.stop>
            <span class="wf-card-run" :class="`wf-card-run--${row.lastRun.present ? row.lastRun.tone : 'none'}`" :title="row.lastRun.title">
              <Icon :icon="row.lastRun.icon" aria-hidden="true" />
              <span>{{ row.lastRun.label }}</span>
              <span v-if="row.runs > 0" class="wf-card-runs-cnt">· {{ row.runs }} run{{ row.runs === 1 ? '' : 's' }}</span>
            </span>
            <Button
              class="wf-row-menu-btn"
              :disabled="!!row.deleting_at"
              text
              rounded
              severity="secondary"
              :aria-label="`Actions for ${row.title}`"
              @click.stop="toggleRowMenu(row.id, $event)"
            >
              <Icon icon="tabler:dots-vertical" aria-hidden="true" />
            </Button>
          </div>
        </article>
      </div>
    </section>
  </div>

  <!-- Shared Labels Popover -->
  <AnchoredPanel v-model:open="labelsPopoverOpen" :anchor="labelsAnchor" align="left" :width="310">
    <div v-if="activeLabelsRow" class="wf-popover" role="dialog" :aria-label="`Labels for ${activeLabelsRow.title}`" @click.stop>
      <div class="wf-pop-head">
        <span class="wf-pop-title">{{ activeLabelsRow.title }}</span>
        <button type="button" class="wf-pop-close" aria-label="Close labels" @click="labelsPopoverOpen = false">×</button>
      </div>
      <div class="wf-pop-sec">Assigned ({{ activeLabelsRow.labels.length }})</div>
      <div class="wf-pop-chips">
        <span v-for="lbl in activeLabelsRow.labels" :key="lbl" class="wf-pop-chip is-selected">
          <span>{{ lbl }}</span>
          <button type="button" class="wf-pop-chip-rm" @click="removeRowLabel(activeLabelsRow, lbl)">×</button>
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
        @keydown.enter.stop.prevent="addRowLabel(activeLabelsRow)"
        @keydown.escape.stop="labelsPopoverOpen = false"
      />
      <div v-if="labelSuggestions.length" class="wf-pop-chips wf-pop-chips--scroll">
        <button v-for="sug in labelSuggestions" :key="sug" type="button" class="wf-pop-chip" @click="addRowLabel(activeLabelsRow, sug)">+ {{ sug }}</button>
      </div>
    </div>
  </AnchoredPanel>

  <!-- Shared Card Actions Menu -->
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
          @click="emit('move-to-folder', activeMenuRow.id, f.id); rowMenuOpen = false"
        >
          <span class="wf-folder-dot" :class="`wf-dot--${f.color}`" aria-hidden="true" />
          <span class="wf-menu-grow">{{ f.name }}</span>
          <Icon v-if="activeMenuRow.groupId === f.id" icon="tabler:check" class="wf-menu-check" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="wf-row-menu-item"
          role="menuitem"
          @click="emit('move-to-folder', activeMenuRow.id, null); rowMenuOpen = false"
        >
          <span class="wf-folder-dot wf-dot--slate" aria-hidden="true" />
          <span class="wf-menu-grow">Uncategorized</span>
          <Icon v-if="!activeMenuRow.groupId" icon="tabler:check" class="wf-menu-check" aria-hidden="true" />
        </button>
        <div class="wf-row-menu-sep" role="separator" />
      </template>
      <button type="button" class="wf-row-menu-item" role="menuitem" @click="emit('share', activeMenuRow, rowMenuInvoker); rowMenuOpen = false">
        <Icon icon="tabler:share" aria-hidden="true" />
        <span>Share</span>
      </button>
      <div class="wf-row-menu-sep" role="separator" />
      <button
        type="button"
        class="wf-row-menu-item"
        role="menuitem"
        :disabled="!activeMenuRow.status.published || exportBusy === activeMenuRow.id"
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
        @click="emit('ask-delete', activeMenuRow, rowMenuInvoker); rowMenuOpen = false"
      >
        <Icon icon="tabler:trash" aria-hidden="true" />
        <span>Delete</span>
      </button>
    </div>
  </AnchoredPanel>
</template>
