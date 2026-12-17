<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'

// Search input with a leading glyph and a clear button, over the kx-search classes.
defineProps<{ modelValue: string; placeholder?: string }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()
</script>

<template>
  <div class="kx-search">
    <Icon icon="tabler:search" class="kx-search-ico" aria-hidden="true" />
    <input
      class="kx-search-input"
      type="search"
      :aria-label="placeholder || 'Search'"
      :value="modelValue"
      :placeholder="placeholder || 'Search'"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button v-if="modelValue" type="button" class="kx-search-clear" aria-label="Clear search" @click="emit('update:modelValue', '')">
      <Icon icon="tabler:x" aria-hidden="true" />
    </button>
  </div>
</template>
