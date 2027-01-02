<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import ComponentDeletion from '@kickside/ui-kit/ComponentDeletion.vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { useComponentDeletion } from '@kickside/ui-kit/useComponentDeletion'
import { ref, computed, onBeforeUnmount, onMounted, nextTick, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Tag from 'primevue/tag'
import { api } from '@wippy-fe/proxy'
import WcMount from '@widgets/app/WcMount.vue'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import { useProps, useEvents, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { relativeTime } from '@widgets/app/datetime'
import { useParentId } from '@widgets/app/useParentId'
import { inputPreset } from '@widgets/app/inputPreset'
import { automationCreateRoute } from './createRoute'
import InstallDialog from './InstallDialog.vue'
import RowMetrics from './RowMetrics.vue'
import ActionMenu from './ActionMenu.vue'
import DetailDrawer, { type DrawerTab } from './DetailDrawer.vue'
import { useInstallFlow } from './useInstallFlow'
import { statusSeverity } from './row-status'
import { driveProblem, driveRunTimes } from './drive-status'
import {
  CATEGORY_TABS, STATUS_FILTERS,
  type CategoryFilter, type StatusFilter,
} from './automation-presentation-model'
import { useAutomationPresentation } from './useAutomationPresentation'
import { useAutomationRealtime } from './useAutomationRealtime'
import { useAutomationData } from './useAutomationData'
import { useAutomationExport } from './useAutomationExport'
import type {
  Automation, AutomationType, DeleteOption,
} from './automation-types'

const dialogPt = {
  header: { class: 'kx-dialog-header' },
  content: { class: 'kx-dialog-content' },
  footer: { class: 'kx-dialog-footer' },
}

const automations = ref<Automation[]>([])
const types = ref<AutomationType[]>([])
const loading = ref(false)
const error = ref('')
const query = ref('')
const categoryFilter = ref<CategoryFilter>('all')
const statusFilter = ref<StatusFilter>('all')
const statusMenuOpen = ref(false)
const statusTrigger = ref<HTMLElement | null>(null)
const collapsedGroups = ref<Record<string, boolean>>({})
const busyId = ref('')
// Keep an uncertain command's ID until its retry succeeds. The engine returns
// the recorded result for the same request ID and input.
const pendingControlIds = new Map<string, string>()
const exportId = ref('')
// The open unified manage drawer, keyed by row id so realtime state flows into it live.
const drawerId = ref('')
const drawerInitialTab = ref<DrawerTab>('overview')
const drawerTabNonce = ref(0)

// Compact Add button label on narrow phone widths without triggering PrimeVue icon-only mode.
const compactHeader = ref(false)
let compactMq: MediaQueryList | null = null
function onCompactChange(e: MediaQueryListEvent | MediaQueryList) { compactHeader.value = e.matches }

// Conditional bottom scroll-fade: active only when list content overflows below the fold.
const scrollContainer = ref<HTMLElement | null>(null)
const hasMoreBelow = ref(false)
function updateScrollFade() {
  const el = scrollContainer.value
  if (!el) { hasMoreBelow.value = false; return }
  hasMoreBelow.value = el.scrollHeight - el.clientHeight - el.scrollTop > 4
}

const presentation = useAutomationPresentation({
  automations, types, query, categoryFilter, statusFilter, drawerId,
})
const {
  filtered, groups, failingAutomations, pretty, typeFor, iconFor, hasAction, runNowFor,
  actionItemsFor, recoverFor, metrics, detailMetrics, isTerminal, rowMessage,
  statusOf, isPaused, subtitleLine, toneFor, flowFor, healthFor,
  drawerAutomation, drawerType,
} = presentation
const realtime = useAutomationRealtime(automations, typeFor)
const { syncRealtimeSubscriptions, clearRealtimeSubscriptions, refreshDriveStatus } = realtime
const automationExport = useAutomationExport(exportId, error, pretty)
const { exportAutomation } = automationExport

// Workspace create-view mode: mounted with mode="create", the manager opens straight
// to the install popup, hides its own chrome, and reports created/close to the shell.
const hostProps = useProps<{
  input?: unknown
  mode?: string
  route?: string
  parentId?: string
  componentId?: string
  'component-id'?: string
  typeId?: string
}>()
const hostEvents = useEvents<{
  created: { id?: string }
  close: Record<string, never>
  navigate: { path: string }
}>()
const createMode = computed(() => hostProps.value?.mode === 'create')
const componentMode = computed(() => hostProps.value?.mode === 'component')
const parentId = useParentId(hostProps)
const componentId = computed(() => String(hostProps.value?.componentId || '').trim())
const createRoute = computed(() => automationCreateRoute(hostProps.value?.route))
const preferredTypeId = computed(() => createRoute.value?.typeId || String(hostProps.value?.typeId || '').trim())
const effectiveParentId = computed(() => componentId.value || parentId.value)
const data = useAutomationData({
  automations, types, loading, error,
  parentId: () => componentId.value || undefined,
  syncRealtimeSubscriptions,
})
const { fetchAutomations, reload } = data

const install = useInstallFlow({
  types,
  createMode,
  componentMode,
  effectiveParentId,
  preferredTypeId,
  inputPreset: computed(() => createRoute.value?.input ?? inputPreset(hostProps.value?.input)),
  emitHost: (name, detail) => hostEvents(name, detail as never),
  reload: () => reload(),
})

watch([createRoute, () => types.value.some(type => type.id === preferredTypeId.value)], ([route, available]) => {
  if (route && available) install.openPreferredInstall()
}, { immediate: true })

// Uninstall confirm modal (sandboxed iframe ignores window.confirm).
const confirmTarget = ref<Automation | null>(null)
const deleteChoices = ref<Record<string, boolean>>({})
const deleting = ref(false)
const deleteError = ref('')

// Share dialog via shared kickside-share Web Component.
const shareTarget = ref<Automation | null>(null)
function askShare(a: Automation) { shareTarget.value = a }
function closeShare() { shareTarget.value = null }
function shareConfig(a: Automation | null) {
  const id = a?.id || ''
  return {
    resource_id: id,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(id)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(id)}`,
    title: a ? pretty(a) : '',
  }
}

const currentStatusLabel = computed(() =>
  STATUS_FILTERS.find(s => s.id === statusFilter.value)?.label || 'All statuses',
)

function selectStatusFilter(next: StatusFilter) {
  statusFilter.value = next
  statusMenuOpen.value = false
}

function toggleGroup(key: string) {
  collapsedGroups.value = { ...collapsedGroups.value, [key]: !collapsedGroups.value[key] }
}

function navigateTarget(path: string) {
  if (path) hostEvents('navigate', { path })
}

// Primary failing automation summary for the Needs Attention banner.
const primaryFailing = computed(() => failingAutomations.value[0] || null)
const attentionSummary = computed(() => {
  const first = primaryFailing.value
  if (!first) return ''
  const msg = rowMessage(first)?.text || driveProblem(first.drive_status)
  return msg ? `${pretty(first)} — ${msg}` : pretty(first)
})

function hasActiveFilters() {
  return query.value.trim().length > 0 || categoryFilter.value !== 'all' || statusFilter.value !== 'all'
}

function clearFilters() {
  query.value = ''
  categoryFilter.value = 'all'
  statusFilter.value = 'all'
}

function rowTimingText(a: Automation): string {
  const times = driveRunTimes(a.drive_status)
  const parts: string[] = []
  if (times.last) parts.push(`last ran ${relativeTime(times.last, { future: true })}`)
  if (times.next) parts.push(`next ${relativeTime(times.next, { future: true })}`)
  return parts.join(' · ')
}

// Route menu/drawer actions: `reconfigure` opens the unified Right Manage Drawer
// directly on its Config tab (no duplicate kx-modal-manage dialog).
function dispatchAction(a: Automation, method: string) {
  if (a.deleting_at) return
  switch (method) {
    case 'reconfigure': openDrawer(a, 'config'); break
    case 'share': askShare(a); break
    case 'export': void exportAutomation(a); break
    case 'delete': askRemove(a); break
    default: void runAction(a, method)
  }
}
function dispatchRecover(a: Automation) {
  if (a.deleting_at) return
  const method = recoverFor(a)
  if (method) void runAction(a, method)
}

// ─── Unified Right Manage Drawer ───────────────────────────────────────
function openDrawer(a: Automation, initialTab: DrawerTab = 'overview') {
  drawerInitialTab.value = initialTab
  drawerTabNonce.value += 1
  drawerId.value = a.id
  void fetchAutomations()
}
function closeDrawer() { drawerId.value = '' }
function onDrawerAction(method: string) {
  const a = drawerAutomation.value
  if (a) dispatchAction(a, method)
}
function onDrawerRecover() {
  const a = drawerAutomation.value
  if (a) dispatchRecover(a)
}

// ─── Controls (pause / resume / run now) ───────────────────────────────
async function runAction(a: Automation, method: string) {
  if (a.deleting_at || busyId.value) return
  busyId.value = a.id
  error.value = ''
  const control = typeFor(a)?.controls?.some(c => c.name === method) === true
  const requestKey = `${a.id}:${method}`
  const requestId = control
    ? pendingControlIds.get(requestKey) || crypto.randomUUID()
    : ''
  if (control) pendingControlIds.set(requestKey, requestId)
  try {
    const { data } = await api.post(`/api/v1/automations/${encodeURIComponent(a.id)}/actions/${encodeURIComponent(method)}`,
      control ? { request_id: requestId } : {})
    if (!data?.success) {
      error.value = errMsg({ response: { data } }, `${method} failed`)
      return
    }
    if (control && data.result?.state === 'succeeded') pendingControlIds.delete(requestKey)
    if (data.result && typeof data.result === 'object') {
      const { success: _success, ...resultState } = data.result
      a.public_state = { ...(a.public_state || {}), ...resultState }
    }
    if (a.drive_status?.drives?.length) {
      await refreshDriveStatus(a.id)
    } else if (method === 'pause' || method === 'resume') {
      const paused = typeof data.result?.paused === 'boolean'
        ? data.result.paused
        : method === 'pause'
      a.public_state = {
        ...(a.public_state || {}),
        enabled: !paused,
        status: data.result?.status || (paused ? 'paused' : 'active'),
      }
    }
  } catch (e) {
    error.value = errMsg(e, `${method} failed`)
  } finally {
    busyId.value = ''
  }
}

async function toggleEnabled(a: Automation) {
  await runAction(a, isPaused(a) ? 'resume' : 'pause')
}

async function triggerRowRunNow(a: Automation) {
  const method = runNowFor(a)
  if (method) await runAction(a, method)
}

// ─── Uninstall flow ────────────────────────────────────────────────────
function askRemove(a: Automation) {
  confirmTarget.value = a
  deleteError.value = ''
  const t = typeFor(a)
  const choices: Record<string, boolean> = {}
  for (const opt of t?.delete_options || []) choices[opt.key] = !!opt.default
  deleteChoices.value = choices
}
function deleteOptions(a: Automation | null): DeleteOption[] {
  if (!a) return []
  return typeFor(a)?.delete_options || []
}

async function doRemove() {
  const a = confirmTarget.value
  if (!a) return
  deleting.value = true
  deleteError.value = ''
  try {
    const opts = deleteOptions(a)
    const body = opts.length ? { options: { ...deleteChoices.value } } : {}
    const { data } = await api.delete(`/api/v1/automations/${encodeURIComponent(a.id)}`, { data: body })
    if (data?.success) {
      if (drawerId.value === a.id) drawerId.value = ''
      acceptDeletion(a.id, data)
      confirmTarget.value = null
      await fetchAutomations()
    } else {
      deleteError.value = errMsg({ response: { data } }, 'failed to delete automation')
    }
  } catch (e) {
    deleteError.value = errMsg(e, 'failed to delete automation')
  } finally {
    deleting.value = false
  }
}

watch(filtered, () => { void nextTick(updateScrollFade) })
onMounted(() => {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    compactMq = window.matchMedia('(max-width: 760px)')
    onCompactChange(compactMq)
    compactMq.addEventListener?.('change', onCompactChange)
  }
  updateScrollFade()
  window.addEventListener('resize', updateScrollFade)
})

useHostVisibilityRefresh(async () => {
  try {
    await reload()
    if (createMode.value) install.openPreferredInstall()
  } catch (e) {
    error.value = errMsg(e, 'host API unavailable')
  }
})
onBeforeUnmount(() => {
  compactMq?.removeEventListener?.('change', onCompactChange)
  window.removeEventListener('resize', updateScrollFade)
  install.unmountCustomInstallUi()
  clearRealtimeSubscriptions()
})
const { acceptDeletion } = useComponentDeletion(automations, row => row.id, undefined, fetchAutomations)
</script>

<template>
  <div class="kx" :class="{ 'has-more-below': hasMoreBelow }">
    <header v-if="!createMode" class="kx-head kx-topbar">
      <div v-if="!componentMode" class="kx-tb-brand">
        <div class="kx-head-icon"><Icon icon="tabler:bolt" aria-hidden="true" /></div>
        <h1 class="kx-head-title">Automations</h1>
        <span class="kx-tb-count" data-testid="automations-count">{{ filtered.length }}</span>
      </div>

      <div v-if="!componentMode" class="kx-seg" role="tablist" aria-label="Filter automations by category">
        <button
          v-for="cat in CATEGORY_TABS"
          :key="cat.id"
          type="button"
          role="tab"
          class="kx-seg-btn"
          :class="{ 'is-active': categoryFilter === cat.id }"
          :aria-selected="categoryFilter === cat.id"
          :data-testid="`cat-tab-${cat.id}`"
          @click="categoryFilter = cat.id"
        >
          {{ cat.label }}
        </button>
      </div>

      <div class="kx-tb-spacer" />

      <div class="kx-tb-filters">
        <div class="kx-search kx-search-bar">
          <Icon icon="tabler:search" class="kx-search-ico" aria-hidden="true" />
          <input v-model="query" class="kx-search-input" type="text" placeholder="Search automations…" aria-label="Search automations" />
        </div>

        <span ref="statusTrigger" class="kx-status-filter">
          <button
            type="button"
            class="kx-select-btn"
            :class="{ 'is-active': statusMenuOpen || statusFilter !== 'all' }"
            aria-haspopup="listbox"
            :aria-expanded="statusMenuOpen"
            aria-label="Filter by status"
            data-testid="status-filter-trigger"
            @click="statusMenuOpen = !statusMenuOpen"
          >
            <span>{{ currentStatusLabel }}</span>
            <Icon icon="tabler:chevron-down" class="kx-select-chev" aria-hidden="true" />
          </button>
          <AnchoredPanel v-model:open="statusMenuOpen" :anchor="statusTrigger" align="right" :width="164" :gap="6">
            <div class="kx-menu-panel kx-status-menu" role="listbox" aria-label="Status filter">
              <button
                v-for="opt in STATUS_FILTERS"
                :key="opt.id"
                type="button"
                role="option"
                class="kx-status-opt"
                :class="{ 'is-selected': statusFilter === opt.id }"
                :aria-selected="statusFilter === opt.id"
                :data-testid="`status-opt-${opt.id}`"
                @click="selectStatusFilter(opt.id)"
              >
                <span>{{ opt.label }}</span>
                <Icon v-if="statusFilter === opt.id" icon="tabler:check" class="kx-status-opt-check" aria-hidden="true" />
              </button>
            </div>
          </AnchoredPanel>
        </span>
      </div>

      <div class="kx-head-actions">
        <Button
          type="button"
          data-testid="automations-add"
          class="kx-add-btn"
          :label="compactHeader ? 'Add' : 'Add automation'"
          aria-label="Add automation"
          @click="install.openPreferredInstall()"
        >
          <template #icon="{ class: iconClass }"><Icon icon="tabler:plus" :class="iconClass" aria-hidden="true" /></template>
        </Button>
      </div>
    </header>

    <div v-if="!createMode && error" class="kx-err kx-page-err">{{ error }}</div>

    <div v-if="!createMode" ref="scrollContainer" class="kx-body" @scroll="updateScrollFade">
      <!-- Actionable Needs Attention summary banner -->
      <div
        v-if="failingAutomations.length > 0 && statusFilter !== 'paused'"
        class="kx-attn-banner"
        data-testid="needs-attention-banner"
      >
        <div class="kx-attn-left">
          <span class="kx-attn-ico"><Icon icon="tabler:alert-circle" aria-hidden="true" /></span>
          <div class="kx-attn-txt">
            <strong>
              {{ failingAutomations.length }} automation{{ failingAutomations.length === 1 ? '' : 's' }} need{{ failingAutomations.length === 1 ? 's' : '' }} attention:
            </strong>
            <span>{{ attentionSummary }}</span>
          </div>
        </div>
        <div class="kx-attn-actions">
          <Button
            v-if="primaryFailing"
            type="button"
            severity="secondary"
            outlined
            size="small"
            data-testid="attn-inspect"
            label="Inspect & Fix"
            @click="openDrawer(primaryFailing, 'config')"
          />
        </div>
      </div>

      <div v-if="loading && !automations.length" class="kx-loading">
        <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…
      </div>

      <div v-else-if="!automations.length" class="kx-empty">
        <div class="kx-empty-ico"><Icon icon="tabler:bolt" aria-hidden="true" /></div>
        <div class="kx-empty-title">No automations yet</div>
        <div class="kx-empty-sub">Choose an automation type to get started.</div>
      </div>

      <div v-else-if="!filtered.length" class="kx-empty">
        <div class="kx-empty-title">No matches</div>
        <div class="kx-empty-sub">No automations match the current filters.</div>
        <Button v-if="hasActiveFilters()" type="button" severity="secondary" outlined size="small" label="Reset filters" @click="clearFilters" />
      </div>

      <div v-else class="kx-groups">
        <section v-for="group in groups" :key="group.key" class="kx-group" :data-testid="`group-${group.key}`">
          <button
            type="button"
            class="kx-group-head"
            :aria-expanded="!collapsedGroups[group.key]"
            @click="toggleGroup(group.key)"
          >
            <Icon
              :icon="collapsedGroups[group.key] ? 'tabler:chevron-right' : 'tabler:chevron-down'"
              class="kx-group-chev"
              aria-hidden="true"
            />
            <span class="kx-group-title">{{ group.label }}</span>
            <span class="kx-group-count">{{ group.items.length }}</span>
            <span class="kx-group-line" aria-hidden="true" />
          </button>

          <div v-if="!collapsedGroups[group.key]" class="kx-group-rows">
            <div
              v-for="a in group.items"
              :key="a.id"
              class="kx-row"
              :class="{ 'is-open': drawerId === a.id, 'is-failing': statusOf(a).kind === 'warn' }"
            >
              <button
                type="button"
                class="kx-open"
                :aria-label="`Open ${pretty(a)} details`"
                :disabled="!!a.deleting_at"
                @click="!a.deleting_at && openDrawer(a, 'overview')"
              >
                <span class="kx-ficon" :class="`kx-ficon--${toneFor(a)}`">
                  <Icon :icon="iconFor(a)" aria-hidden="true" />
                </span>
                <span class="kx-id">
                  <span class="kx-title-line">
                    <span class="kx-name" :title="pretty(a)">{{ pretty(a) }}</span>
                    <span v-if="group.showKindChip" class="kx-kind-badge">{{ typeFor(a)?.title || 'Automation' }}</span>
                  </span>

                  <span v-if="flowFor(a)" class="kx-flow-pill">
                    <span class="kx-flow-chip">{{ flowFor(a)!.source }}</span>
                    <span class="kx-flow-arrow" aria-hidden="true">→</span>
                    <a
                      v-if="flowFor(a)!.targetPath"
                      class="kx-flow-target is-link"
                      :href="flowFor(a)!.targetPath"
                      @click.stop.prevent="navigateTarget(flowFor(a)!.targetPath!)"
                    >
                      {{ flowFor(a)!.target }} <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
                    </a>
                    <span v-else class="kx-flow-target">{{ flowFor(a)!.target }}</span>
                  </span>

                  <span v-else class="kx-sub">
                    <span>{{ typeFor(a)?.title || 'Automation' }}</span>
                    <span v-if="subtitleLine(a)"> · {{ subtitleLine(a) }}</span>
                  </span>
                </span>
              </button>

              <div class="kx-health">
                <div v-if="healthFor(a)" class="kx-spark-line">
                  <span class="kx-spark-dots" title="Recent runs" aria-hidden="true">
                    <span
                      v-for="(dot, idx) in healthFor(a)!.dots"
                      :key="idx"
                      class="kx-spark-dot"
                      :class="`kx-spark-dot--${dot}`"
                    />
                  </span>
                  <span class="kx-spark-rate">{{ healthFor(a)!.label }}</span>
                </div>
                <div v-if="rowTimingText(a)" class="kx-timing">{{ rowTimingText(a) }}</div>
              </div>

              <div class="kx-controls">
                <div class="kx-status-slot">
                  <Tag :severity="statusSeverity(statusOf(a).kind)" class="kx-badge kx-tag-sm">
                    <Icon v-if="statusOf(a).kind === 'live'" icon="tabler:loader-2" class="spin" aria-hidden="true" />
                    {{ statusOf(a).label }}
                  </Tag>
                </div>

                <div class="kx-actions">
                  <Button
                    v-if="runNowFor(a) && !isPaused(a) && !isTerminal(a)"
                    type="button"
                    severity="secondary"
                    outlined
                    size="small"
                    class="kx-run-btn"
                    data-testid="row-run-now"
                    :disabled="!!a.deleting_at || (busyId === a.id)"
                    :aria-label="`Run ${pretty(a)} now`"
                    title="Run now"
                    label="Run"
                    @click="triggerRowRunNow(a)"
                  >
                    <template #icon="{ class: iconClass }"><Icon icon="tabler:player-play-filled" aria-hidden="true" :class="iconClass" /></template>
                  </Button>

                  <Button
                    v-if="(hasAction(a, 'pause') || hasAction(a, 'resume')) && !isTerminal(a)"
                    type="button"
                    severity="secondary"
                    outlined
                    size="small"
                    :disabled="!!a.deleting_at || (busyId === a.id)"
                    :aria-label="`${isPaused(a) ? 'Resume' : 'Pause'} ${pretty(a)}`"
                    :title="isPaused(a) ? 'Resume' : 'Pause'"
                    :label="isPaused(a) ? 'Resume' : undefined"
                    @click="toggleEnabled(a)"
                  >
                    <template #icon="{ class: iconClass }">
                      <Icon :icon="isPaused(a) ? 'tabler:player-play-filled' : 'tabler:player-pause'" aria-hidden="true" :class="iconClass" />
                    </template>
                  </Button>

                  <ActionMenu :items="actionItemsFor(a)" :name="pretty(a)" :busy="!!a.deleting_at || busyId === a.id" @select="dispatchAction(a, $event)" />
                </div>
              </div>

              <div v-if="a.deleting_at || rowMessage(a) || detailMetrics(a).length || metrics(a).length" class="kx-rowfoot">
                <ComponentDeletion :state="a" @retry="askRemove(a)" />
                <div v-if="rowMessage(a)" class="kx-rowmsg" :class="`kx-rowmsg-${rowMessage(a)?.tone}`">
                  <Icon :icon="rowMessage(a)?.tone === 'error' ? 'tabler:alert-circle' : 'tabler:circle-check'" aria-hidden="true" />
                  <span class="kx-rowmsg-txt" :title="rowMessage(a)?.text">{{ rowMessage(a)?.text }}</span>
                  <Button
                    v-if="rowMessage(a)?.tone === 'error' && recoverFor(a)"
                    type="button"
                    severity="danger"
                    outlined
                    size="small"
                    class="kx-recover"
                    data-testid="row-recover"
                    :aria-label="`Recover ${pretty(a)}`"
                    :disabled="!!a.deleting_at || (busyId === a.id)"
                    label="Recover"
                    @click="dispatchRecover(a)"
                  >
                    <template #icon="{ class: iconClass }"><Icon icon="tabler:rotate-clockwise-2" aria-hidden="true" :class="iconClass" /></template>
                  </Button>
                </div>
                <RowMetrics :face="metrics(a)" :detail="detailMetrics(a)" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>

    <DetailDrawer
      v-if="drawerAutomation"
      :automation="drawerAutomation"
      :listing="loading"
      :type="drawerType"
      :initial-tab="drawerInitialTab"
      :tab-nonce="drawerTabNonce"
      :busy="busyId === drawerAutomation.id"
      :modal-open="!!confirmTarget || !!shareTarget || install.showInstall.value"
      @close="closeDrawer"
      @action="onDrawerAction"
      @recover="onDrawerRecover"
      @changed="fetchAutomations"
      @navigate="navigateTarget"
    />

    <InstallDialog :flow="install" :component-mode="componentMode" :dialog-pt="dialogPt" />

    <!-- Share. Mounted by tag so one widget owns the grant UI. -->
    <Dialog
      v-if="shareTarget"
      :visible="!!shareTarget"
      modal
      :pt="dialogPt"
      class="kx-modal"
      :aria-label="`Share ${pretty(shareTarget)}`"
      @update:visible="(v) => { if (!v) closeShare() }"
    >
      <template #header>
        <span class="kx-modal-head-icon"><Icon icon="tabler:users" aria-hidden="true" /></span>
        <span class="kx-modal-head-text">
          <span class="kx-modal-head-title">Share {{ pretty(shareTarget) }}</span>
          <span v-cut-title class="kx-modal-head-sub">{{ typeFor(shareTarget)?.title || 'Automation' }}</span>
        </span>
      </template>
      <div class="kx-modal-body">
        <WcMount
          class="kx-manage-host"
          tag="kickside-share"
          :config="shareConfig(shareTarget)"
          @close="closeShare"
          @change="fetchAutomations"
        />
      </div>
    </Dialog>

    <!-- Delete confirm modal (sandboxed iframe ignores window.confirm). -->
    <Dialog
      v-if="confirmTarget"
      :visible="!!confirmTarget"
      :modal="true"
      :dismissable-mask="true"
      :pt="dialogPt"
      class="kx-modal"
      header="Delete automation"
      aria-label="Delete automation"
      @update:visible="(v) => { if (!v) confirmTarget = null }"
    >
      <div class="kx-modal-body">
        <p>
          Delete <strong>{{ pretty(confirmTarget) }}</strong>? It will stop running and its setup will be removed. This can't be undone.
        </p>
        <div v-if="deleteOptions(confirmTarget).length" class="kx-delopts">
          <label v-for="opt in deleteOptions(confirmTarget)" :key="opt.key" class="kx-delopt">
            <input v-model="deleteChoices[opt.key]" type="checkbox" />
            <span class="kx-delopt-copy">
              <span class="kx-delopt-t">{{ opt.title || opt.key }}</span>
              <span v-if="opt.description" class="kx-delopt-d">{{ opt.description }}</span>
            </span>
          </label>
        </div>
        <div v-if="deleteError" class="kx-err inline" role="alert" data-testid="automations-delete-error">{{ deleteError }}</div>
      </div>
      <template #footer>
        <Button type="button" label="Cancel" severity="secondary" outlined :disabled="deleting" @click="confirmTarget = null" />
        <Button type="button" data-testid="automations-confirm-delete" severity="danger" label="Delete" :loading="deleting" :disabled="deleting" @click="doRemove">
          <template #icon="{ class: iconClass }"><Icon icon="tabler:trash" aria-hidden="true" :class="iconClass" /></template>
        </Button>
      </template>
    </Dialog>
  </div>
</template>
