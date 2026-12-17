<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Native switch with an optional trailing label. A PrimeVue page uses ToggleSwitch.
defineProps<{ modelValue: boolean; label?: string; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <label class="kx-switch" :class="{ disabled }">
    <button
      type="button"
      role="switch"
      class="kx-switch-track"
      :aria-checked="modelValue"
      :aria-label="label"
      :disabled="disabled"
      @click="emit('update:modelValue', !modelValue)"
    ><span class="kx-switch-thumb" /></button>
    <span v-if="label" class="kx-switch-label">{{ label }}</span>
  </label>
</template>
