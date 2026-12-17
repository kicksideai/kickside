<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { StepId } from '../wizard/steps.ts'

export interface ShellStep {
  id: StepId
  label: string
  state: 'done' | 'skipped' | 'current' | 'upcoming'
  reachable: boolean
}

const props = defineProps<{
  steps: ShellStep[]
  workspaceName: string
  logoUrl: string
  subtitle: string
  finishLater: boolean
}>()
const emit = defineEmits<{ go: [step: StepId]; finishLater: [] }>()

const currentIndex = computed(() => props.steps.findIndex(step => step.state === 'current'))
const initial = computed(() => (props.workspaceName.trim() || 'K').slice(0, 1).toUpperCase())
</script>

<template>
  <div class="fr-shell">
    <aside class="fr-rail" aria-label="Setup progress">
      <div class="fr-identity">
        <span class="fr-mark"><img v-if="props.logoUrl" :src="props.logoUrl" alt=""><template v-else>{{ initial }}</template></span>
        <span class="fr-identity-text">
          <span v-cut-title class="fr-identity-name kx-cut">{{ props.workspaceName || 'Your workspace' }}</span>
          <span v-cut-title class="fr-identity-sub kx-cut">{{ props.subtitle }}</span>
        </span>
      </div>
      <nav aria-label="Setup steps">
        <ol class="fr-steps">
          <li v-for="(step, i) in props.steps" :key="step.id">
            <button
              type="button"
              class="fr-step"
              :class="[step.state, step.reachable && step.state !== 'current' && 'reachable']"
              :aria-current="step.state === 'current' ? 'step' : undefined"
              :disabled="!step.reachable || step.state === 'current'"
              @click="emit('go', step.id)"
            >
              <span class="fr-marker" aria-hidden="true">
                <Icon v-if="step.state === 'done'" icon="tabler:check" />
                <Icon v-else-if="step.state === 'skipped'" icon="tabler:minus" />
                <template v-else>{{ i + 1 }}</template>
              </span>
              <span class="fr-step-label">{{ step.label }}</span>
              <span v-if="step.state === 'skipped'" class="fr-step-note">Skipped</span>
              <span class="fr-sr">{{ step.state === 'done' ? 'complete' : step.state === 'current' ? 'current step' : step.state === 'skipped' ? 'skipped' : 'not started' }}</span>
            </button>
          </li>
        </ol>
      </nav>
      <div class="fr-rail-foot">
        <button v-if="props.finishLater" type="button" class="fr-link" @click="emit('finishLater')">Finish later</button>
        <span v-if="props.finishLater">Your progress is saved. The workspace shows a Finish setup link until you are done.</span>
      </div>
    </aside>

    <header class="fr-topbar">
      <div class="fr-topbar-row">
        <div class="fr-identity">
          <span class="fr-mark"><img v-if="props.logoUrl" :src="props.logoUrl" alt=""><template v-else>{{ initial }}</template></span>
          <span class="fr-identity-text">
            <span v-cut-title class="fr-identity-name kx-cut">{{ props.workspaceName || 'Your workspace' }}</span>
            <span v-cut-title class="fr-identity-sub kx-cut">Step {{ currentIndex + 1 }} of {{ props.steps.length }}</span>
          </span>
        </div>
        <button v-if="props.finishLater" type="button" class="kx-btn kx-btn-text" @click="emit('finishLater')">Finish later</button>
      </div>
      <div class="fr-segments" role="progressbar" aria-label="Setup progress" :aria-valuemin="1" :aria-valuemax="props.steps.length" :aria-valuenow="currentIndex + 1">
        <span v-for="step in props.steps" :key="step.id" :class="step.state === 'current' ? 'current' : step.state === 'upcoming' ? '' : 'done'" />
      </div>
    </header>

    <main class="fr-main">
      <div class="fr-main-inner">
        <slot />
      </div>
    </main>
  </div>
</template>
