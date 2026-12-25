<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref } from 'vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import Alert from '../components/Alert.vue'

// Finish setup and Skip setup end setup for good and remove it from the
// workspace; Back to workspace leaves it open for later. When nothing has been
// changed yet, a single Enter workspace action avoids duplicate Skip/Finish choices.
const props = withDefaults(defineProps<{ finish: () => Promise<void>; installing: boolean; hasProgress?: boolean }>(), {
  hasProgress: false,
})
const emit = defineEmits<{ finished: []; openWorkspace: [] }>()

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
  <div class="fr-finish">
    <Alert v-if="failure">
      {{ failure }} You can retry or open the workspace.
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" :disabled="busy" @click="enter">Retry</button>
      </template>
    </Alert>
    <p class="fr-hint">{{ installing ? 'Modules are still installing. You can go back to the workspace; they keep installing.' : 'Entering or finishing removes this checklist. What you set up stays, and everything can be changed in System.' }}</p>
    <div class="fr-actions">
      <button type="button" class="kx-btn kx-btn-text" :disabled="busy" @click="emit('openWorkspace')">Back to workspace</button>
      <div class="fr-actions-end">
        <button v-if="props.hasProgress" type="button" class="kx-btn kx-btn-ghost lg" :disabled="busy || installing" @click="enter">Skip setup</button>
        <button type="button" class="kx-btn kx-btn-primary lg" :disabled="busy || installing" :aria-busy="busy || undefined" @click="enter">
          <span v-if="busy" class="fr-spin" aria-hidden="true" />
          {{ props.hasProgress ? 'Finish setup' : 'Enter workspace' }}
        </button>
      </div>
    </div>
  </div>
</template>
