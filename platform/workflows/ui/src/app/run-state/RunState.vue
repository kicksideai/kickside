<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { host, on } from '@wippy-fe/proxy'
import { useProps } from '@wippy-fe/webcomponent-vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { humanError } from '../api/http'
import { getRunState, getRunStep, type RunState, type RunStep, type RunStepDetail } from '../api/run-state'
import RunStepRow from './RunStepRow.vue'
import RunGlyph from './RunGlyph.vue'
import {
  isLive, openRunRoute, payloadPreview, progressLabel, readMemory, runReason, runTime, runTone, runWord,
  segments, stepTone, writeMemory, type CardMemory,
} from './run-state-view'

// The Host passes the tag's attributes as camelCase props (dataflow-id -> dataflowId).
interface Props {
  dataflowId?: string
  runId?: string
  workflowId?: string
  title?: string
}

const props = useProps<Props>()
const dataflowId = computed(() => props.value?.dataflowId || '')
const fallbackTitle = computed(() => props.value?.title || 'Run')

const state = ref<RunState | null>(null)
const loadError = ref('')
const now = ref(Date.now())
const bodyId = `run-state-body-${Math.random().toString(36).slice(2, 10)}`

function storage(): Storage {
  return window.sessionStorage
}
const memory = reactive<CardMemory>(readMemory(storage(), dataflowId.value))
watch(memory, (value) => writeMemory(storage(), dataflowId.value, value), { deep: true })

const details = reactive<Record<string, { status: string; loading: boolean; error: string; detail: RunStepDetail | null }>>({})

const begin = latestRequest()
let reading = false
let readAgain = false
async function read(): Promise<void> {
  if (!dataflowId.value) return
  if (reading) { readAgain = true; return }
  reading = true
  const current = begin()
  try {
    const next = await getRunState(dataflowId.value)
    if (current()) { state.value = next; loadError.value = '' }
  } catch (cause) {
    if (current()) loadError.value = humanError(cause, 'Couldn’t read this run.')
  } finally {
    reading = false
    if (readAgain) { readAgain = false; void read() }
  }
}

async function loadStep(step: RunStep): Promise<void> {
  const known = details[step.id]
  if (known && (known.loading || (known.detail && known.status === step.status))) return
  details[step.id] = { status: step.status, loading: true, error: '', detail: known?.detail ?? null }
  try {
    const detail = await getRunStep(dataflowId.value, step.id)
    details[step.id] = { status: step.status, loading: false, error: '', detail }
  } catch (cause) {
    details[step.id] = { status: step.status, loading: false, error: humanError(cause, 'Couldn’t read this step.'), detail: null }
  }
}

function findStep(steps: RunStep[], id: string): RunStep | undefined {
  for (const step of steps) {
    if (step.id === id) return step
    const nested = findStep(step.steps, id)
    if (nested) return nested
  }
  return undefined
}

function toggleStep(step: RunStep): void {
  const at = memory.steps.indexOf(step.id)
  if (at >= 0) { memory.steps.splice(at, 1); return }
  memory.steps.push(step.id)
  void loadStep(step)
}

// Opened steps of a remounted card, and opened steps whose status moved, read their
// output again.
watch(state, (next) => {
  if (!next) return
  for (const id of memory.steps) {
    const step = findStep(next.steps, id)
    if (step) void loadStep(step)
  }
})

const title = computed(() => state.value?.title || fallbackTitle.value)
const tone = computed(() => (state.value ? runTone(state.value) : 'pending'))
const mark = computed(() => (state.value ? stepTone(state.value) : 'running'))
const word = computed(() => (state.value ? runWord(state.value) : ''))
const live = computed(() => (state.value ? isLive(state.value) : true))
const time = computed(() => (state.value ? runTime(state.value, now.value) : ''))
const progress = computed(() => (state.value ? progressLabel(state.value) : ''))
const rail = computed(() => (state.value ? segments(state.value) : []))
const route = computed(() => (state.value ? openRunRoute(state.value) : ''))
const reason = computed(() => (state.value ? runReason(state.value) : ''))
const result = computed(() => (state.value && state.value.result !== undefined ? payloadPreview(state.value.result) : null))

let ticker: ReturnType<typeof setInterval> | null = null
// A live run's time counts up each second; the clock stops when the run ends.
watch([live, state], ([isRunning, current]) => {
  if (isRunning && current && !ticker) ticker = setInterval(() => { now.value = Date.now() }, 1000)
  if (!isRunning && ticker) { clearInterval(ticker); ticker = null }
}, { immediate: true })

function openRun(): void {
  if (route.value) host.navigate(route.value)
}

const stops: Array<() => void> = []
onMounted(() => {
  void read()
  if (!dataflowId.value) return
  stops.push(on(`dataflow:${dataflowId.value}`, () => { void read() }))
  stops.push(on('@reconnect', () => { void read() }))
})
onBeforeUnmount(() => {
  for (const stop of stops) stop()
  if (ticker) clearInterval(ticker)
})
</script>

<template>
  <section
    class="rs"
    :class="[`rs--${tone}`, { 'rs--open': memory.open }]"
    :data-run-status="state?.status || 'loading'"
    :aria-label="`Run ${title}`"
  >
    <button
      type="button"
      class="rs-head"
      :aria-expanded="memory.open"
      :aria-controls="bodyId"
      @click="memory.open = !memory.open"
    >
      <RunGlyph class="rs-glyph" :tone="mark" />
      <span class="rs-title" :title="title">{{ title }}</span>
      <span v-if="word" class="rs-word" :title="reason || undefined">{{ word }}</span>
      <span v-if="rail.length" class="rs-rail" aria-hidden="true">
        <span v-for="(segment, index) in rail" :key="index" class="rs-seg" :class="`rs-seg--${segment}`" />
      </span>
      <span v-if="progress" class="rs-progress">{{ progress }}</span>
      <span v-if="time" class="rs-time">{{ time }}</span>
      <svg class="rs-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>

    <div :id="bodyId" class="rs-body" :inert="!memory.open">
      <div class="rs-body-inner">
        <p v-if="loadError" class="rs-error" role="alert">{{ loadError }}</p>
        <p v-if="reason" class="rs-reason">{{ reason }}</p>
        <ol v-if="state && state.steps.length" class="rs-steps">
          <RunStepRow
            v-for="step in state.steps"
            :key="step.id"
            :step="step"
            :now="now"
            :opened="memory.steps"
            :details="details"
            @toggle="toggleStep"
          />
        </ol>
        <p v-else-if="state" class="rs-empty">No steps have started yet.</p>
        <div v-if="result || route" class="rs-foot">
          <button
            v-if="result"
            type="button"
            class="rs-link"
            :aria-expanded="memory.result"
            @click="memory.result = !memory.result"
          >{{ memory.result ? 'Hide result' : 'Show result' }}</button>
          <button v-if="route" type="button" class="rs-link" @click="openRun">Open run</button>
        </div>
        <pre v-if="result && memory.result" class="rs-payload">{{ result.text }}<template v-if="result.hiddenLines">
… {{ result.hiddenLines }} more lines</template></pre>
      </div>
    </div>
  </section>
</template>
