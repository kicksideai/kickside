<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { api } from '@wippy-fe/proxy'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import { useMountedElement } from '../components/useMountedElement.ts'
import { answerRecommendations, type RecommendationRequest } from '../instruments/recommendationHost.ts'
import { handleModelCapabilityRequest, type ModelCapabilityRequest } from '../instruments/modelCapabilities.ts'

// The Hub owns module choice: its picker element offers capability bundles, an
// AI shortlist and the catalog, installs the reviewed list and runs installed
// modules' required setup. The step mounts it, answers its recommendation and
// model capability requests, and asks to leave when it reports done; the wizard then decides
// from Keeper's inventory and the Hub's setup status whether the step is
// complete or skipped.
const props = defineProps<{ count: string; recommendationsEndpoint: string; modelReady: boolean }>()
const emit = defineEmits<{ next: []; back: [] }>()

const { hostEl, loading, failed, mount } = useMountedElement('kickside-onboard-modules', {
  done: () => emit('next'),
  back: () => emit('back'),
  instrumentRecommendations: event => {
    const request = (event as CustomEvent<RecommendationRequest>).detail
    if (request) void answerRecommendations(api, props.recommendationsEndpoint, props.modelReady, request)
  },
  instrumentModelCapabilities: event => {
    const request = (event as CustomEvent<ModelCapabilityRequest>).detail
    if (request) void handleModelCapabilityRequest(api, request)
  },
}, 'The module picker could not load. Check the connection and try again.')
</script>

<template>
  <StepFrame
    wide
    :count="props.count"
    title="Choose your modules"
    lead="Pick the capabilities this workspace needs. You review the full list before anything installs."
    :can-back="Boolean(failed)"
    :skip-label="failed ? 'Skip for now' : undefined"
    @back="emit('back')"
    @skip="emit('next')"
  >
    <div v-if="loading" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading the module picker</div>
    <Alert v-if="failed">
      {{ failed }}
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" @click="mount">Retry</button>
      </template>
    </Alert>
    <div ref="hostEl" class="fr-component" />
  </StepFrame>
</template>
