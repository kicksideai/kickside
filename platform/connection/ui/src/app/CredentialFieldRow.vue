<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import Select from 'primevue/select'
import type { CredentialField, CredentialOption } from './connection-picker.types.ts'

const props = defineProps<{
  field: CredentialField
  modelValue: string | boolean | undefined
  disabled: boolean
  required: boolean
  invalid: boolean
  revealed: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | boolean): void
  (e: 'toggle-reveal'): void
  (e: 'submit'): void
}>()

const fieldLabel = computed(() => props.field.label || props.field.key)
const isMultiline = computed(() => props.field.type === 'textarea' || props.field.multiline === true || props.field.key === 'ca')
const isMonospace = computed(() => props.field.key === 'ca' || props.field.key.endsWith('_json') || props.field.key.endsWith('_pem'))
const rows = computed(() => {
  if (typeof props.field.rows === 'number' && props.field.rows > 0) return props.field.rows
  return props.field.key === 'ca' ? 5 : 4
})

function optionValue(option: string | CredentialOption): string {
  return typeof option === 'string' ? option : (option.value ?? option.label ?? '')
}

const selectOptions = computed(() => [
  { label: 'Select…', value: '' },
  ...(props.field.options || []).map(option => ({
    label: typeof option === 'string' ? option : (option.label || option.value || ''),
    value: optionValue(option),
  })),
])

const inputType = computed(() => {
  if (props.field.type === 'password') return props.revealed ? 'text' : 'password'
  if (props.field.type === 'url') return 'url'
  if (props.field.type === 'email') return 'email'
  return 'text'
})

const inputMode = computed(() => (props.field.type === 'number' ? 'numeric' : undefined))
</script>

<template>
  <label class="kx-field" :data-field-key="field.key">
    <span class="kx-field-lbl">
      {{ fieldLabel }}
      <span v-if="required" class="kx-field-hint-inline"> — required</span>
    </span>
    <Select
      v-if="field.type === 'select'"
      class="kx-select"
      :class="{ 'is-invalid': invalid }"
      :model-value="modelValue"
      :options="selectOptions"
      option-label="label"
      option-value="value"
      :disabled="disabled"
      :aria-label="fieldLabel"
      :aria-invalid="invalid || undefined"
      @update:model-value="emit('update:modelValue', $event ?? '')"
    />
    <span v-else-if="field.type === 'checkbox'" class="kx-check" :class="{ 'is-invalid': invalid }">
      <input
        :checked="Boolean(modelValue)"
        type="checkbox"
        :disabled="disabled"
        :aria-label="fieldLabel"
        :aria-invalid="invalid || undefined"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <span>{{ modelValue ? 'Enabled' : 'Disabled' }}</span>
    </span>
    <textarea
      v-else-if="isMultiline"
      :value="typeof modelValue === 'string' ? modelValue : ''"
      class="kx-input kx-textarea"
      :class="{ 'is-mono': isMonospace, 'is-invalid': invalid }"
      :rows="rows"
      :placeholder="field.placeholder || ''"
      :aria-label="fieldLabel"
      :aria-invalid="invalid || undefined"
      :spellcheck="isMonospace ? 'false' : undefined"
      :disabled="disabled"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    ></textarea>
    <span v-else-if="field.type === 'password'" class="kx-pw-wrap">
      <input
        :value="typeof modelValue === 'string' ? modelValue : ''"
        :type="inputType"
        class="kx-input kx-pw-input"
        :class="{ 'is-invalid': invalid }"
        autocomplete="new-password"
        :placeholder="field.placeholder || ''"
        :aria-label="fieldLabel"
        :aria-invalid="invalid || undefined"
        :disabled="disabled"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @keydown.enter.prevent="emit('submit')"
      />
      <button
        type="button"
        class="kx-pw-toggle"
        :disabled="disabled"
        :aria-label="revealed ? `Hide ${fieldLabel}` : `Show ${fieldLabel}`"
        :aria-pressed="revealed"
        @click.prevent="emit('toggle-reveal')"
      >
        <Icon :icon="revealed ? 'tabler:eye-off' : 'tabler:eye'" aria-hidden="true" />
      </button>
    </span>
    <input
      v-else
      :value="typeof modelValue === 'string' ? modelValue : ''"
      :type="inputType"
      :inputmode="inputMode"
      class="kx-input"
      :class="{ 'is-invalid': invalid }"
      :placeholder="field.placeholder || ''"
      :aria-label="fieldLabel"
      :aria-invalid="invalid || undefined"
      :disabled="disabled"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @keydown.enter.prevent="emit('submit')"
    />
    <span v-if="field.help" class="kx-field-help">{{ field.help }}</span>
  </label>
</template>
