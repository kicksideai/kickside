<script setup lang="ts">
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import Tag from 'primevue/tag'
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { RunRow } from '../api/api'
import { relativeTime, runFailureCause, runOriginLabel, runStatus, runStatusLabel, runStatusTone, runVersionBadge, shortRunId, sortRunsNewestFirst } from './run-history'
import { formatDuration } from './run-detail'

// The toolbar's "Runs" popover: past runs for this workflow, newest first, each a
// status badge + relative time. Picking a row loads that run's state onto the canvas
// as a read-only overlay (see WorkflowCanvas's viewRun) — this component only lists
// and emits the choice, it never fetches or mutates anything itself.
const props = defineProps<{ rows: RunRow[]; loading: boolean; error: string }>()
const emit = defineEmits<{ (e: 'select', row: RunRow): void; (e: 'close'): void }>()

const sorted = computed(() => sortRunsNewestFirst(props.rows).map((row) => ({
  row,
  status: runStatus(row),
  ver: runVersionBadge(row.flow_ref?.version ?? 0),
  cause: runFailureCause(row),
  origin: runOriginLabel(row),
  duration: row.started_at && row.finished_at
    ? formatDuration(Date.parse(row.finished_at) - Date.parse(row.started_at)) : '—',
})))

const summary = computed(() => {
  const total = sorted.value.length
  let failed = 0
  let waiting = 0
  for (const item of sorted.value) {
    if (runStatusTone(item.status) === 'error') failed += 1
    else if (item.status.toLowerCase() === 'waiting') waiting += 1
  }
  return { total, failed, waiting }
})

function runSeverity(status: string): 'success' | 'danger' | 'info' {
  const tone = runStatusTone(status)
  if (tone === 'ok') return 'success'
  if (tone === 'error') return 'danger'
  return 'info'
}

function onVisibleChange(visible: boolean) {
  if (!visible) emit('close')
}
</script>

<template>
  <Dialog
    :visible="true"
    modal
    dismissable-mask
    header="Runs"
    class="wf-sim-pop wf-runs-pop"
    @update:visible="onVisibleChange"
  >
    <div v-if="loading" class="wf-runs-loading">
      <ProgressSpinner class="wf-status-spinner" stroke-width="4" aria-label="Loading runs" />
      <span>Loading runs…</span>
    </div>
    <Message v-else-if="error" severity="error" :closable="false">{{ error }}</Message>
    <p v-else-if="!sorted.length" class="wf-sim-note">No runs yet. Choose “Run with an input”, or publish and trigger this Workflow, to see runs here.</p>
    <div v-else class="wf-runs-body">
      <div class="wf-runs-summary">
        <span class="wf-runs-count">{{ summary.total }} {{ summary.total === 1 ? 'run' : 'runs' }} · newest first</span>
        <span v-if="summary.failed || summary.waiting" class="wf-runs-tallies">
          <span v-if="summary.failed" class="wf-runs-tally wf-runs-tally--error">{{ summary.failed }} failed</span>
          <span v-if="summary.waiting" class="wf-runs-tally wf-runs-tally--pending">{{ summary.waiting }} waiting</span>
        </span>
      </div>
      <div class="wf-runs-colhead" aria-hidden="true">
        <span>Status</span>
        <span>Run</span>
        <span class="wf-runs-colhead-right">Duration</span>
        <span class="wf-runs-colhead-right">Version</span>
        <span />
      </div>
      <div class="wf-runs-list">
        <Button
          v-for="{ row: r, status, ver, cause, origin, duration } in sorted"
          :key="r.run_id"
          text
          class="wf-runs-row"
          @click="emit('select', r)"
        >
          <span class="wf-runs-status-cell">
            <Tag class="wf-run-status-tag" :severity="runSeverity(status)" :value="runStatusLabel(status)" />
          </span>
          <span class="wf-runs-meta">
            <span class="wf-runs-time" :title="r.started_at || r.finished_at || ''">Started {{ relativeTime(r.started_at || r.finished_at) }}</span>
            <span class="wf-runs-sub">
              <span class="wf-runs-id" :title="r.run_id">{{ shortRunId(r.run_id) }}</span>
              <span v-if="origin" class="wf-runs-dot" aria-hidden="true">·</span>
              <span v-if="origin" class="wf-runs-origin">{{ origin }}</span>
            </span>
            <span v-if="cause" class="wf-runs-cause" :title="cause">{{ cause }}</span>
          </span>
          <span class="wf-runs-duration" title="Duration">{{ duration }}</span>
          <span class="wf-runs-ver-cell">
            <Tag class="wf-run-version-tag" :severity="ver.kind === 'published' ? 'secondary' : 'warn'" :value="ver.label" :title="ver.title" />
          </span>
          <Icon icon="tabler:chevron-right" class="wf-runs-go" aria-hidden="true" />
        </Button>
      </div>
    </div>
  </Dialog>
</template>
