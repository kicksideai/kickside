<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Borderless two-zone shell: a navigation rail flush against the open content
// area. The rail collapses above the content on narrow widths.
defineProps<{ pane?: boolean }>()
</script>

<template>
  <div class="kx-shell">
    <aside class="kx-rail"><slot name="rail" /></aside>
    <main class="kx-main" :class="{ 'kx-system-pane': pane }"><slot /></main>
  </div>
</template>
