<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { fieldSection, profileFormValues, profilePayload, type ProfileForm } from '@models/profileForm.ts'
import type { Adapter, Preset, ProviderEditorSpec } from '@models/types.ts'

// The credential form for one provider, built from the spec Models declares
// for it. Advanced settings stay folded away.
const props = defineProps<{ spec: ProviderEditorSpec; preset?: Preset; adapter?: Adapter; busy?: boolean }>()
const emit = defineEmits<{ save: [payload: Record<string, unknown>] }>()

const form = reactive<ProfileForm>({})
const formEl = ref<HTMLFormElement | null>(null)
const showAdvanced = ref(false)
const primaryFields = computed(() => props.spec.fields.filter(field => fieldSection(field) === 'endpoint' || fieldSection(field) === 'auth'))
const advancedFields = computed(() => props.spec.fields.filter(field => fieldSection(field) === 'advanced'))

watch(() => [props.spec, props.preset, props.adapter], () => {
  Object.assign(form, profileFormValues({ spec: props.spec, mode: 'create', preset: props.preset, adapter: props.adapter }))
}, { immediate: true })

function inputType(type?: string) {
  return type === 'password' ? 'password' : type === 'number' ? 'number' : 'text'
}

function submit() {
  if (!formEl.value?.reportValidity()) return
  emit('save', profilePayload(form, props.spec))
}

defineExpose({ submit })
</script>

<template>
  <form ref="formEl" class="fr-form" :aria-label="`Connect ${props.preset?.title || props.spec.title}`" @submit.prevent="submit">
    <div v-for="field in primaryFields" :key="field.key" class="fr-field">
      <label :for="`fr-provider-${field.key}`">{{ field.label }}</label>
      <input
        :id="`fr-provider-${field.key}`"
        v-model="form[field.key]"
        class="fr-input"
        :type="inputType(field.type)"
        :placeholder="field.placeholder"
        :autocomplete="field.secret ? 'new-password' : 'off'"
        :disabled="props.busy"
      >
      <span v-if="field.help" class="fr-hint">{{ field.help }}</span>
    </div>
    <div v-if="advancedFields.length">
      <button type="button" class="fr-link" :aria-expanded="showAdvanced" @click="showAdvanced = !showAdvanced">
        <Icon :icon="showAdvanced ? 'tabler:chevron-down' : 'tabler:chevron-right'" aria-hidden="true" />
        Advanced settings
      </button>
    </div>
    <template v-if="showAdvanced">
      <div v-for="field in advancedFields" :key="field.key" class="fr-field">
        <label :for="`fr-provider-${field.key}`">{{ field.label }}</label>
        <input
          :id="`fr-provider-${field.key}`"
          v-model="form[field.key]"
          class="fr-input"
          :type="inputType(field.type)"
          :step="field.type === 'number' ? 'any' : undefined"
          :placeholder="field.placeholder"
          :autocomplete="field.secret ? 'new-password' : 'off'"
          :disabled="props.busy"
        >
        <span v-if="field.help" class="fr-hint">{{ field.help }}</span>
      </div>
    </template>
    <button type="submit" hidden />
  </form>
</template>
