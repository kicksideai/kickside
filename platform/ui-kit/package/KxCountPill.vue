<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Tabular count pill.
defineProps<{ value: number | string }>()
</script>

<template>
  <span class="kx-count">{{ value }}</span>
</template>
