<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref } from 'vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import Alert from '../components/Alert.vue'

// Finish setup closes setup for good and removes the checklist; Back to
// workspace leaves it open for later. Finishing waits while modules install.
const props = defineProps<{ finish: () => Promise<void>; installing: boolean }>()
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
    <p class="fr-hint">{{ installing ? 'Modules are still installing. You can leave setup; they keep installing.' : 'Finish setup closes this checklist. Everything stays editable in System.' }}</p>
    <div class="fr-actions">
      <button type="button" class="kx-btn kx-btn-text" :disabled="busy" @click="emit('openWorkspace')">Back to workspace</button>
      <div class="fr-actions-end">
        <button type="button" class="kx-btn kx-btn-primary lg" :disabled="busy || installing" :aria-busy="busy || undefined" @click="enter">
          <span v-if="busy" class="kx-spin" aria-hidden="true" />
          Finish setup
        </button>
      </div>
    </div>
  </div>
</template>
