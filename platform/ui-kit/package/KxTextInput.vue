<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Bare text/number/password input bound with v-model.
withDefaults(defineProps<{
  modelValue: string | number
  type?: 'text' | 'number' | 'password'
  placeholder?: string
  readonly?: boolean
  disabled?: boolean
  autocomplete?: string
  min?: number
  max?: number
  step?: number | 'any'
  mono?: boolean
}>(), { type: 'text' })
const emit = defineEmits<{ (e: 'update:modelValue', value: string | number): void }>()

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <input
    class="kx-textinput"
    :class="mono && 'mono'"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :readonly="readonly"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :min="min"
    :max="max"
    :step="step"
    @input="onInput"
  />
</template>
