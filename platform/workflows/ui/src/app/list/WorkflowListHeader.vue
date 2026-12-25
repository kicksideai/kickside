<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import { computed, onMounted, onUpdated, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { GroupByMode, ListViewMode, StatusFilter } from './workflow-row'

const HEAD_HINT =
  'Build Workflows from steps, tools, and AI agents. Publish them to use them in Automations, other Workflows, or agents.'

const props = withDefaults(defineProps<{
  totalCount: number | null
  filteredCount?: number | null
  labelCounts?: Array<{ label: string; count: number }>
  labelVocab?: string[]
  q: string
  selectedLabels?: string[]
  statusFilter?: StatusFilter
  groupBy: GroupByMode
  viewMode?: ListViewMode
}>(), {
  filteredCount: null,
  labelCounts: () => [],
  labelVocab: () => [],
  selectedLabels: () => [],
  statusFilter: null,
  viewMode: 'list',
})

const emit = defineEmits<{
  (e: 'update:q', v: string): void
  (e: 'update:selectedLabels', v: string[]): void
  (e: 'update:statusFilter', v: StatusFilter): void
  (e: 'update:groupBy', v: GroupByMode): void
  (e: 'update:viewMode', v: ListViewMode): void
  (e: 'create-folder', invoker: HTMLElement | null): void
  (e: 'import', invoker: HTMLElement | null): void
  (e: 'create', invoker: HTMLElement | null): void
}>()

const viewOptions = [
  { label: 'List', value: 'list', icon: 'tabler:list' },
  { label: 'Cards', value: 'cards', icon: 'tabler:layout-grid' },
] as const

const groupOptions = [
  { label: 'Folder', compactLabel: 'Group: Folder', value: 'folder' },
  { label: 'Label', compactLabel: 'Group: Label', value: 'label' },
  { label: 'Status', compactLabel: 'Group: Status', value: 'status' },
  { label: 'Flat', compactLabel: 'Group: Flat', value: 'flat' },
] as const

const statusOptions: Array<{ value: StatusFilter; label: string }> = [
  { value: null, label: 'All' },
  { value: 'published', label: 'Published' },
  { value: 'edits', label: 'Draft edits' },
  { value: 'draft', label: 'Draft' },
]

const headerEl = ref<HTMLElement | null>(null)
const filterOpen = ref(false)
const filterAnchor = ref<HTMLElement | null>(null)
const labelSearch = ref('')

const resolvedLabelCounts = computed(() => {
  if (props.labelCounts.length) return props.labelCounts
  return props.labelVocab.map((label) => ({ label, count: 0 }))
})

const filteredLabelOptions = computed(() => {
  const q = labelSearch.value.trim().toLowerCase()
  if (!q) return resolvedLabelCounts.value
  return resolvedLabelCounts.value.filter((item) => item.label.toLowerCase().includes(q))
})

const activeFilterCount = computed(() => (props.statusFilter ? 1 : 0) + props.selectedLabels.length)

const countText = computed(() => {
  if (props.totalCount === null) return '0'
  if (props.filteredCount !== null && props.filteredCount !== props.totalCount) {
    return `${props.filteredCount} / ${props.totalCount}`
  }
  return String(props.totalCount)
})

function onViewMode(value: ListViewMode | null) {
  if (value) emit('update:viewMode', value)
}

function onGroupBy(value: GroupByMode | null) {
  if (value) emit('update:groupBy', value)
}

function toggleFilter(event: Event) {
  filterAnchor.value = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  filterOpen.value = !filterOpen.value
}

function toggleLabelFilter(label: string) {
  const lower = label.toLowerCase()
  const exists = props.selectedLabels.some((l) => l.toLowerCase() === lower)
  const next = exists
    ? props.selectedLabels.filter((l) => l.toLowerCase() !== lower)
    : [...props.selectedLabels, label]
  emit('update:selectedLabels', next)
}

function isLabelSelected(label: string): boolean {
  const lower = label.toLowerCase()
  return props.selectedLabels.some((l) => l.toLowerCase() === lower)
}

function resetFilters() {
  emit('update:statusFilter', null)
  emit('update:selectedLabels', [])
  labelSearch.value = ''
}

function syncToggleButtonLabels() {
  const viewButtons = headerEl.value?.querySelectorAll<HTMLButtonElement>('[data-testid="view-mode"] button')
  viewButtons?.forEach((btn, idx) => {
    const label = viewOptions[idx]?.label
    if (label) btn.setAttribute('aria-label', label)
  })
  const groupButtons = headerEl.value?.querySelectorAll<HTMLButtonElement>('[data-testid="group-by-seg"] button')
  groupButtons?.forEach((btn, idx) => {
    const label = groupOptions[idx]?.label
    if (label) btn.setAttribute('aria-label', `Group by ${label}`)
  })
}

onMounted(syncToggleButtonLabels)
onUpdated(syncToggleButtonLabels)

function buttonInvoker(event: Event): HTMLElement | null {
  return event.currentTarget instanceof HTMLElement ? event.currentTarget : null
}
</script>

<template>
  <header ref="headerEl" class="kx-head wf-head-unified">
    <div class="kx-head-icon"><Icon icon="tabler:route" aria-hidden="true" /></div>
    <div class="kx-head-text">
      <div class="wf-head-title-row">
        <h1 class="kx-title" :title="HEAD_HINT">Workflows</h1>
        <span class="kx-count-muted wf-count-badge" :class="{ 'kx-count--pending': totalCount === null }">{{ countText }}</span>
      </div>
    </div>

    <div class="kx-head-actions">
      <SelectButton
        data-testid="view-mode"
        class="kx-seg wf-view-seg"
        :model-value="viewMode"
        :options="[...viewOptions]"
        option-label="label"
        option-value="value"
        aria-label="View mode"
        :allow-empty="false"
        @update:model-value="onViewMode"
      >
        <template #option="{ option }">
          <Icon :icon="option.icon" class="wf-seg-ico" aria-hidden="true" />
          <span class="wf-view-lbl">{{ option.label }}</span>
        </template>
      </SelectButton>

      <SelectButton
        data-testid="group-by-seg"
        class="kx-seg wf-group-seg"
        :model-value="groupBy"
        :options="[...groupOptions]"
        option-label="label"
        option-value="value"
        aria-label="Group workflows by"
        :allow-empty="false"
        @update:model-value="onGroupBy"
      />

      <Select
        data-testid="group-by-select"
        class="wf-group-select wf-label-select"
        :model-value="groupBy"
        :options="[...groupOptions]"
        option-label="compactLabel"
        option-value="value"
        title="Group workflows by"
        aria-label="Group workflows by"
        @update:model-value="onGroupBy"
      />

      <IconField class="kx-search">
        <InputIcon><Icon icon="tabler:search" class="kx-search-ico" aria-hidden="true" /></InputIcon>
        <InputText
          :value="q"
          class="kx-search-input"
          type="text"
          placeholder="Search…"
          title="Search workflows"
          aria-label="Search Workflows"
          @input="emit('update:q', ($event.target as HTMLInputElement).value)"
        />
      </IconField>

      <Button
        data-testid="filter-workflows"
        class="wf-filter-btn"
        :severity="activeFilterCount > 0 ? undefined : 'secondary'"
        :outlined="activeFilterCount === 0"
        :aria-expanded="filterOpen"
        aria-haspopup="dialog"
        aria-label="Filter workflows"
        @click.stop="toggleFilter"
      >
        <Icon icon="tabler:filter" aria-hidden="true" />
        <span class="wf-btn-lbl-md">Filter</span>
        <span v-if="activeFilterCount > 0" class="wf-filter-count">{{ activeFilterCount }}</span>
      </Button>

      <Button
        data-testid="create-folder"
        class="wf-folder-btn"
        severity="secondary"
        outlined
        title="Create a new workflow folder"
        aria-label="New folder"
        @click="emit('create-folder', buttonInvoker($event))"
      >
        <Icon icon="tabler:folder-plus" aria-hidden="true" />
        <span class="wf-btn-lbl-lg">New folder</span>
      </Button>

      <Button
        data-testid="import-workflow"
        class="wf-import-btn"
        severity="secondary"
        outlined
        title="Import a Workflow JSON file"
        aria-label="Import workflow"
        @click="emit('import', buttonInvoker($event))"
      >
        <Icon icon="tabler:file-import" aria-hidden="true" />
        <span class="wf-btn-lbl-xl">Import</span>
      </Button>

      <Button
        data-testid="create-workflow"
        aria-label="New Workflow"
        @click="emit('create', buttonInvoker($event))"
      >
        <Icon icon="tabler:plus" aria-hidden="true" />
        <span class="wf-btn-lbl-sm">New Workflow</span>
      </Button>
    </div>

    <AnchoredPanel v-model:open="filterOpen" :anchor="filterAnchor" align="right" :width="320">
      <div class="wf-popover" role="dialog" aria-label="Filter workflows" @click.stop>
        <div class="wf-pop-head">
          <span>Filter workflows</span>
          <button v-if="activeFilterCount > 0" type="button" class="wf-pop-link" @click="resetFilters">Reset</button>
        </div>
        <div class="wf-pop-sec">Status</div>
        <div class="wf-pop-chips">
          <button
            v-for="opt in statusOptions"
            :key="opt.label"
            type="button"
            class="wf-pop-chip"
            :class="{ 'is-selected': statusFilter === opt.value }"
            @click="emit('update:statusFilter', opt.value)"
          >{{ opt.label }}</button>
        </div>
        <template v-if="resolvedLabelCounts.length">
          <div class="wf-pop-sec">Labels ({{ resolvedLabelCounts.length }})</div>
          <InputText
            v-model="labelSearch"
            class="wf-pop-input"
            type="text"
            placeholder="Search labels…"
            aria-label="Search labels"
          />
          <div class="wf-pop-chips wf-pop-chips--scroll">
            <button
              v-for="entry in filteredLabelOptions"
              :key="entry.label"
              type="button"
              class="wf-pop-chip"
              :class="{ 'is-selected': isLabelSelected(entry.label) }"
              @click="toggleLabelFilter(entry.label)"
            >
              <span>{{ entry.label }}</span>
              <span v-if="entry.count > 0" class="wf-pop-chip-cnt">{{ entry.count }}</span>
            </button>
            <span v-if="!filteredLabelOptions.length" class="wf-pop-empty">No matching labels</span>
          </div>
        </template>
      </div>
    </AnchoredPanel>
  </header>
</template>
