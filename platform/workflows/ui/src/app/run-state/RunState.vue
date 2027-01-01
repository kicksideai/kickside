<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { host, on } from '@wippy-fe/proxy'
import { useProps } from '@wippy-fe/webcomponent-vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { humanError } from '../api/http'
import { getRunState, getRunStep, type RunState, type RunStep } from '../api/run-state'
import { RUN_GONE_CHIP, RUN_GONE_TEXT, isRunGone } from '../runs/run-gone'
import RunFailure from './RunFailure.vue'
import RunGlyph from './RunGlyph.vue'
import RunStepRow, { type StepEntry } from './RunStepRow.vue'
import RunValue from './RunValue.vue'
import {
  activity, answerRoute, currentSteps, isLive, isSingle, listedSteps, openRunRoute, readMemory, readable, runFailure, runTime, runTone, runWord,
  stepName, stepTime, stepTone, stepsLabel, writeMemory, type CardMemory,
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
// The server keeps no information about the run any more.
const gone = ref(false)
const now = ref(Date.now())
const bodyId = `run-state-body-${Math.random().toString(36).slice(2, 10)}`

function storage(): Storage {
  return window.sessionStorage
}
const memory = reactive<CardMemory>(readMemory(storage(), dataflowId.value))
watch(memory, (value) => writeMemory(storage(), dataflowId.value, value), { deep: true })

const details = reactive<Record<string, StepEntry>>({})

// A call without an answer means the connection is down; the card reads again when it is back.
function readFailure(cause: unknown): string {
  if ((cause as { code?: unknown } | null)?.code === 'ERR_NETWORK') return 'No connection. The run shows again when it is back.'
  return humanError(cause, 'Couldn’t read this run.')
}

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
    if (current()) { state.value = next; loadError.value = ''; gone.value = false }
  } catch (cause) {
    if (current()) {
      // Finished runs are removed after a while; their card stays in the chat.
      gone.value = isRunGone(cause)
      if (gone.value) state.value = null
      loadError.value = gone.value ? '' : readFailure(cause)
    }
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
    const missing = isRunGone(cause)
    details[step.id] = { status: step.status, loading: false, error: missing ? '' : humanError(cause, 'Couldn’t read this step.'), gone: missing, detail: null }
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
const tone = computed(() => (state.value ? runTone(state.value) : 'running'))
const look = computed(() => (gone.value ? 'gone' : tone.value))
const word = computed(() => (state.value ? runWord(state.value) : gone.value ? RUN_GONE_CHIP : ''))
const live = computed(() => (state.value ? isLive(state.value) : !gone.value))
const single = computed(() => (state.value ? isSingle(state.value) : false))
const time = computed(() => (state.value ? runTime(state.value, now.value) : ''))
const steps = computed(() => (state.value ? stepsLabel(state.value, now.value) : ''))
const at = computed(() => (state.value ? currentSteps(state.value) : []))
const failure = computed(() => (state.value ? runFailure(state.value) : null))
const route = computed(() => (state.value ? openRunRoute(state.value) : ''))
const answer = computed(() => (state.value ? answerRoute(state.value) : ''))
const hasResult = computed(() => tone.value === 'completed' && readable(state.value?.result).kind !== 'none')
const listed = computed(() => (state.value ? listedSteps(state.value) : []))
const foldable = computed(() => listed.value.length > 0)

// A long result shows its first lines; the rest opens on demand.
const resultBox = ref<HTMLElement | null>(null)
const resultCut = ref(false)
let watcher: ResizeObserver | null = null
watch(resultBox, (box) => {
  watcher?.disconnect()
  watcher = null
  if (!box) return
  watcher = new ResizeObserver(() => { if (!memory.result) resultCut.value = box.scrollHeight > box.clientHeight + 1 })
  watcher.observe(box)
})

let ticker: ReturnType<typeof setInterval> | null = null
// A live run's time counts up each second; the clock stops when the run ends.
watch([live, state], ([isRunning, current]) => {
  if (isRunning && current && !ticker) ticker = setInterval(() => { now.value = Date.now() }, 1000)
  if (!isRunning && ticker) { clearInterval(ticker); ticker = null }
}, { immediate: true })

function nowLabel(step: RunStep): string {
  return single.value ? activity(step) : stepName(step)
}

function go(to: string): void {
  if (to) host.navigate(to)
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
  watcher?.disconnect()
})
</script>

<template>
  <section
    class="rs"
    :class="[`rs--${look}`, { 'rs--open': foldable && memory.open }]"
    :data-run-status="state?.status || (gone ? 'gone' : 'loading')"
    :aria-label="`Run ${title}`"
    :aria-busy="!state && !loadError && !gone"
  >
    <header class="rs-head">
      <h3 v-cut-title class="rs-title kx-cut">{{ title }}</h3>
      <span v-if="word" class="rs-chip kx-tag-sm">{{ word }}</span>
      <span v-if="time && !foldable" class="rs-time">{{ time }}</span>
    </header>

    <div v-if="gone || loadError || state" class="rs-main">
      <p v-if="gone" class="rs-quiet">{{ RUN_GONE_TEXT }}</p>
      <p v-if="loadError" class="rs-sentence" role="alert">{{ loadError }}</p>
      <template v-if="failure">
        <p v-if="failure.step && !single" v-cut-title class="rs-at kx-cut">Failed at <b>{{ failure.step }}</b></p>
        <RunFailure :sentence="failure.sentence" :detail="failure.detail" />
      </template>
      <template v-else-if="hasResult">
        <div ref="resultBox" class="rs-result" :class="{ 'rs-result--all': memory.result, 'rs-result--cut': resultCut && !memory.result }">
          <RunValue :value="state?.result" />
        </div>
        <button v-if="resultCut || memory.result" type="button" class="rs-inline" :aria-expanded="memory.result" @click="memory.result = !memory.result">{{ memory.result ? 'Show less' : 'Show all' }}</button>
      </template>
      <p v-else-if="state && tone === 'completed'" class="rs-quiet">The run returned nothing.</p>
      <p v-else-if="tone === 'stopped' && at.length && !single" v-cut-title class="rs-at kx-cut">{{ word }} at <b>{{ stepName(at[0]) }}</b></p>
      <ul v-else-if="live && at.length && !(memory.open && !single)" class="rs-now">
        <li v-for="step in at.slice(0, 3)" :key="step.id" class="rs-now-row">
          <RunGlyph :tone="stepTone(step)" />
          <span v-cut-title class="rs-name kx-cut"><template v-if="tone === 'waiting'">Needs an answer at <b>{{ stepName(step) }}</b></template><template v-else>{{ nowLabel(step) }}</template></span>
          <span v-if="!single" class="rs-dur">{{ stepTime(step, now) }}</span>
        </li>
        <li v-if="at.length > 3" class="rs-quiet">and {{ at.length - 3 }} more</li>
      </ul>
      <p v-else-if="state && live && !at.length" class="rs-quiet">Starting</p>
    </div>

    <div v-if="foldable" :id="bodyId" class="rs-fold" :inert="!memory.open">
      <div class="rs-fold-inner">
        <ol class="rs-steps">
          <RunStepRow
            v-for="step in listed"
            :key="step.id"
            :step="step"
            :now="now"
            :run="tone"
            :parent="single ? state!.steps[0] : undefined"
            :opened="memory.steps"
            :details="details"
            @toggle="toggleStep"
          />
        </ol>
      </div>
    </div>

    <footer v-if="foldable || route || answer" class="rs-foot">
      <button v-if="foldable" type="button" class="rs-toggle" :aria-expanded="memory.open" :aria-controls="bodyId" @click="memory.open = !memory.open">
        <svg class="rs-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
        <span>{{ steps }}</span>
      </button>
      <button v-if="answer" type="button" class="rs-open kx-btn kx-btn-primary sm" @click="go(answer)">Answer</button>
      <button v-else-if="route" type="button" class="rs-open kx-btn kx-btn-ghost sm" @click="go(route)">Open run</button>
    </footer>
  </section>
</template>
