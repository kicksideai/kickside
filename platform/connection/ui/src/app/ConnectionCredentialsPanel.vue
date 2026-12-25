<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, nextTick } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import { api } from '@wippy-fe/proxy'
import { apiError } from '../constants'
import type { CredentialField } from './connection-picker.types.ts'

export interface SecretFieldDecl {
  path: string[]
  type: 'string'
}

interface PresenceResponse {
  success: boolean
  context_revision: number
  secret_fields: SecretFieldDecl[]
  secrets: unknown
}

export interface SecretChange {
  path: string[]
  value?: string
  clear?: true
}

interface CredentialRow {
  key: string
  path: string[]
  label: string
  help: string
  set: boolean
  mode: 'keep' | 'replace' | 'clear'
  value: string
  revealed: boolean
}

const props = withDefaults(defineProps<{
  componentId: string
  schemaFields?: CredentialField[]
  disabled?: boolean
  /** When true (e.g. embedded under a custom setup WC), renders its own Save credentials action. */
  standalone?: boolean
  /** Hide the entire block when the connection declares no secret_fields (used under custom WCs). */
  hideWhenEmpty?: boolean
}>(), {
  schemaFields: () => [],
  disabled: false,
  standalone: false,
  hideWhenEmpty: false,
})

const emit = defineEmits<{
  (e: 'saved'): void
  (e: 'change', state: { changed: boolean; loading: boolean; hasError: boolean; count: number }): void
}>()

const rows = ref<CredentialRow[]>([])
const revision = ref(0)
const loading = ref(true)
const saving = ref(false)
const loadError = ref('')
const saveError = ref('')
const savedNotice = ref('')
const hostEl = ref<HTMLElement | null>(null)

const isBusy = computed(() => props.disabled || saving.value)
const changed = computed(() => rows.value.some(row => row.mode !== 'keep'))
const pendingCount = computed(() => rows.value.filter(row => row.mode !== 'keep').length)
const configuredCount = computed(() => rows.value.filter(row => row.set).length)
const summaryText = computed(() => {
  if (!rows.value.length) return ''
  if (pendingCount.value > 0) return `${pendingCount.value} pending ${pendingCount.value === 1 ? 'change' : 'changes'}`
  return `${configuredCount.value} of ${rows.value.length} configured`
})
const shouldRender = computed(() => !props.hideWhenEmpty || loading.value || !!loadError.value || rows.value.length > 0)

function notify() {
  emit('change', {
    changed: changed.value,
    loading: loading.value,
    hasError: !!loadError.value,
    count: rows.value.length,
  })
}

function humanizeKey(key: string): string {
  const leaf = key.split('.').pop() || key
  const words = leaf.replace(/[_-]+/g, ' ').trim()
  if (!words) return key
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function schemaForPath(path: string[]): CredentialField | undefined {
  const joined = path.join('.')
  return props.schemaFields.find(f => f.key === joined)
}

function presence(value: unknown, path: string[]): boolean {
  let current = value
  for (const part of path) {
    if (!current || typeof current !== 'object' || Array.isArray(current)) {
      throw new Error('Credential presence is unavailable')
    }
    current = (current as Record<string, unknown>)[part]
  }
  if (!current || typeof current !== 'object' || Array.isArray(current)
    || typeof (current as Record<string, unknown>).set !== 'boolean') {
    throw new Error('Credential presence is unavailable')
  }
  return (current as { set: boolean }).set
}

function forget() {
  for (const row of rows.value) {
    row.value = ''
    row.revealed = false
  }
}

async function load() {
  loading.value = true
  loadError.value = ''
  saveError.value = ''
  savedNotice.value = ''
  try {
    const response = await api.get(`/api/v1/connections/${encodeURIComponent(props.componentId)}`)
    const data = response.data as PresenceResponse
    if (!data?.success || !Number.isInteger(data.context_revision) || !Array.isArray(data.secret_fields)) {
      throw new Error('Credential presence is unavailable')
    }
    rows.value = data.secret_fields.map(field => {
      if (!field || field.type !== 'string' || !Array.isArray(field.path) || !field.path.length
        || field.path.some(part => typeof part !== 'string' || !part)) {
        throw new Error('Credential presence is unavailable')
      }
      const key = field.path.join('.')
      const matched = schemaForPath(field.path)
      return {
        key,
        path: field.path,
        label: matched?.label || humanizeKey(key),
        help: matched?.help || '',
        set: presence(data.secrets, field.path),
        mode: 'keep',
        value: '',
        revealed: false,
      }
    })
    revision.value = data.context_revision
  } catch (err) {
    rows.value = []
    loadError.value = apiError(err)
  } finally {
    loading.value = false
    notify()
  }
}

function startReplace(row: CredentialRow) {
  row.mode = 'replace'
  row.value = ''
  row.revealed = false
  saveError.value = ''
  savedNotice.value = ''
  notify()
  nextTick(() => {
    const input = hostEl.value?.querySelector(`[data-secret-key="${row.key}"] input`) as HTMLInputElement | null
    input?.focus()
  })
}

function startClear(row: CredentialRow) {
  row.mode = 'clear'
  row.value = ''
  row.revealed = false
  saveError.value = ''
  savedNotice.value = ''
  notify()
}

function revertRow(row: CredentialRow) {
  row.mode = 'keep'
  row.value = ''
  row.revealed = false
  saveError.value = ''
  savedNotice.value = ''
  notify()
}

function validate(): string {
  for (const row of rows.value) {
    if (row.mode === 'replace' && !row.value) {
      nextTick(() => {
        const input = hostEl.value?.querySelector(`[data-secret-key="${row.key}"] input`) as HTMLInputElement | null
        input?.focus()
      })
      return `Enter a replacement for ${row.label} or keep the current value.`
    }
  }
  return ''
}

function buildChanges(): SecretChange[] {
  return rows.value
    .filter(row => row.mode !== 'keep')
    .map(row => row.mode === 'clear'
      ? { path: row.path, clear: true as const }
      : { path: row.path, value: row.value })
}

function resetAfterSave() {
  forget()
  for (const row of rows.value) {
    if (row.mode === 'replace') row.set = true
    else if (row.mode === 'clear') row.set = false
    row.mode = 'keep'
  }
  notify()
}

async function saveStandalone() {
  if (saving.value || !changed.value) return
  saveError.value = ''
  savedNotice.value = ''
  const err = validate()
  if (err) {
    saveError.value = err
    return
  }
  saving.value = true
  try {
    const { data } = await api.put(`/api/v1/connections/${encodeURIComponent(props.componentId)}`, {
      secrets: buildChanges(),
      expected_revision: revision.value,
    })
    if (!data?.success) throw new Error('Credential update failed')
    resetAfterSave()
    await load()
    savedNotice.value = 'Credentials updated.'
    emit('saved')
  } catch (e) {
    saveError.value = apiError(e)
  } finally {
    saving.value = false
  }
}

function statusText(row: CredentialRow): string {
  if (row.mode === 'replace') return row.set ? 'Replacing' : 'Setting'
  if (row.mode === 'clear') return 'Will be cleared'
  return row.set ? 'Configured' : 'Not set'
}

function statusTone(row: CredentialRow): string {
  if (row.mode === 'replace') return 'is-primary'
  if (row.mode === 'clear') return 'is-danger'
  return row.set ? 'is-success' : 'is-muted'
}

onMounted(load)
onBeforeUnmount(forget)

defineExpose({
  changed,
  loading,
  loadError,
  revision,
  validate,
  buildChanges,
  forget,
  resetAfterSave,
  reload: load,
})
</script>

<template>
  <section v-if="shouldRender" ref="hostEl" class="kx-cred-section" aria-label="Encrypted credentials">
    <div class="kx-cred-section-head">
      <div class="kx-field-section-lbl">Credentials</div>
      <span v-if="!loading && !loadError && summaryText" class="kx-cred-summary" :class="pendingCount > 0 && 'is-pending'">
        {{ summaryText }}
      </span>
    </div>

    <div v-if="loading" class="kx-cred-state" role="status">
      <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />
      <span>Loading credential status…</span>
    </div>

    <div v-else-if="loadError" class="kx-err inline" role="alert">{{ loadError }}</div>

    <p v-else-if="!rows.length" class="kx-cred-empty">
      This connection does not store encrypted credentials.
    </p>

    <div v-else class="kx-cred-list">
      <div
        v-for="row in rows"
        :key="row.key"
        class="kx-cred-card"
        :class="[`is-${row.mode}`]"
        :data-secret-key="row.key"
      >
        <div class="kx-cred-head">
          <div class="kx-cred-meta">
            <span class="kx-cred-title kx-cut">{{ row.label }}</span>
            <span class="kx-cred-pill" :class="statusTone(row)">{{ statusText(row) }}</span>
          </div>

          <div class="kx-cred-actions">
            <template v-if="row.mode === 'keep'">
              <button
                type="button"
                class="kx-cred-btn"
                :disabled="isBusy"
                :aria-label="`${row.set ? 'Replace' : 'Set'} ${row.label}`"
                @click="startReplace(row)"
              >
                <Icon icon="tabler:pencil" aria-hidden="true" />
                <span>{{ row.set ? 'Replace' : 'Set' }}</span>
              </button>
              <button
                v-if="row.set"
                type="button"
                class="kx-cred-btn is-danger"
                :disabled="isBusy"
                :aria-label="`Clear ${row.label}`"
                @click="startClear(row)"
              >
                <Icon icon="tabler:trash" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </template>
            <button
              v-else
              type="button"
              class="kx-cred-btn"
              :disabled="isBusy"
              :aria-label="`Keep current ${row.label}`"
              @click="revertRow(row)"
            >
              <Icon icon="tabler:arrow-back-up" aria-hidden="true" />
              <span>Keep current</span>
            </button>
          </div>
        </div>

        <p v-if="(row.help || row.label.toLowerCase() !== row.key.toLowerCase()) && row.mode === 'keep'" class="kx-field-help kx-cred-help">
          <code v-if="row.label.toLowerCase() !== row.key.toLowerCase()" class="kx-cred-key">{{ row.key }}</code>
          <span v-if="row.help">{{ row.help }}</span>
        </p>

        <div v-if="row.mode === 'replace'" class="kx-cred-input-wrap">
          <span class="kx-pw-wrap">
            <input
              v-model="row.value"
              :type="row.revealed ? 'text' : 'password'"
              autocomplete="new-password"
              class="kx-input kx-pw-input"
              :placeholder="`Enter new ${row.label.toLowerCase()}`"
              :aria-label="`Replace ${row.key}`"
              :disabled="isBusy"
              @input="saveError = ''; notify()"
            />
            <button
              type="button"
              class="kx-pw-toggle"
              :disabled="isBusy"
              :aria-label="row.revealed ? `Hide ${row.label}` : `Show ${row.label}`"
              :aria-pressed="row.revealed"
              @click.prevent="row.revealed = !row.revealed"
            >
              <Icon :icon="row.revealed ? 'tabler:eye-off' : 'tabler:eye'" aria-hidden="true" />
            </button>
          </span>
          <p v-if="row.help" class="kx-field-help">{{ row.help }}</p>
        </div>

        <p v-else-if="row.mode === 'clear'" class="kx-cred-clear-note">
          This stored value will be removed when you save.
        </p>
      </div>
    </div>

    <div v-if="saveError" class="kx-err inline" role="alert">{{ saveError }}</div>
    <p v-if="savedNotice" class="kx-cred-saved" role="status">{{ savedNotice }}</p>

    <div v-if="standalone && !loading && !loadError && rows.length" class="kx-cred-foot">
      <Button
        data-action="save-secrets"
        size="small"
        :loading="saving"
        :disabled="isBusy || !changed"
        :label="saving ? 'Saving…' : 'Save credentials'"
        @click="saveStandalone"
      />
    </div>
  </section>
</template>
