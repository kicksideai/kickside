<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { apiMessage } from '../../../../ui/ui/src/apiMessage.ts'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import { finishSetup, StillInstalledError, type FinishDeps } from '../wizard/finish.ts'

export interface SummaryRow { id: string; label: string; state: 'done' | 'skipped' | 'upcoming'; detail: string }

const props = defineProps<{ count: string; rows: SummaryRow[]; finish: FinishDeps }>()
const emit = defineEmits<{ back: []; finished: []; openWorkspace: [] }>()

const busy = ref(false)
const failure = ref('')

async function enter() {
  busy.value = true
  failure.value = ''
  try {
    await finishSetup(props.finish)
    emit('finished')
  } catch (cause) {
    const reason = cause instanceof StillInstalledError ? cause.cause : cause
    failure.value = reason
      ? apiMessage(reason, 'Setup could not remove itself.')
      : 'Setup is still installed.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Your workspace is ready"
    lead="Here is what you set up. Everything stays editable in Settings. Entering the workspace removes this setup page."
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
          <span class="fr-list-title">{{ row.label }}</span>
          <span class="fr-list-sub wrap">{{ row.detail }}</span>
        </span>
        <span class="fr-list-state" :class="row.state === 'done' ? 'ok' : 'skipped'">{{ row.state === 'done' ? 'Done' : 'Skipped' }}</span>
      </li>
    </ul>
    <Alert v-if="failure">
      {{ failure }} Setup is still installed; you can retry or open the workspace and finish later.
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" :disabled="busy" @click="enter">Retry</button>
        <button type="button" class="kx-btn kx-btn-ghost" :disabled="busy" @click="emit('openWorkspace')">Open workspace</button>
      </template>
    </Alert>
  </StepFrame>
</template>
