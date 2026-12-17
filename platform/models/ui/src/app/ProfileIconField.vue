<script setup lang="ts">
import IconField from '@kickside/ui-kit/IconField.vue'
import { FormField } from './shared'

const icon = defineModel<string>({ required: true })
defineProps<{ fallback?: string; disabled?: boolean }>()
</script>

<template>
  <FormField label="Provider icon">
    <IconField v-model="icon" :fallback="fallback || 'tabler:cpu'" :inert="disabled" />
  </FormField>
</template>
