<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import type { RunStep, RunStepDetail } from '../api/run-state'
import RunGlyph from './RunGlyph.vue'
import { payloadPreview, stepName, stepOpens, stepTime, stepTone, stepWord } from './run-state-view'

defineOptions({ name: 'RunStepRow' })

const props = defineProps<{
  step: RunStep
  now: number
  opened: string[]
  details: Record<string, { status: string; loading: boolean; error: string; detail: RunStepDetail | null }>
}>()
const emit = defineEmits<{ (e: 'toggle', step: RunStep): void }>()

const tone = computed(() => stepTone(props.step))
const name = computed(() => stepName(props.step))
const opens = computed(() => stepOpens(props.step))
const open = computed(() => opens.value && props.opened.includes(props.step.id))
const entry = computed(() => props.details[props.step.id])
const output = computed(() => {
  const detail = entry.value?.detail
  return detail && detail.output !== undefined ? payloadPreview(detail.output) : null
})
const childDone = computed(() => props.step.steps.filter((s) => stepTone(s) === 'completed').length)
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
      <RunGlyph class="rs-node" :tone="tone" />
      <span v-cut-title class="rs-name kx-cut">{{ name }}</span>
      <span v-if="step.steps.length" class="rs-count">{{ childDone }} of {{ step.steps.length }}</span>
      <span class="rs-status">{{ stepWord(step) }}</span>
      <span class="rs-dur">{{ stepTime(step, now) }}</span>
    </component>
    <p v-if="step.reason" class="rs-why">{{ step.reason }}</p>
    <div v-if="open" class="rs-detail">
      <p v-if="entry?.error" class="rs-error" role="alert">{{ entry.error }}</p>
      <pre v-if="output" class="rs-payload">{{ output.text }}<template v-if="output.hiddenLines">
… {{ output.hiddenLines }} more lines</template></pre>
      <p v-else-if="entry && !entry.loading && !entry.error && !step.steps.length && tone === 'completed'" class="rs-empty">This step returned nothing.</p>
      <ol v-if="step.steps.length" class="rs-steps">
        <RunStepRow
          v-for="child in step.steps"
          :key="child.id"
          :step="child"
          :now="now"
          :opened="opened"
          :details="details"
          @toggle="(s: RunStep) => emit('toggle', s)"
        />
      </ol>
    </div>
  </li>
</template>
