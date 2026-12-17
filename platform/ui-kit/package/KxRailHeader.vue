<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Rail header: a section title with an optional count and a slot for icon actions.
defineProps<{ title: string; count?: number }>()
</script>

<template>
  <div class="kx-railhead">
    <span class="kx-railhead-title">{{ title }}<b v-if="count !== undefined">{{ count }}</b></span>
    <div class="kx-railhead-acts"><slot name="actions" /></div>
  </div>
</template>
