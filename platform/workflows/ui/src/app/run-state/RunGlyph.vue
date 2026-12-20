<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import type { StepTone } from './run-state-view'

// The status mark of a run or a step, drawn inline: nothing is fetched.
defineProps<{ tone: StepTone }>()
</script>

<template>
  <span class="rs-mark" :class="`rs-mark--${tone}`" aria-hidden="true">
    <svg v-if="tone === 'completed'" viewBox="0 0 16 16"><path d="M4 8.5l2.6 2.5L12 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
    <svg v-else-if="tone === 'failed'" viewBox="0 0 16 16"><path d="M5 5l6 6M11 5l-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
    <svg v-else-if="tone === 'running'" viewBox="0 0 16 16" class="spin"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="1.8" /><path d="M8 2.5a5.5 5.5 0 0 1 5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
    <svg v-else-if="tone === 'awaiting'" viewBox="0 0 16 16"><path d="M6.25 5v6M9.75 5v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
    <svg v-else viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.25" fill="currentColor" /></svg>
  </span>
</template>
