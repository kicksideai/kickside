<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { computed } from 'vue'

export interface ShellStep {
  id: string
  label: string
  state: 'current' | 'upcoming'
}

const props = defineProps<{
  steps: ShellStep[]
  workspaceName: string
  logoUrl: string
  subtitle: string
}>()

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
      <nav aria-label="Setup screens">
        <ol class="fr-steps">
          <li v-for="(step, i) in props.steps" :key="step.id">
            <span class="fr-step" :class="step.state" :aria-current="step.state === 'current' ? 'step' : undefined">
              <span class="fr-marker" aria-hidden="true">{{ i + 1 }}</span>
              <span class="fr-step-label">{{ step.label }}</span>
              <span class="fr-sr">{{ step.state === 'current' ? 'current screen' : 'next screen' }}</span>
            </span>
          </li>
        </ol>
      </nav>
    </aside>

    <header class="fr-topbar">
      <div class="fr-topbar-row">
        <div class="fr-identity">
          <span class="fr-mark"><img v-if="props.logoUrl" :src="props.logoUrl" alt=""><template v-else>{{ initial }}</template></span>
          <span class="fr-identity-text">
            <span v-cut-title class="fr-identity-name kx-cut">{{ props.workspaceName || 'Your workspace' }}</span>
            <span v-cut-title class="fr-identity-sub kx-cut">Screen {{ currentIndex + 1 }} of {{ props.steps.length }}</span>
          </span>
        </div>
      </div>
      <div class="fr-segments" role="progressbar" aria-label="Setup progress" :aria-valuemin="1" :aria-valuemax="props.steps.length" :aria-valuenow="currentIndex + 1">
        <span v-for="step in props.steps" :key="step.id" :class="step.state === 'current' ? 'current' : ''" />
      </div>
    </header>

    <main class="fr-main">
      <div class="fr-main-inner">
        <slot />
      </div>
    </main>
  </div>
</template>
