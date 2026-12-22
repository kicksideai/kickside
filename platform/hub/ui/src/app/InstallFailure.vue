<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { installFailureSentence } from '../installFailure.ts'

// Two lines under a module that failed to install: what failed in one sentence, then the server's text
// (or the settings it asks for) on one line with all of it as the tooltip. The row is a grid whose second
// column holds the module name.
const props = defineProps<{ code?: string; detail?: string; missing?: string[] }>()
const text = computed(() => (props.missing?.length ? props.missing.join(', ') : props.detail || ''))
</script>

<template>
  <span class="km-first-boot-reason">{{ installFailureSentence(code) }}</span>
  <span v-if="text" class="km-first-boot-detail kx-cut" :title="text">{{ text }}</span>
</template>
