<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Labeled form field: a label above the control (default slot) and optional help text below.
defineProps<{ label: string; help?: string }>()
</script>

<template>
  <label class="kx-formfield">
    <span class="kx-formfield-label">{{ label }}</span>
    <slot />
    <small v-if="help" class="kx-formfield-help">{{ help }}</small>
  </label>
</template>
