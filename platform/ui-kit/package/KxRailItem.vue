<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { vCutTitle } from './cutTitle'

// Rail navigation entry; place inside a .kx-rail-nav.
defineProps<{ label: string; icon?: string; active?: boolean }>()
const emit = defineEmits<{ (e: 'select'): void }>()
</script>

<template>
  <button type="button" class="kx-rail-item" :class="{ on: active }" :aria-current="active ? 'page' : undefined" @click="emit('select')">
    <Icon v-if="icon" :icon="icon" aria-hidden="true" />
    <span v-cut-title class="kx-cut">{{ label }}</span>
  </button>
</template>
