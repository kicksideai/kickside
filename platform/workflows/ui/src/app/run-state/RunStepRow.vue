<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import type { RunStep, RunStepDetail } from '../api/run-state'
import { RUN_GONE_TEXT } from '../runs/run-gone'
import { runStatusLabel } from '../runs/run-history'
import RunFailure from './RunFailure.vue'
import RunGlyph from './RunGlyph.vue'
import RunValue from './RunValue.vue'
import { childLabel, failureSentence, readable, stepName, stepOpens, stepTime, stepTone, stepWord, type RunTone } from './run-state-view'

defineOptions({ name: 'RunStepRow' })

export interface StepEntry { status: string; loading: boolean; error: string; gone?: boolean; detail: RunStepDetail | null }

const props = defineProps<{
  step: RunStep
  now: number
  run: RunTone
  parent?: RunStep
  opened: string[]
  details: Record<string, StepEntry>
}>()
const emit = defineEmits<{ (e: 'toggle', step: RunStep): void }>()

const tone = computed(() => stepTone(props.step))
const name = computed(() => stepName(props.step, props.parent))
const word = computed(() => stepWord(props.step, props.run))
const time = computed(() => stepTime(props.step, props.now))
const opens = computed(() => stepOpens(props.step))
const open = computed(() => opens.value && props.opened.includes(props.step.id))
const entry = computed(() => props.details[props.step.id])
const output = computed(() => entry.value?.detail?.output)
const empty = computed(() => tone.value === 'completed' && !props.step.steps.length && !!entry.value?.detail && readable(output.value).kind === 'none')
</script>

<template>
  <li class="rs-step" :class="`rs-step--${tone}`" :data-step-status="step.status" :data-step-title="name">
    <component
      :is="opens ? 'button' : 'div'"
      :type="opens ? 'button' : undefined"
      class="rs-row"
      :aria-expanded="opens ? open : undefined"
      @click="opens && emit('toggle', step)"
    >
      <RunGlyph :tone="tone" />
      <span v-cut-title class="rs-name kx-cut">{{ name }}</span>
      <span v-if="!word" class="rs-sr">{{ runStatusLabel(step.status) }}</span>
      <span class="rs-aside">
        <span v-if="word" class="rs-word">{{ word }}</span>
        <span v-if="step.steps.length" class="rs-dur">{{ childLabel(step) }}</span>
        <span v-if="time" class="rs-dur">{{ time }}</span>
      </span>
      <svg v-if="opens" class="rs-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
    </component>
    <div v-if="open" class="rs-detail">
      <RunFailure v-if="tone === 'failed' && step.reason" :sentence="failureSentence(step.code)" :detail="step.reason" />
      <p v-if="entry?.gone" class="rs-quiet">{{ RUN_GONE_TEXT }}</p>
      <p v-if="entry?.error" class="rs-sentence" role="alert">{{ entry.error }}</p>
      <ol v-if="step.steps.length" class="rs-steps" :class="{ 'rs-steps--apart': step.kind === 'each' }">
        <RunStepRow
          v-for="child in step.steps"
          :key="child.id"
          :step="child"
          :now="now"
          :run="run"
          :parent="step"
          :opened="opened"
          :details="details"
          @toggle="(s: RunStep) => emit('toggle', s)"
        />
      </ol>
      <RunValue v-else-if="output !== undefined" class="rs-output" :value="output" />
      <p v-if="empty" class="rs-quiet">This step returned nothing.</p>
    </div>
  </li>
</template>
