<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import type { StepTone } from './run-state-view'

// The status mark of a step, drawn inline: nothing is fetched.
defineProps<{ tone: StepTone }>()
</script>

<template>
  <span class="rs-mark" :class="`rs-mark--${tone}`" aria-hidden="true">
    <svg v-if="tone === 'running'" viewBox="0 0 16 16" class="spin"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="2" /><path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
    <svg v-else-if="tone === 'pending' || tone === 'idle'" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.25" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
    <svg v-else viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="7" class="rs-mark-disc" />
      <path v-if="tone === 'completed'" d="M5 8.25l2.1 2.1L11 6" />
      <path v-else-if="tone === 'failed'" d="M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5" />
      <path v-else-if="tone === 'awaiting'" d="M6.4 5.5v5M9.6 5.5v5" />
      <path v-else d="M5.25 8h5.5" />
    </svg>
  </span>
</template>
