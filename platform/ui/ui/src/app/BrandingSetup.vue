<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import { useBrandingEvents } from '../constants.ts'
import { useAppearanceBranding } from './useAppearanceBranding.ts'
import { logoUploadAccept, logoUploadHint, type LogoUploadLimits } from './logoUpload.ts'

// The workspace logo and navigation layout as one focused form. A host setup
// flow mounts it by tag: it saves through Appearance's settings API and reports
// done (whether a setting changed), skip, back, and each edit as change.
type Layout = 'vertical' | 'horizontal'

interface NavConfigResponse {
  config?: { logo_url?: string; layout?: string }
  logo_upload?: LogoUploadLimits
}

const emit = useBrandingEvents()

const loading = ref(true)
const busy = ref(false)
const error = ref('')
const logoUrl = ref('')
const layout = ref<Layout>('vertical')
const saved = ref<{ logoUrl: string; layout: Layout }>({ logoUrl: '', layout: 'vertical' })
const limits = ref<LogoUploadLimits | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

// messageOf returns the error the API answered with, or the fallback for
// transport failures that carry no message for a person.
function messageOf(cause: unknown, fallback: string): string {
  const body = (cause as { response?: { data?: { error?: unknown } } })?.response?.data
  if (typeof body?.error === 'string' && body.error.trim()) return body.error.trim()
  if (cause instanceof Error && cause.message && !/status code \d+|Network Error/.test(cause.message)) return cause.message
  return fallback
}

function apiError(cause: unknown, fallback: string): string {
  return messageOf(cause, `The logo ${fallback}. Try again or choose another image.`)
}

const { uploadingLogo, uploadLogo, removeLogo } = useAppearanceBranding({ logoUrl, limits, error, apiError })
const accept = computed(() => logoUploadAccept(limits.value))
const hint = computed(() => `${logoUploadHint(limits.value)} A square image works best.`.trim())

const LAYOUTS: { id: Layout; title: string; text: string }[] = [
  { id: 'vertical', title: 'Sidebar', text: 'Navigation on the left. Suits many sections.' },
  { id: 'horizontal', title: 'Top bar', text: 'Navigation across the top. Leaves pages full width.' },
]

function changed() {
  emit('change', { logo_url: logoUrl.value, layout: layout.value })
}

async function upload(event: Event) {
  await uploadLogo(event)
  changed()
}

function remove() {
  removeLogo()
  changed()
}

function choose(next: Layout) {
  layout.value = next
  changed()
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get<NavConfigResponse>('/api/v1/nav/list', { params: { manage: 1 } })
    logoUrl.value = data.config?.logo_url || ''
    layout.value = data.config?.layout === 'horizontal' ? 'horizontal' : 'vertical'
    saved.value = { logoUrl: logoUrl.value, layout: layout.value }
    limits.value = data.logo_upload || null
  } catch (cause) {
    error.value = messageOf(cause, 'The workspace settings could not be read. Try again.')
  } finally {
    loading.value = false
  }
}

async function submit() {
  if (busy.value || uploadingLogo.value) return
  error.value = ''
  const fields: { logo_url?: string; layout?: Layout } = {}
  if (logoUrl.value !== saved.value.logoUrl) fields.logo_url = logoUrl.value
  if (layout.value !== saved.value.layout) fields.layout = layout.value
  if (!Object.keys(fields).length) { emit('done', { changed: false }); return }
  busy.value = true
  try {
    const { data } = await api.put<{ success?: boolean; error?: string }>('/api/v1/nav/config', fields)
    if (!data?.success) throw new Error(data?.error || 'The logo and layout could not be saved.')
    saved.value = { logoUrl: logoUrl.value, layout: layout.value }
    emit('done', { changed: true })
  } catch (cause) {
    error.value = messageOf(cause, 'The logo and layout could not be saved. Try again.')
  } finally {
    busy.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="apb">
    <div v-if="loading" class="ap-loading" role="status"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading the workspace settings</div>
    <template v-else>
      <p v-if="error" class="apb-error" role="alert"><Icon icon="tabler:alert-triangle" aria-hidden="true" /> {{ error }}</p>

      <div class="apb-field">
        <span class="ap-blabel">Logo</span>
        <div class="ap-logo">
          <span class="ap-logo-prev">
            <img v-if="logoUrl" :src="logoUrl" alt="Logo preview">
            <Icon v-else icon="tabler:photo" aria-hidden="true" />
          </span>
          <div class="ap-logo-actions">
            <button type="button" class="ap-btn ap-btn-ghost" :disabled="uploadingLogo || !limits" @click="fileInput?.click()">
              <Icon :icon="uploadingLogo ? 'tabler:loader-2' : 'tabler:upload'" :class="uploadingLogo && 'spin'" aria-hidden="true" />
              {{ uploadingLogo ? 'Uploading' : logoUrl ? 'Replace image' : 'Upload image' }}
            </button>
            <button v-if="logoUrl" type="button" class="ap-btn ap-btn-ghost ap-danger" :disabled="uploadingLogo" @click="remove">
              <Icon icon="tabler:trash" aria-hidden="true" /> Remove
            </button>
          </div>
          <input ref="fileInput" type="file" :accept="accept" hidden @change="upload">
        </div>
        <p class="ap-hint">{{ hint }}</p>
      </div>

      <fieldset class="apb-field apb-fieldset">
        <legend class="ap-blabel">Navigation layout</legend>
        <div class="ap-layouts">
          <label v-for="option in LAYOUTS" :key="option.id" class="ap-lo" :class="layout === option.id && 'ap-lo-on'">
            <input class="apb-sr" type="radio" name="apb-layout" :value="option.id" :checked="layout === option.id" @change="choose(option.id)">
            <span class="mock" :class="option.id === 'vertical' ? 'mock-v' : 'mock-h'">
              <span :class="option.id === 'vertical' ? 'mock-rail' : 'mock-top'"><i /><i /><i /></span><span class="mock-fill" />
            </span>
            <span class="ap-lo-name">{{ option.title }} <Icon v-if="layout === option.id" icon="tabler:circle-check-filled" aria-hidden="true" /></span>
            <span class="ap-lo-desc">{{ option.text }}</span>
          </label>
        </div>
      </fieldset>
    </template>

    <div class="apb-foot">
      <button type="button" class="ap-btn ap-btn-ghost" :disabled="busy" @click="emit('back', undefined)">Back</button>
      <span />
      <button type="button" class="ap-btn ap-btn-ghost" :disabled="busy" @click="emit('skip', undefined)">Skip for now</button>
      <button type="button" class="ap-btn ap-btn-primary" data-primary :disabled="loading || busy || uploadingLogo" @click="submit">
        <Icon v-if="busy" icon="tabler:loader-2" class="spin" aria-hidden="true" /> Continue
      </button>
    </div>
  </div>
</template>
