<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'

// Segmented control: one option is selected. A radio group with arrow-key movement.
const props = defineProps<{
  modelValue: string
  label: string
  options: { value: string; label: string; icon?: string; count?: number }[]
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function step(delta: number, event: KeyboardEvent) {
  const at = props.options.findIndex(option => option.value === props.modelValue)
  const next = props.options[(at + delta + props.options.length) % props.options.length]
  if (!next) return
  event.preventDefault()
  emit('update:modelValue', next.value)
  void Promise.resolve().then(() => (event.currentTarget as HTMLElement | null)?.parentElement?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
}
</script>

<template>
  <div class="kx-seg" role="radiogroup" :aria-label="label">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      class="kx-seg-opt"
      :class="{ on: option.value === modelValue }"
      :aria-checked="option.value === modelValue"
      :tabindex="option.value === modelValue ? 0 : -1"
      @click="emit('update:modelValue', option.value)"
      @keydown.right="step(1, $event)"
      @keydown.down="step(1, $event)"
      @keydown.left="step(-1, $event)"
      @keydown.up="step(-1, $event)"
    >
      <Icon v-if="option.icon" :icon="option.icon" aria-hidden="true" />{{ option.label }}<span v-if="option.count" class="kx-seg-count">{{ option.count }}</span>
    </button>
  </div>
</template>
