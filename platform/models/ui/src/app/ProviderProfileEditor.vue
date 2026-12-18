<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { PROVIDER_SPECS } from '../providerSpecs.ts'
import { fieldSection, profileFormValues, profilePayload, type ProfileForm } from '../profileForm.ts'
import type { ProviderEditorProps, ProviderEditorSpec } from '../types.ts'
import { Avatar, Button, FormField, TextInput, Toggle } from './shared'
import IconField from '@kickside/ui-kit/IconField.vue'

// Spec-driven provider-profile form. One declarative field set per provider
// (providerSpecs) renders into identity / endpoint / authentication / advanced
// sections. Secret fields never echo a stored value and are only emitted when
// the operator types one. Callers pin it with a specKey resolved from the
// provider's profile_editor_tag (EDITOR_TAGS); the same editor backs every
// declared provider_profile_editor web component.
const props = defineProps<ProviderEditorProps & { specKey: string }>()
const emit = defineEmits<{
  save: [payload: Record<string, unknown>]
  cancel: []
  test: [payload: Record<string, unknown>]
}>()

const spec = computed<ProviderEditorSpec>(() => PROVIDER_SPECS[props.specKey] ?? PROVIDER_SPECS.openai_compat)
const isEdit = computed(() => props.mode === 'edit')
// Connection testing runs on the form values; settings the form leaves out come
// from the saved profile, and the typed key is never stored by a test.
const canTest = computed(() => isEdit.value)
const testing = computed(() => props.testState?.status === 'testing')
const visibleFields = computed(() => spec.value.fields)
const endpointFields = computed(() => visibleFields.value.filter(f => fieldSection(f) === 'endpoint'))
const authFields = computed(() => visibleFields.value.filter(f => fieldSection(f) === 'auth'))
const advancedFields = computed(() => visibleFields.value.filter(f => fieldSection(f) === 'advanced'))

// Advanced is collapsed by default: onboarding only needs the credential (and a
// base URL for compatible endpoints). Everything else lives behind the toggle.
const showAdvanced = ref(false)

function initialForm(): ProfileForm {
  return profileFormValues({
    spec: spec.value, mode: props.mode, preset: props.preset, adapter: props.adapter, profile: props.profile,
  })
}

const form = reactive<ProfileForm>(initialForm())

function reset() {
  Object.assign(form, initialForm())
}

watch(() => [props.profile, props.preset, props.adapter, props.mode, props.specKey], reset, { immediate: true })

function submit() {
  emit('save', profilePayload(form, spec.value, props.profile))
}

function runTest() {
  emit('test', profilePayload(form, spec.value, props.profile))
}
</script>

<template>
  <form class="km-form" @submit.prevent="submit">
    <div class="km-editor-head">
      <Avatar :icon="form.icon || props.adapter?.icon || spec.icon" />
      <div class="km-editor-head-text">
        <div class="km-editor-head-title">{{ props.preset?.title || spec.title }}</div>
        <div class="km-editor-head-sub">{{ spec.subtitle }}</div>
      </div>
    </div>

    <section class="km-form-sec">
      <div class="km-form-sec-title">Identity</div>
      <div class="km-form-grid">
        <FormField label="Name">
          <div class="kx-name-row">
            <IconField v-model="form.icon" class="kx-name-icon" :fallback="props.adapter?.icon || 'tabler:cpu'" :inert="props.saving" />
            <TextInput v-model="form.name" :disabled="props.saving" />
          </div>
        </FormField>
      </div>
    </section>

    <section v-if="endpointFields.length" class="km-form-sec">
      <div class="km-form-sec-title">Endpoint</div>
      <div class="km-form-grid">
        <FormField v-for="field in endpointFields" :key="field.key" :label="field.label" :help="field.help">
          <TextInput
            v-model="form.fields[field.key]"
            :type="field.type === 'number' ? 'number' : 'text'"
            :placeholder="field.placeholder"
            :disabled="props.saving"
          />
        </FormField>
      </div>
    </section>

    <section v-if="authFields.length" class="km-form-sec">
      <div class="km-form-sec-title">Authentication</div>
      <div class="km-form-grid">
        <FormField v-for="field in authFields" :key="field.key" :label="field.label" :help="field.help">
          <TextInput
            v-model="form.fields[field.key]"
            :type="field.type === 'password' ? 'password' : 'text'"
            :placeholder="field.placeholder"
            :autocomplete="field.secret ? 'new-password' : undefined"
            :disabled="props.saving"
          />
        </FormField>
      </div>
    </section>

    <button type="button" class="km-adv-toggle" :aria-expanded="showAdvanced" @click="showAdvanced = !showAdvanced">
      <Icon :icon="showAdvanced ? 'tabler:chevron-down' : 'tabler:chevron-right'" aria-hidden="true" />
      <span>Advanced settings</span>
    </button>

    <section v-if="showAdvanced" class="km-form-sec">
      <div class="km-form-grid">
        <FormField v-if="!isEdit" label="ID" help="Optional; generated when left blank.">
          <TextInput v-model="form.id" :disabled="props.saving" placeholder="auto" />
        </FormField>
        <FormField v-for="field in advancedFields" :key="field.key" :label="field.label" :help="field.help">
          <TextInput
            v-model="form.fields[field.key]"
            :type="field.type === 'number' ? 'number' : (field.type === 'password' ? 'password' : 'text')"
            :step="field.type === 'number' ? 'any' : undefined"
            :placeholder="field.placeholder"
            :autocomplete="field.secret ? 'new-password' : undefined"
            :disabled="props.saving"
          />
        </FormField>
        <FormField label="Retry attempts">
          <TextInput v-model="form.retry_attempts" type="number" step="any" :disabled="props.saving" />
        </FormField>
        <FormField label="Retry backoff (ms)">
          <TextInput v-model="form.retry_backoff_ms" type="number" step="any" :disabled="props.saving" />
        </FormField>
      </div>
    </section>

    <Toggle v-if="isEdit" v-model="form.enabled" label="Enabled" :disabled="props.saving" />

    <div
      v-if="props.testState && props.testState.status !== 'idle'"
      class="km-test-result"
      :class="props.testState.status"
    >
      <span v-if="testing" class="km-spin" aria-hidden="true" />
      <Icon
        v-else
        :icon="props.testState.status === 'ok' ? 'tabler:circle-check' : 'tabler:circle-x'"
        aria-hidden="true"
      />
      <span>{{ testing ? 'Testing connection…' : props.testState.message }}</span>
    </div>

    <div class="km-form-foot">
      <Button v-if="canTest" variant="soft" icon="tabler:plug-connected" :loading="testing" :disabled="props.saving" @click="runTest">
        Test connection
      </Button>
      <span class="km-form-foot-sp" />
      <Button variant="ghost" :disabled="props.saving" @click="emit('cancel')">Cancel</Button>
      <Button type="submit" icon="tabler:device-floppy" :loading="props.saving">
        {{ props.saving ? 'Saving' : 'Save provider' }}
      </Button>
    </div>
  </form>
</template>
