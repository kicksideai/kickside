<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { apiMessage } from '../../../../ui/ui/src/apiMessage.ts'
import StepFrame from '../components/StepFrame.vue'
import type { Identity } from '../wizard/identity.ts'

const props = defineProps<{ identity: Identity; count: string; canBack: boolean; save: (fields: { title: string }) => Promise<void> }>()
const emit = defineEmits<{ done: []; back: [] }>()

const error = ref('')
const busy = ref(false)
const name = computed({
  get: () => props.identity.name,
  set: (value: string) => { props.identity.name = value },
})

async function submit() {
  error.value = ''
  const title = name.value.trim()
  if (!title) { error.value = 'Enter a workspace name to continue.'; return }
  busy.value = true
  try {
    await props.save({ title })
    emit('done')
  } catch (cause) {
    error.value = apiMessage(cause, 'The workspace name could not be saved. Try again.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Name your workspace"
    lead="Your team sees this name in the navigation and on the sign-in page."
    :error="error"
    primary="Continue"
    :primary-busy="busy"
    :primary-disabled="!name.trim()"
    :can-back="props.canBack"
    @primary="submit"
    @back="emit('back')"
  >
    <div class="fr-field">
      <label for="fr-workspace">Workspace name</label>
      <input id="fr-workspace" v-model="name" class="fr-input lg" maxlength="80" autocomplete="organization" placeholder="Acme Operations" @keydown.enter.prevent="submit">
      <span class="fr-hint">You can rename it later in Settings, Appearance.</span>
    </div>
  </StepFrame>
</template>
