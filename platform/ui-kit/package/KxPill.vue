<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import Tag from 'primevue/tag'
import { vCutTitle } from './cutTitle'

// Compact status chip painted by PrimeVue's severity. An optional dot or icon
// leads the label; omit severity for the accent (primary) look.
withDefaults(defineProps<{
  severity?: '' | 'secondary' | 'success' | 'danger' | 'warn' | 'info'
  dot?: boolean
  icon?: string
}>(), { severity: 'secondary' })
</script>

<template>
  <Tag v-cut-title :severity="severity || undefined" class="kx-pill kx-tag-sm kx-cut">
    <span v-if="dot" class="kx-pill-dot" aria-hidden="true" />
    <Icon v-else-if="icon" :icon="icon" aria-hidden="true" />
    <slot />
  </Tag>
</template>
