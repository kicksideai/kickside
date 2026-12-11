<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref, toRef } from 'vue'
import { Icon } from '@iconify/vue'
import { apiMessage } from '../apiMessage.ts'
import { useAppearanceBranding } from '@appearance/useAppearanceBranding.ts'
import { logoUploadAccept, logoUploadHint, type LogoUploadLimits } from '@appearance/logoUpload.ts'
import StepFrame from '../components/StepFrame.vue'
import type { Identity, NavLayout } from '../wizard/identity.ts'

const props = defineProps<{
  identity: Identity
  logoUpload: LogoUploadLimits | null
  count: string
  save: (fields: { logo_url?: string; layout?: NavLayout }) => Promise<void>
}>()
// done reports whether a setting changed; an unchanged step keeps the defaults.
const emit = defineEmits<{ done: [changed: boolean]; skip: []; back: [] }>()

const error = ref('')
const busy = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const logoUrl = toRef(props.identity, 'logoUrl')
const { uploadingLogo, uploadLogo, removeLogo } = useAppearanceBranding({
  logoUrl, limits: toRef(props, 'logoUpload'), error,
  apiError: (cause, fallback) => apiMessage(cause, `The logo ${fallback}. Try again or choose another image.`),
})
// Appearance owns the accepted formats and size and how they read.
const logoAccept = computed(() => logoUploadAccept(props.logoUpload))
const logoHint = computed(() => `${logoUploadHint(props.logoUpload)} A square image works best.`.trim())
const initial = computed(() => (props.identity.name.trim() || 'K').slice(0, 1).toUpperCase())

const LAYOUTS: { id: NavLayout; title: string; text: string }[] = [
  { id: 'vertical', title: 'Sidebar', text: 'Navigation on the left. Suits many sections.' },
  { id: 'horizontal', title: 'Top bar', text: 'Navigation across the top. Leaves pages full width.' },
]

async function submit() {
  error.value = ''
  const fields: { logo_url?: string; layout?: NavLayout } = {}
  if (props.identity.logoUrl !== props.identity.saved.logoUrl) fields.logo_url = props.identity.logoUrl
  if (props.identity.layout !== props.identity.saved.layout) fields.layout = props.identity.layout
  if (!Object.keys(fields).length) { emit('done', false); return }
  busy.value = true
  try {
    await props.save(fields)
    emit('done', true)
  } catch (cause) {
    error.value = apiMessage(cause, 'The logo and layout could not be saved. Try again.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Add your logo and choose a layout"
    lead="Both show in the workspace header and on the sign-in page. Settings, Appearance changes them any time."
    :error="error"
    primary="Continue"
    :primary-busy="busy"
    :primary-disabled="uploadingLogo"
    can-back
    skip-label="Skip for now"
    @primary="submit"
    @skip="emit('skip')"
    @back="emit('back')"
  >
    <div class="fr-field">
      <span class="fr-field-label">Logo</span>
      <div class="fr-logo-row">
        <div class="fr-logo-preview">
          <img v-if="props.identity.logoUrl" :src="props.identity.logoUrl" alt="Logo preview">
          <template v-else>{{ initial }}</template>
        </div>
        <div class="fr-logo-actions">
          <div class="fr-row">
            <button type="button" class="kx-btn kx-btn-ghost" :disabled="uploadingLogo" @click="fileInput?.click()">
              <span v-if="uploadingLogo" class="kx-spin" aria-hidden="true" />
              <Icon v-else icon="tabler:upload" aria-hidden="true" />
              {{ uploadingLogo ? 'Uploading' : props.identity.logoUrl ? 'Replace image' : 'Upload image' }}
            </button>
            <button v-if="props.identity.logoUrl" type="button" class="kx-btn kx-btn-text" :disabled="uploadingLogo" @click="removeLogo">Remove</button>
          </div>
          <span class="fr-hint">{{ logoHint }}</span>
          <input ref="fileInput" type="file" :accept="logoAccept" hidden @change="uploadLogo">
        </div>
      </div>
    </div>

    <fieldset class="fr-field fr-fieldset">
      <legend class="fr-field-label">Navigation layout</legend>
      <div class="fr-layouts">
        <label
          v-for="layout in LAYOUTS"
          :key="layout.id"
          class="fr-choice"
          :class="{ selected: props.identity.layout === layout.id }"
        >
          <input v-model="props.identity.layout" class="fr-sr" type="radio" name="fr-layout" :value="layout.id">
          <span class="fr-layout-sketch" :class="layout.id" aria-hidden="true">
            <span class="nav" />
            <span class="page"><i /><i /><i /></span>
          </span>
          <span class="fr-choice-title">{{ layout.title }}</span>
          <span class="fr-choice-text">{{ layout.text }}</span>
        </label>
      </div>
    </fieldset>
  </StepFrame>
</template>
