<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import { useMountedElement } from '../components/useMountedElement.ts'

// Models owns model setup: its element connects any provider the Models page
// offers, built-in or with its own editor, assigns the model for each
// capability and configures an imported model. The step mounts it and moves on
// when it reports done. When the element cannot load, the step itself offers
// Back and Skip, so the optional step never blocks setup.
const props = defineProps<{ count: string }>()
const emit = defineEmits<{ done: [configured: boolean]; back: []; skip: [] }>()

const { hostEl, loading, failed, mount } = useMountedElement('kickside-model-setup', {
  done: event => emit('done', (event as CustomEvent<{ model_configured?: boolean }>).detail?.model_configured === true),
  back: () => emit('back'),
}, 'Model setup could not load. Check the connection and try again.')
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Connect an AI model"
    lead="Agents, automations and module recommendations think with this model. You can continue without one and connect it later in Settings, Models."
    :can-back="Boolean(failed)"
    :skip-label="failed ? 'Skip for now' : undefined"
    @back="emit('back')"
    @skip="emit('skip')"
  >
    <div v-if="loading" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading model setup</div>
    <Alert v-if="failed">
      {{ failed }}
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" @click="mount">Retry</button>
      </template>
    </Alert>
    <div ref="hostEl" class="fr-component" />
  </StepFrame>
</template>
