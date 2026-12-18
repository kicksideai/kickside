<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'

export interface SummaryRow { id: string; label: string; state: 'done' | 'skipped' | 'upcoming'; detail: string }

const props = defineProps<{ count: string; rows: SummaryRow[]; finish: () => Promise<void> }>()
const emit = defineEmits<{ back: []; finished: []; openWorkspace: [] }>()

const busy = ref(false)
const failure = ref('')

async function enter() {
  busy.value = true
  failure.value = ''
  try {
    await props.finish()
    emit('finished')
  } catch (cause) {
    failure.value = errMsg(cause, 'Setup could not be completed.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Your workspace is ready"
    lead="Here is what you set up. Everything stays editable in System. Entering the workspace completes setup."
    primary="Enter workspace"
    :primary-busy="busy"
    can-back
    @primary="enter"
    @back="emit('back')"
  >
    <ul class="fr-list fr-summary" aria-label="Setup summary">
      <li v-for="row in props.rows" :key="row.id">
        <span class="fr-list-icon">
          <Icon :icon="row.state === 'done' ? 'tabler:check' : row.state === 'skipped' ? 'tabler:minus' : 'tabler:circle-dashed'" aria-hidden="true" />
        </span>
        <span class="fr-list-body">
          <span v-cut-title class="fr-list-title kx-cut">{{ row.label }}</span>
          <span v-cut-title class="fr-list-sub wrap kx-cut">{{ row.detail }}</span>
        </span>
        <span class="fr-list-state" :class="row.state === 'done' ? 'ok' : 'skipped'">{{ row.state === 'done' ? 'Done' : 'Skipped' }}</span>
      </li>
    </ul>
    <Alert tone="info">
      <b>Keep KickSide running.</b> KickSide runs only while the terminal that started it stays open: minimize the window, do not close it.
      Press Ctrl+C in that terminal to stop it. To start it again, open a terminal in the same folder (your data lives there) and run
      <code>wippy run kickside/kickside -c --profile quickstart</code>.
    </Alert>
    <Alert v-if="failure">
      {{ failure }} You can retry or open the workspace.
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" :disabled="busy" @click="enter">Retry</button>
        <button type="button" class="kx-btn kx-btn-ghost" :disabled="busy" @click="emit('openWorkspace')">Open workspace</button>
      </template>
    </Alert>
  </StepFrame>
</template>
