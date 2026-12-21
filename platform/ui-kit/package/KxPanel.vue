<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Static bordered panel with a head (title, hint, actions slot) and a body. Not clickable.
defineProps<{ title: string; hint?: string }>()
</script>

<template>
  <section class="kx-panel">
    <header class="kx-panel-head">
      <div class="kx-panel-id">
        <h2 class="kx-panel-title" :title="title">{{ title }}</h2>
        <p v-if="hint" class="kx-panel-hint" :title="hint">{{ hint }}</p>
      </div>
      <div v-if="$slots.actions" class="kx-panel-acts"><slot name="actions" /></div>
    </header>
    <div class="kx-panel-body"><slot /></div>
  </section>
</template>
