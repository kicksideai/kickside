<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Compact one-line note for menus, rails and short lists with nothing to show.
defineProps<{ tone?: 'error' }>()
</script>

<template>
  <div class="kx-note" :class="tone" :role="tone === 'error' ? 'alert' : 'status'"><slot /></div>
</template>
