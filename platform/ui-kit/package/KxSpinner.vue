<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'

defineProps<{ label?: string }>()
</script>

<template>
  <div class="kx-loading kx-loading-centered" role="status">
    <div class="kx-loading-inner">
      <Icon icon="tabler:loader-2" class="spin" :aria-label="label || 'Loading'" />
      <span v-if="label">{{ label }}</span>
    </div>
  </div>
</template>
