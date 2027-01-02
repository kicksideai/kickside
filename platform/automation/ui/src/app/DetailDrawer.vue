<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { relativeTime } from '@widgets/app/datetime'
import WcMount from '@widgets/app/WcMount.vue'
import ActionMenu from './ActionMenu.vue'
import ExecutionHistory from './ExecutionHistory.vue'
import {
  collectMetrics, isFailureStatus, isTerminalStatus, rowMessage, statusPill, statusSeverity, subtitleOf, type Metric,
} from './row-status'
import { manageConfigOf, manageLocationOf, manageTagOf } from './custom-view'
import { driveFacts, driveProblem, driveRunTimes, type DriveStatus } from './drive-status'
import { host } from '@wippy-fe/proxy'
import { readDriveStatus } from './read-drive-status'
import { actionContextFor, buildActionItems, recoverMethod } from './action-model'
import { categoryOf, flowSummaryOf, moduleSourceLabel, toneOf } from './automation-presentation-model'
import type { ActivitySummary, Automation, AutomationType } from './automation-types'

export type DrawerTab = 'overview' | 'config' | 'activity'

// The unified per-automation manage drawer: a shadow-safe right slide-over that
// hosts Overview facts, the kind's lazily mounted `manage_ui` Web Component
// (via WcMount + loadByTagName) alongside Execution Identity, and Activity history.
const props = withDefaults(defineProps<{
  automation?: Automation
  type?: AutomationType
  initialTab?: DrawerTab
  tabNonce?: number
  busy?: boolean
  modalOpen?: boolean
  listing?: boolean
}>(), {
  automation: () => ({ id: '' } as Automation),
  initialTab: 'overview',
  tabNonce: 0,
  busy: false,
  modalOpen: false,
  listing: false,
})
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'action', method: string): void
  (e: 'recover'): void
  (e: 'changed'): void
  (e: 'navigate', path: string): void
}>()

const tab = ref<DrawerTab>(props.initialTab)
const TABS: Array<{ id: DrawerTab; label: string; icon: string }> = [
  { id: 'overview', label: 'Overview', icon: 'tabler:layout-dashboard' },
  { id: 'config', label: 'Config', icon: 'tabler:settings' },
  { id: 'activity', label: 'Activity', icon: 'tabler:history' },
]

const name = computed(() => props.automation.title || props.automation.id)
const icon = computed(() => props.automation.icon || props.type?.icon || 'tabler:bolt')
const typeTitle = computed(() => props.type?.title || 'Automation')
const state = computed(() => props.automation.public_state)
const ctx = computed(() => actionContextFor(props.type))
const actions = computed(() => buildActionItems(ctx.value))
const runNow = computed(() => ctx.value.runNow)
const hasStatusAction = computed(() => ctx.value.declared.includes('status'))

const drives = ref<DriveStatus | null>(null)
let driveReadVersion = 0
let reading = false
let needsRead = false
async function readDrawerStatus(id: string) {
  const version = ++driveReadVersion
  reading = true
  try {
    const status = await readDriveStatus(id)
    if (version === driveReadVersion && props.automation.id === id) drives.value = status
  } finally {
    if (version === driveReadVersion) reading = false
  }
}
// A list load replaces the row, so the status is read once, after it ends. A
// complete status that arrives on the open row is shown as it is, unless a read
// is under way: only a new read is then known to be the newest.
watch(
  () => [props.automation.id, props.automation.drive_status, props.automation.availability, props.listing] as const,
  ([id, status, availability, listing], before) => {
    const opened = id !== before?.[0]
    if (opened || status !== before?.[1] || availability !== before?.[2]) {
      const readable = !!id && !!status && !availability
      drives.value = readable ? status : null
      needsRead = readable && (opened || !status.complete || reading)
      driveReadVersion++
      reading = false
    }
    if (!needsRead || listing) return
    needsRead = false
    void readDrawerStatus(id).catch(error => host.handleError('other', { message: String(error) }))
  },
  { immediate: true },
)

const pill = computed(() => statusPill(state.value, hasStatusAction.value, drives.value, props.automation.availability))
const paused = computed(() => pill.value.kind === 'off')
const terminal = computed(() => isTerminalStatus(state.value))
const canToggle = computed(() => (ctx.value.declared.includes('pause') || ctx.value.declared.includes('resume')) && !terminal.value)
const canRunNow = computed(() => !!runNow.value && !terminal.value)
const failing = computed(() => isFailureStatus(state.value))
const recover = computed(() => recoverMethod(ctx.value.declared))
const iconTone = computed(() => toneOf(categoryOf(props.automation, props.type), pill.value.kind))

const errorText = computed(() => {
  if (props.automation.availability) return rowMessage(state.value, props.automation.availability)?.text || ''
  const problem = driveProblem(drives.value)
  if (problem) return problem
  const t = typeof state.value?.last_error === 'string' ? state.value.last_error.trim() : ''
  return failing.value ? t : ''
})

const when = computed(() => subtitleOf(props.type?.public_state_schema?.fields, state.value))
const flow = computed(() => flowSummaryOf(props.automation, when.value))
const moduleBadge = computed(() => moduleSourceLabel(props.type))

const drawerSub = computed(() => {
  const parts: string[] = [typeTitle.value]
  if (when.value) parts.push(when.value)
  const times = driveRunTimes(drives.value || props.automation.drive_status)
  if (times.last) parts.push(`Last ran ${relativeTime(times.last, { future: true })}`)
  return parts.join(' · ')
})

const stateMetrics = computed<Metric[]>(() => {
  const fields = props.type?.public_state_schema?.fields
  return [...collectMetrics(fields, state.value, false), ...collectMetrics(fields, state.value, true)]
})

interface OverviewFact { label: string; value: string }
const overviewFacts = computed<OverviewFact[]>(() => {
  const s = state.value
  const facts: OverviewFact[] = []
  if (when.value) facts.push({ label: 'When', value: when.value })
  const runtimeFacts = driveFacts(drives.value)
  if (!drives.value?.legacy_adoption && s?.next_run_at && !runtimeFacts.some(f => f.label === 'Next run')) {
    facts.push({ label: 'Next run', value: relativeTime(s.next_run_at, { future: true }) })
  }
  for (const f of runtimeFacts) {
    facts.push({ label: f.label, value: f.time ? relativeTime(f.value, { future: true }) : f.value })
  }
  return facts
})

const lastRunAt = computed(() => {
  const rounds = drives.value?.drives.flatMap(d => typeof d.last_round_at === 'string' ? [d.last_round_at] : []) || []
  const failureAt = drives.value?.delivery_failures?.last_error?.at
  if (failureAt) rounds.push(failureAt)
  return rounds.sort().at(-1) || state.value?.last_run_at
})
const deliveryFailures = computed(() => drives.value?.delivery_failures)
const activity = ref<ActivitySummary | null>(null)
watch(() => props.automation.id, () => { activity.value = null })
const lastOutcome = computed(() => activity.value
  ? activity.value.latest || state.value?.status || '—'
  : deliveryFailures.value?.count ? 'Failed delivery' : state.value?.status || '—')
const failedRuns = computed(() => activity.value
  ? `${activity.value.failed}${activity.value.more ? '+' : ''}`
  : String(deliveryFailures.value?.count ?? 0))
const activityMessage = computed(() => {
  const failure = deliveryFailures.value?.last_error
  return failure ? `${failure.code}: ${failure.message}` : state.value?.last_error
})

// Lazily mounted module-published manage_ui Web Component contract.
const manageTag = computed(() => manageTagOf(props.type))
const manageConfig = computed(() => manageConfigOf(props.automation, props.type))
const manageMeta = computed(() => ({ location: manageLocationOf(props.type) }))
const canManageIdentity = computed(() =>
  !props.automation.deleting_at
  && !props.automation.availability
  && ((props.automation.access_level || 0) & 8) !== 0,
)

function onManageChanged() {
  emit('changed')
}

function onManageClose() {
  tab.value = 'overview'
}

function onMenuSelect(method: string) {
  if (props.automation.deleting_at) return
  if (method === 'reconfigure') {
    tab.value = 'config'
    return
  }
  emit('action', method)
}

function openTarget() {
  if (flow.value?.targetPath) emit('navigate', flow.value.targetPath)
}

const automationId = computed(() => props.automation.id)
const identityAttrs = computed(() => ({ root: automationId.value }))

// Keep tab synchronized when switching rows or when the caller explicitly requests a tab.
watch(
  () => [props.automation.id, props.initialTab, props.tabNonce] as const,
  ([nextId, nextTab, nextNonce], [prevId, prevTab, prevNonce]) => {
    if (nextId !== prevId || nextTab !== prevTab || nextNonce !== prevNonce) {
      tab.value = nextTab
    }
  },
)

function onWindowKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented || props.modalOpen) return
  emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', onWindowKeydown)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKeydown)
})
</script>

<template>
  <div class="kx-drawer-scrim" @click="emit('close')"></div>
  <aside class="kx-drawer" role="dialog" aria-modal="true" :aria-label="name" data-testid="detail-drawer">
    <header class="kx-drawer-head">
      <div class="kx-drawer-head-top">
        <span class="kx-ficon" :class="`kx-ficon--${iconTone}`"><Icon :icon="icon" aria-hidden="true" /></span>
        <div class="kx-drawer-id">
          <div v-cut-title class="kx-drawer-name">{{ name }}</div>
          <div v-cut-title class="kx-drawer-sub">{{ drawerSub }}</div>
        </div>
        <Button
          type="button"
          severity="secondary"
          text
          size="small"
          class="kx-drawer-close"
          aria-label="Close details"
          title="Close"
          @click="emit('close')"
        >
          <template #icon="{ class: iconClass }"><Icon icon="tabler:x" aria-hidden="true" :class="iconClass" /></template>
        </Button>
      </div>

      <div class="kx-drawer-controls">
        <Tag :severity="statusSeverity(pill.kind)" class="kx-badge kx-tag-sm">
          <Icon v-if="pill.kind === 'live'" icon="tabler:loader-2" class="spin" aria-hidden="true" />
          {{ pill.label }}
        </Tag>
        <Button
          v-if="canRunNow"
          type="button"
          severity="secondary"
          outlined
          size="small"
          data-testid="drawer-run-now"
          :aria-label="`Run ${name} now`"
          :disabled="!!automation.deleting_at || busy"
          label="Run now"
          @click="!automation.deleting_at && emit('action', runNow)"
        >
          <template #icon="{ class: iconClass }"><Icon icon="tabler:player-play-filled" aria-hidden="true" :class="iconClass" /></template>
        </Button>
        <Button
          v-if="canToggle"
          type="button"
          severity="secondary"
          outlined
          size="small"
          :aria-label="`${paused ? 'Resume' : 'Pause'} ${name}`"
          :title="paused ? 'Resume' : 'Pause'"
          :disabled="!!automation.deleting_at || busy"
          :label="paused ? 'Resume' : 'Pause'"
          @click="!automation.deleting_at && emit('action', paused ? 'resume' : 'pause')"
        >
          <template #icon="{ class: iconClass }"><Icon :icon="paused ? 'tabler:player-play-filled' : 'tabler:player-pause'" aria-hidden="true" :class="iconClass" /></template>
        </Button>
        <ActionMenu :items="actions" :name="name" :disabled="!!automation.deleting_at" @select="onMenuSelect" />
      </div>
    </header>

    <nav class="kx-drawer-tabs" role="tablist">
      <button
        v-for="t in TABS"
        :key="t.id"
        type="button"
        role="tab"
        class="kx-drawer-tab"
        :class="tab === t.id && 'is-active'"
        :aria-selected="tab === t.id"
        :data-testid="`drawer-tab-${t.id}`"
        @click="tab = t.id"
      >
        <Icon :icon="t.icon" aria-hidden="true" /> {{ t.label }}
      </button>
    </nav>

    <div class="kx-drawer-body">
      <!-- Overview -->
      <section v-if="tab === 'overview'" class="kx-dsec">
        <div v-if="errorText" class="kx-errcard" data-testid="drawer-error-card">
          <div class="kx-errcard-head">
            <Icon icon="tabler:alert-circle" aria-hidden="true" />
            <span>{{ props.automation.availability ? 'This automation is unavailable' : 'This automation is failing' }}</span>
          </div>
          <p class="kx-errcard-cause">{{ errorText }}</p>
          <Button
            v-if="recover"
            type="button"
            size="small"
            severity="danger"
            :aria-label="`Recover ${name}`"
            data-testid="drawer-recover"
            label="Recover"
            :disabled="!!automation.deleting_at"
            @click="!automation.deleting_at && emit('recover')"
          >
            <template #icon="{ class: iconClass }"><Icon icon="tabler:rotate-clockwise-2" aria-hidden="true" :class="iconClass" /></template>
          </Button>
        </div>

        <div v-if="flow" class="kx-drawer-flow">
          <span class="kx-flow-chip">{{ flow.source }}</span>
          <span class="kx-flow-arrow" aria-hidden="true">→</span>
          <button v-if="flow.targetPath" type="button" class="kx-flow-target is-link" @click="openTarget">
            {{ flow.target }} <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
          </button>
          <span v-else class="kx-flow-target">{{ flow.target }}</span>
        </div>

        <div class="kx-dgrid">
          <div v-for="f in overviewFacts" :key="f.label" class="kx-dfact">
            <span class="kx-dfact-k">{{ f.label }}</span>
            <strong v-cut-title class="kx-dfact-v">{{ f.value }}</strong>
          </div>
        </div>

        <div v-if="stateMetrics.length" class="kx-dsub">
          <div class="kx-dsub-lbl">Progress</div>
          <div class="kx-metrics">
            <span v-for="m in stateMetrics" :key="m.label" class="kx-metric">
              <Icon v-if="m.icon" :icon="m.icon" class="kx-metric-i" aria-hidden="true" />
              <span class="kx-metric-k">{{ m.label }}</span>
              <span class="kx-metric-v" :title="m.title">{{ m.value }}</span>
            </span>
          </div>
        </div>
      </section>

      <!-- Config: Unified Modular Web Component Host -->
      <section v-else-if="tab === 'config'" class="kx-dsec" data-testid="drawer-config">
        <div v-if="errorText" class="kx-errcard" data-testid="drawer-config-error-card">
          <div class="kx-errcard-head">
            <Icon icon="tabler:alert-circle" aria-hidden="true" />
            <span>{{ props.automation.availability ? 'This automation is unavailable' : 'This automation is failing' }}</span>
          </div>
          <p class="kx-errcard-cause">{{ errorText }}</p>
          <Button
            v-if="recover"
            type="button"
            size="small"
            severity="danger"
            :aria-label="`Recover ${name}`"
            label="Recover"
            :disabled="!!automation.deleting_at"
            @click="!automation.deleting_at && emit('recover')"
          >
            <template #icon="{ class: iconClass }"><Icon icon="tabler:rotate-clockwise-2" aria-hidden="true" :class="iconClass" /></template>
          </Button>
        </div>

        <div class="kx-mod-card">
          <div class="kx-mod-card-bar">
            <span class="kx-mod-card-title">{{ typeTitle }} Settings</span>
            <span class="kx-mod-card-source">{{ moduleBadge }}</span>
          </div>
          <div class="kx-mod-card-inner">
            <WcMount
              v-if="manageTag && !automation.deleting_at"
              class="kx-manage-host"
              :tag="manageTag"
              :config="manageConfig"
              :meta="manageMeta"
              @change="onManageChanged"
              @close="onManageClose"
            />
            <div v-else class="kx-dnote">This automation type declares no settings view.</div>
          </div>
        </div>

        <div v-if="canManageIdentity" class="kx-mod-card" data-testid="drawer-execution-identity">
          <div class="kx-mod-card-bar">
            <span class="kx-mod-card-title">Execution Identity</span>
            <span class="kx-mod-card-source">Security</span>
          </div>
          <div class="kx-mod-card-inner">
            <WcMount
              tag="wc-execution-identity-editor"
              :attrs="identityAttrs"
              @change="emit('changed')"
            />
          </div>
        </div>
      </section>

      <!-- Activity -->
      <section v-else class="kx-dsec">
        <div class="kx-dgrid is-three">
          <div class="kx-dfact">
            <span class="kx-dfact-k">Last run</span>
            <strong v-cut-title class="kx-dfact-v">{{ lastRunAt ? relativeTime(lastRunAt, { future: true }) : 'Never' }}</strong>
          </div>
          <div class="kx-dfact">
            <span class="kx-dfact-k">Last outcome</span>
            <strong v-cut-title class="kx-dfact-v">{{ lastOutcome }}</strong>
          </div>
          <div class="kx-dfact">
            <span class="kx-dfact-k">Failed runs</span>
            <strong v-cut-title class="kx-dfact-v">{{ failedRuns }}</strong>
          </div>
        </div>
        <div v-if="typeof activityMessage === 'string' && activityMessage.trim()" class="kx-dsub">
          <div class="kx-dsub-lbl">Last message</div>
          <p class="kx-dmsg" :class="failing || deliveryFailures?.count ? 'is-err' : 'is-ok'">{{ activityMessage }}</p>
        </div>
        <ExecutionHistory
          v-if="!automation.availability && ((automation.access_level || 0) & 8) !== 0"
          :root="automation.id"
          @summary="value => activity = value"
          @error="cause => host.handleError('other', { message: cause.message })"
        />
      </section>
    </div>

    <footer class="kx-drawer-foot">
      <Button
        type="button"
        severity="danger"
        outlined
        size="small"
        data-testid="drawer-delete"
        label="Delete"
        :disabled="!!automation.deleting_at"
        @click="!automation.deleting_at && emit('action', 'delete')"
      >
        <template #icon="{ class: iconClass }"><Icon icon="tabler:trash" aria-hidden="true" :class="iconClass" /></template>
      </Button>
      <div class="kx-drawer-foot-right">
        <Button type="button" severity="secondary" outlined size="small" label="Close" @click="emit('close')" />
      </div>
    </footer>
  </aside>
</template>
