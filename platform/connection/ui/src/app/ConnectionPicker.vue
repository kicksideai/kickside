<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import { api, loadByTagName } from '@wippy-fe/proxy'
import { apiError } from '../constants'
import { registerConnectionIcons } from '../icons'
import { useConnectionOAuth } from './useConnectionOAuth.ts'
import CredentialFieldRow from './CredentialFieldRow.vue'
import ConnectionCredentialsPanel from './ConnectionCredentialsPanel.vue'
import type { Provider, CredentialField, FieldCondition } from './connection-picker.types.ts'
import type { Connection } from './connections.types.ts'

registerConnectionIcons()

const dialogPt = {
  header: { class: 'kx-modal-head' },
  content: { class: 'kx-dialog-content' },
  footer: { class: 'kx-modal-foot' },
}

// Connect-an-app dialog, two-pane (matches the knowledge / automations popup):
//   Left  — a searchable, category-grouped catalog of providers.
//   Right — the selected provider's configuration: its own setup web component,
//           or the generic form (name + credentials, or OAuth permissions).
// OAuth providers open consent in a popup window; the self-contained
// oauth_callback page completes the exchange and postMessages back.
const props = defineProps<{
  providers: Provider[]
  // If set, pre-select this provider's setup directly.
  provider?: string
  // If set, re-authorize this existing connection (grant more scopes) rather than
  // creating a new one — carries the component_id so init updates it in place.
  reauth?: { componentId: string; name?: string; scopes?: string[] }
  // If set, edit an existing non-OAuth connection's name and encrypted credentials
  // in place via PUT /api/v1/connections/:id inside the same modal chrome.
  editing?: Connection
}>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'connected'): void }>()

const open = ref(true)
const search = ref('')
const selected = ref<Provider | null>(null)
const customHost = ref<HTMLElement | null>(null)
let customEl: HTMLElement | null = null
let customMountVersion = 0
const customUiLoading = ref(false)
const customUiError = ref('')

// configure-step state
const connName = ref('')
const selectedScopes = ref<Set<string>>(new Set())
const credentialValues = ref<Record<string, string | boolean>>({})
const revealedPasswords = ref<Record<string, boolean>>({})
const advancedOpen = ref(false)
const invalidFieldKeys = ref<Set<string>>(new Set())
const searchInput = ref<HTMLInputElement | null>(null)
const nameInput = ref<HTMLInputElement | null>(null)
const formEl = ref<HTMLElement | null>(null)
const credPanel = ref<InstanceType<typeof ConnectionCredentialsPanel> | null>(null)
const credState = ref({ changed: false, loading: false, hasError: false, count: 0 })
const savingEdit = ref(false)
const advPanelId = `kx-adv-panel-${Math.random().toString(36).slice(2, 9)}`


const isEditing = computed(() => !!props.editing)
const isReauth = computed(() => !!props.reauth)
const isSinglePane = computed(() => isEditing.value || isReauth.value)
const hasCustomUi = computed(() => !isEditing.value && !!(selected.value && selected.value.create_ui_id))
const isCredentialProvider = computed(() => !isEditing.value && !!(selected.value?.credential_schema && !selected.value?.oauth_provider))
const credentialFields = computed(() => selected.value?.credential_schema?.fields ?? [])
const editNameChanged = computed(() => isEditing.value && connName.value.trim() !== (props.editing?.name || '').trim())
const canSaveEdit = computed(() => {
  if (!isEditing.value || savingEdit.value || credState.value.loading) return false
  return (editNameChanged.value && connName.value.trim().length > 0) || credState.value.changed
})

function fieldDefaultValue(field: CredentialField): string | boolean {
  if (field.type === 'checkbox') return typeof field.default === 'boolean' ? field.default : false
  if (field.default === undefined || field.default === null) return ''
  return String(field.default)
}

function matchesCondition(rule?: FieldCondition): boolean {
  if (!rule) return true
  const refKey = rule.key || rule.field
  if (!refKey) return false
  return credentialValues.value[refKey] === rule.equals
}

function isFieldVisible(field: CredentialField): boolean {
  return matchesCondition(field.visible_if)
}

function isFieldRequired(field: CredentialField): boolean {
  return field.required === true || (field.required_if ? matchesCondition(field.required_if) : false)
}

interface FieldSectionGroup {
  name: string
  fields: CredentialField[]
}

function groupBySection(fields: CredentialField[]): FieldSectionGroup[] {
  const groups: FieldSectionGroup[] = []
  for (const field of fields) {
    const name = (field.section ?? '').trim()
    const last = groups[groups.length - 1]
    if (last && last.name === name) {
      last.fields.push(field)
    } else {
      groups.push({ name, fields: [field] })
    }
  }
  return groups
}

const visibleCredentialFields = computed(() => credentialFields.value.filter(isFieldVisible))
const primaryFields = computed(() => visibleCredentialFields.value.filter(f => !f.advanced))
const advancedFields = computed(() => visibleCredentialFields.value.filter(f => !!f.advanced))
const primaryGroups = computed(() => groupBySection(primaryFields.value))
const advancedGroups = computed(() => groupBySection(advancedFields.value))
const advancedCustomizedCount = computed(() =>
  advancedFields.value.filter(f => credentialValues.value[f.key] !== fieldDefaultValue(f)).length
)
const key = (p: Provider) => p.provider ?? ''
const label = (p: Provider) => p.title ?? p.name ?? p.oauth_provider ?? 'Provider'
const icon = (p: Provider) => p.icon || 'tabler:plug'
const optionalScopes = computed(() => (selected.value?.available_scopes ?? []).filter(s => !isDefault(selected.value!, s.scope)))
// One sentence from the labels the service declares; without a label for each
// permission there is no line.
const alwaysIncluded = computed(() => {
  const scopes = (selected.value?.available_scopes ?? []).filter(s => isDefault(selected.value!, s.scope))
  if (scopes.some(s => !s.name || s.name === s.scope)) return ''
  const labels = [...new Set(scopes.map(s => s.name!.toLowerCase()))]
  const last = labels.pop()
  return labels.length ? `${labels.join(', ')}, and ${last}` : last ?? ''
})
const scopeCount = computed(() => optionalScopes.value.filter(s => selectedScopes.value.has(s.scope)).length)

const headIcon = computed(() => {
  if (props.editing) return props.editing.icon || (selected.value ? icon(selected.value) : 'tabler:plug-connected')
  return selected.value ? icon(selected.value) : 'tabler:plug-connected'
})
const headTitle = computed(() => {
  if (props.editing) return `Edit ${props.editing.name || (selected.value ? label(selected.value) : 'Connection')}`
  if (!selected.value) return 'Connect an app'
  return `${isReauth.value ? 'Reconnect' : 'Connect'} ${label(selected.value)}`
})
const headSub = computed(() => {
  if (props.editing) {
    const provTitle = selected.value ? label(selected.value) : (props.editing.provider || 'Connection')
    return `${provTitle} · Update name or stored credentials.`
  }
  if (!selected.value) return 'Pick a service — your agents and automations can then use it.'
  return selected.value.description || 'Configure and connect this service.'
})

// Category comes from the provider's registry entry (meta.group). The SPA holds
// no provider-specific knowledge; a new provider declares its own group.
function category(p: Provider): string {
  const g = (p.group ?? '').trim()
  return g || 'Other'
}

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return props.providers
  return props.providers.filter(p =>
    label(p).toLowerCase().includes(q)
    || (p.description ?? '').toLowerCase().includes(q)
    || key(p).toLowerCase().includes(q)
    || category(p).toLowerCase().includes(q))
})

// Group order is derived from the providers themselves: categories sorted
// alphabetically, with the catch-all 'Other' always last. No fixed list.
const groups = computed(() => {
  const buckets = new Map<string, Provider[]>()
  for (const p of filtered.value) {
    const c = category(p)
    if (!buckets.has(c)) buckets.set(c, [])
    buckets.get(c)!.push(p)
  }
  for (const list of buckets.values()) list.sort((a, b) => label(a).localeCompare(label(b)))
  return [...buckets.entries()].sort(([a], [b]) => {
    if (a === 'Other') return 1
    if (b === 'Other') return -1
    return a.localeCompare(b)
  })
})

function pick(p: Provider) {
  if (connecting.value || (selected.value && key(selected.value) === key(p))) return
  // Switching providers: drop any in-flight popup + previously mounted custom UI.
  resetOAuthAttempt()
  unmountCustomUi()
  selected.value = p
  connName.value = 'My ' + label(p)
  const chosen = props.reauth ? props.reauth.scopes ?? [] : (p.available_scopes ?? []).filter(s => s.preselected).map(s => s.scope)
  selectedScopes.value = new Set([...(p.default_scopes ?? []), ...chosen])
  credentialValues.value = {}
  for (const field of p.credential_schema?.fields ?? []) {
    credentialValues.value[field.key] = fieldDefaultValue(field)
  }
  revealedPasswords.value = {}
  advancedOpen.value = false
  invalidFieldKeys.value = new Set()
  connectError.value = ''
  pendingAuthUrl.value = ''
}
function chooseAnother() {
  resetOAuthAttempt()
  unmountCustomUi()
  selected.value = null
  revealedPasswords.value = {}
  advancedOpen.value = false
  invalidFieldKeys.value = new Set()
  connectError.value = ''
}
function isDefault(p: Provider, s: string) { return (p.default_scopes ?? []).includes(s) }
function toggleScope(s: string) {
  const next = new Set(selectedScopes.value)
  next.has(s) ? next.delete(s) : next.add(s)
  selectedScopes.value = next
}

function updateCredentialValue(fieldKey: string, value: string | boolean) {
  credentialValues.value[fieldKey] = value
  if (invalidFieldKeys.value.has(fieldKey)) {
    const next = new Set(invalidFieldKeys.value)
    next.delete(fieldKey)
    invalidFieldKeys.value = next
  }
}

function togglePasswordReveal(fieldKey: string) {
  revealedPasswords.value[fieldKey] = !revealedPasswords.value[fieldKey]
}

function credentialPrivateContext(): Record<string, string | boolean> {
  const out: Record<string, string | boolean> = {}
  for (const field of credentialFields.value) {
    const raw = credentialValues.value[field.key]
    if (field.type === 'checkbox') {
      out[field.key] = Boolean(raw)
    } else {
      out[field.key] = raw === undefined || raw === null ? '' : String(raw).trim()
    }
  }
  return out
}

function focusInvalidField(fieldKey: string) {
  nextTick(() => {
    const selector = `[data-field-key="${fieldKey}"] input, [data-field-key="${fieldKey}"] textarea, [data-field-key="${fieldKey}"] select`
    const el = formEl.value?.querySelector(selector) as HTMLElement | null
    el?.focus()
  })
}

function credentialValidationError(): string {
  for (const field of visibleCredentialFields.value) {
    const value = credentialValues.value[field.key]
    const empty = value === undefined || value === false || (typeof value === 'string' && value.trim() === '')
    if (isFieldRequired(field) && empty) {
      invalidFieldKeys.value = new Set([field.key])
      if (field.advanced) advancedOpen.value = true
      focusInvalidField(field.key)
      return `${field.label || field.key} is required`
    }
  }
  invalidFieldKeys.value = new Set()
  return ''
}

const oauth = useConnectionOAuth({
  provider: selected,
  reauth: () => props.reauth,
  open,
  connName,
  selectedScopes,
  isCredentialProvider,
  key,
  label,
  credentialPrivateContext,
  credentialValidationError,
  emitConnected: () => emit('connected'),
})
const {
  connecting, connectError, pendingAuthUrl,
  resetOAuthAttempt, doConnect, openBlockedPopup, dispose: disposeOAuth,
} = oauth

// Modular per-plugin UI: if the provider ships a custom setup web component
// (meta.component.create.view), mount it instead of the generic form. The WC
// gets provider-id (+ component-id on reauth) and signals completion via a
// `connection-saved`/`oauth-result` DOM event.
async function mountCustomUi() {
  const p = selected.value
  if (!p || !p.create_ui_id || !customHost.value) return
  const version = ++customMountVersion
  customUiLoading.value = true
  customUiError.value = ''
  try {
    await loadByTagName(p.create_ui_id, { timeoutMs: 8000 })
    if (version !== customMountVersion || selected.value !== p || !customHost.value) return
    const el = document.createElement(p.create_ui_id)
    el.setAttribute('provider-id', key(p))
    if (props.reauth) el.setAttribute('component-id', props.reauth.componentId)
    el.addEventListener('connection-saved', onCustomDone)
    el.addEventListener('oauth-result', onCustomDone)
    customHost.value.replaceChildren(el)
    customEl = el
  } catch (e) {
    if (version === customMountVersion) customUiError.value = 'Failed to load setup UI: ' + apiError(e)
  } finally {
    if (version === customMountVersion) customUiLoading.value = false
  }
}
function onCustomDone(ev: Event) {
  const d = (ev as CustomEvent).detail
  if (d && d.success === false) { connectError.value = d.error || 'Setup failed'; return }
  emit('connected'); open.value = false
}
function unmountCustomUi() {
  customMountVersion++
  customUiLoading.value = false
  customUiError.value = ''
  if (customEl) {
    customEl.removeEventListener('connection-saved', onCustomDone)
    customEl.removeEventListener('oauth-result', onCustomDone)
    customEl.remove()
    customEl = null
  }
}

async function saveEdit() {
  if (!props.editing || savingEdit.value) return
  connectError.value = ''
  const trimmedName = connName.value.trim()
  if (!trimmedName) {
    connectError.value = 'Connection name is required.'
    nameInput.value?.focus()
    return
  }
  const secretErr = credPanel.value?.validate() || ''
  if (secretErr) {
    connectError.value = secretErr
    return
  }
  const payload: Record<string, unknown> = {}
  if (editNameChanged.value) payload.name = trimmedName
  const secretChanges = credPanel.value?.buildChanges() ?? []
  if (secretChanges.length > 0) {
    payload.secrets = secretChanges
    payload.expected_revision = credPanel.value?.revision ?? 0
  }
  if (!Object.keys(payload).length) return
  savingEdit.value = true
  try {
    const { data } = await api.put(`/api/v1/connections/${encodeURIComponent(props.editing.component_id)}`, payload)
    if (!data?.success) throw new Error(data?.error || 'Failed to save connection')
    credPanel.value?.resetAfterSave()
    emit('connected')
    open.value = false
  } catch (e) {
    connectError.value = apiError(e)
  } finally {
    savingEdit.value = false
  }
}

function focusStep() {
  nextTick(() => {
    if (isEditing.value) { nameInput.value?.focus(); return }
    if (!selected.value) { searchInput.value?.focus(); return }
    if (hasCustomUi.value) { mountCustomUi(); return }
    nameInput.value?.focus()
  })
}

onMounted(() => {
  if (props.editing) {
    const direct = props.editing.provider
      ? props.providers.find(p => key(p) === props.editing!.provider)
      : undefined
    if (direct) selected.value = direct
    connName.value = props.editing.name || (direct ? label(direct) : '')
    focusStep()
    return
  }
  let pickedDirectly = false
  if (props.provider) {
    const direct = props.providers.find(p => key(p) === props.provider)
    if (direct) {
      pickedDirectly = true
      pick(direct)
      if (props.reauth?.name) connName.value = props.reauth.name
    }
  }
  // pick() changes selected, whose watcher schedules the mount. Calling
  // focusStep here as well started two competing provider-bundle loads.
  if (!pickedDirectly) focusStep()
})
watch(selected, focusStep)
onUnmounted(() => {
  disposeOAuth()
  unmountCustomUi()
})
watch(open, v => { if (!v) emit('close') })
</script>

<template>
  <Dialog
    v-model:visible="open"
    :modal="true"
    :dismissable-mask="true"
    :close-on-escape="!connecting && !savingEdit"
    :closable="!connecting && !savingEdit"
    class="kx-modal"
    :class="isSinglePane ? 'kx-modal-single' : 'kx-modal-2p'"
    :pt="dialogPt"
    :aria-label="headTitle"
  >
    <template #header>
      <span class="kx-modal-head-icon"><Icon :icon="headIcon" aria-hidden="true" /></span>
      <span class="kx-modal-head-text">
        <span v-cut-title class="kx-modal-head-title kx-cut">{{ headTitle }}</span>
        <span v-cut-title class="kx-modal-head-sub">{{ headSub }}</span>
      </span>
    </template>

    <!-- Single-pane unified Edit mode for non-OAuth connections -->
    <div v-if="isEditing && editing" class="kx-edit-body">
      <div ref="formEl" class="kx-form">
        <label class="kx-field">
          <span class="kx-field-lbl">Connection name</span>
          <input
            ref="nameInput"
            v-model="connName"
            type="text"
            class="kx-input"
            aria-label="Connection name"
            :disabled="savingEdit"
            @keydown.enter.prevent="saveEdit"
          />
        </label>

        <ConnectionCredentialsPanel
          ref="credPanel"
          :component-id="editing.component_id"
          :schema-fields="credentialFields"
          :disabled="savingEdit"
          @change="credState = $event"
        />

        <div v-if="connectError" class="kx-err inline" role="alert">{{ connectError }}</div>
      </div>
    </div>

    <div v-else class="kx-2p" :class="[selected && 'picked', isSinglePane && 'is-single']">
        <!-- Left: provider catalog (only when adding a new connection) -->
        <div v-if="!isSinglePane" class="kx-2p-l">
          <div class="kx-2p-l-top">
            <div class="kx-cat-search" role="search">
              <Icon icon="tabler:search" aria-hidden="true" />
              <input ref="searchInput" v-model="search" type="text" placeholder="Search apps…" aria-label="Search apps" />
            </div>
          </div>

          <div class="kx-2p-l-list">
            <div v-if="!filtered.length" class="kx-cat-empty">
              {{ search ? `No apps match “${search}”` : 'No providers available. Install a provider module to add one.' }}
            </div>

            <template v-for="[cat, list] in groups" :key="cat">
              <div class="kx-cat-grp-lbl">{{ cat }}</div>
              <div class="kx-cat">
                <button
                  v-for="p in list"
                  :key="key(p)"
                  type="button"
                  :data-provider-key="key(p)"
                  class="kx-cat-card"
                  :class="{ sel: selected && key(selected) === key(p) }"
                  :disabled="connecting"
                  @click="pick(p)"
                >
                  <span class="kx-cat-ico"><Icon :icon="icon(p)" aria-hidden="true" /></span>
                  <span class="kx-cat-text">
                    <span class="kx-cat-name">{{ label(p) }}</span>
                    <span v-cut-title class="kx-cat-desc">{{ p.description || `Set up ${label(p)}` }}</span>
                  </span>
                  <Icon v-if="selected && key(selected) === key(p)" icon="tabler:check" class="kx-cat-check" aria-hidden="true" />
                </button>
              </div>
            </template>
          </div>
        </div>

        <!-- Right: configuration for the selected provider -->
        <div class="kx-2p-r">
          <Button v-if="selected && !isReauth" class="kx-2p-back" label="Choose another app" severity="secondary" text size="small" :disabled="connecting" @click="chooseAnother">
            <template #icon><Icon icon="tabler:arrow-left" aria-hidden="true" /></template>
          </Button>
          <div class="kx-2p-r-head">{{ selected ? 'Configure' : '' }}</div>
          <div class="kx-2p-r-body">
            <!-- nothing selected yet -->
            <div v-if="!selected" class="kx-cfg-empty">
              <Icon icon="tabler:plug" aria-hidden="true" />
              <span>Select a service on the left to set it up.</span>
            </div>

            <!-- provider-supplied custom setup UI -->
            <div v-else-if="hasCustomUi" class="kx-engine-stack">
              <div class="kx-engine-wrap">
                <div ref="customHost" class="kx-engine-host"></div>
                <div v-if="customUiLoading" class="kx-cfg-state kx-engine-state" role="status">
                  <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />
                  Loading setup…
                </div>
                <div v-else-if="customUiError" class="kx-engine-error" role="alert">
                  <span>{{ customUiError }}</span>
                  <button type="button" @click="mountCustomUi">Retry</button>
                </div>
              </div>
              <ConnectionCredentialsPanel
                v-if="isReauth && reauth?.componentId"
                :component-id="reauth.componentId"
                :schema-fields="credentialFields"
                :standalone="true"
                :hide-when-empty="true"
                @saved="emit('connected')"
              />
            </div>

            <!-- generic form: name + credentials / OAuth permissions -->
            <div v-else ref="formEl" class="kx-form">
              <p class="kx-2p-r-note">
                <template v-if="isCredentialProvider">Enter credentials for <strong>{{ label(selected) }}</strong>. The connection is checked before it is saved.</template>
                <template v-else-if="isReauth">Re-authorizing <strong>{{ label(selected) }}</strong> — adjust the permissions below and reconnect to update this connection.</template>
                <template v-else>A popup opens for <strong>{{ label(selected) }}</strong> authorization. Choose what to grant, then connect.</template>
              </p>

              <label class="kx-field">
                <span class="kx-field-lbl">Connection name</span>
                <input ref="nameInput" v-model="connName" type="text" class="kx-input" aria-label="Connection name" :disabled="connecting" @keydown.enter.prevent="doConnect" />
              </label>

              <!-- primary credential fields -->
              <template v-for="(grp, gIdx) in primaryGroups" :key="`p-${gIdx}-${grp.name}`">
                <div v-if="grp.name" class="kx-field-section-lbl">{{ grp.name }}</div>
                <CredentialFieldRow
                  v-for="field in grp.fields"
                  :key="field.key"
                  :field="field"
                  :model-value="credentialValues[field.key]"
                  :disabled="connecting"
                  :required="isFieldRequired(field)"
                  :invalid="invalidFieldKeys.has(field.key)"
                  :revealed="!!revealedPasswords[field.key]"
                  @update:model-value="updateCredentialValue(field.key, $event)"
                  @toggle-reveal="togglePasswordReveal(field.key)"
                  @submit="doConnect"
                />
              </template>

              <!-- collapsible advanced settings -->
              <div v-if="advancedFields.length" class="kx-adv">
                <button
                  type="button"
                  class="kx-adv-toggle"
                  :aria-expanded="advancedOpen"
                  :aria-controls="advPanelId"
                  @click="advancedOpen = !advancedOpen"
                >
                  <Icon :icon="advancedOpen ? 'tabler:chevron-down' : 'tabler:chevron-right'" class="kx-adv-chev" aria-hidden="true" />
                  <span class="kx-adv-title">Advanced settings</span>
                  <span class="kx-adv-meta">{{ advancedFields.length }} {{ advancedFields.length === 1 ? 'option' : 'options' }}</span>
                  <span v-if="advancedCustomizedCount" class="kx-adv-badge">{{ advancedCustomizedCount }} customized</span>
                </button>
                <div v-show="advancedOpen" :id="advPanelId" class="kx-adv-body">
                  <template v-for="(grp, gIdx) in advancedGroups" :key="`a-${gIdx}-${grp.name}`">
                    <div v-if="grp.name" class="kx-field-section-lbl">{{ grp.name }}</div>
                    <CredentialFieldRow
                      v-for="field in grp.fields"
                      :key="field.key"
                      :field="field"
                      :model-value="credentialValues[field.key]"
                      :disabled="connecting"
                      :required="isFieldRequired(field)"
                      :invalid="invalidFieldKeys.has(field.key)"
                      :revealed="!!revealedPasswords[field.key]"
                      @update:model-value="updateCredentialValue(field.key, $event)"
                      @toggle-reveal="togglePasswordReveal(field.key)"
                      @submit="doConnect"
                    />
                  </template>
                </div>
              </div>

              <!-- OAuth permissions -->
              <div v-if="!isCredentialProvider && (optionalScopes.length || alwaysIncluded)" class="kx-field">
                <span class="kx-field-lbl kx-scopes-label">Permissions <span v-if="optionalScopes.length" class="kx-field-hint-inline">— {{ scopeCount }} selected</span></span>
                <div v-if="optionalScopes.length" class="kx-scopes" :class="connecting && 'kx-disabled'">
                  <label v-for="s in optionalScopes" :key="s.scope" class="kx-scope">
                    <input
                      type="checkbox"
                      :checked="selectedScopes.has(s.scope)"
                      :disabled="connecting"
                      @change="toggleScope(s.scope)"
                    />
                    <span class="kx-scope-txt">
                      <span class="kx-scope-nm">{{ s.name || s.scope }}</span>
                      <span v-if="s.description" class="kx-scope-desc">{{ s.description }}</span>
                    </span>
                  </label>
                </div>
                <span v-if="alwaysIncluded" class="kx-field-hint-inline kx-scopes-always">Always included: {{ alwaysIncluded }}</span>
              </div>
            </div>
          </div>
          <div v-if="selected && !hasCustomUi && (pendingAuthUrl || connecting || connectError)" class="kx-2p-r-state">
            <!-- waiting / popup-blocked states -->
            <div v-if="pendingAuthUrl" class="kx-cfg-state warn">
              <span>Your browser blocked the popup.</span>
              <button @click="openBlockedPopup">Open authorization</button>
            </div>
            <div v-else-if="connecting" class="kx-cfg-state">
              <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />
              {{ isCredentialProvider ? 'Checking connection…' : 'Complete sign-in in the popup window…' }}
            </div>

            <div v-if="connectError" class="kx-err inline">{{ connectError }}</div>
          </div>
        </div>
      </div>

    <template #footer>
      <Button label="Cancel" severity="secondary" outlined :disabled="connecting || savingEdit" @click="open = false" />
      <Button
        v-if="isEditing"
        data-action="save-connection"
        :loading="savingEdit"
        :disabled="!canSaveEdit"
        :label="savingEdit ? 'Saving…' : 'Save changes'"
        @click="saveEdit"
      />
      <Button
        v-else-if="selected && !hasCustomUi"
        data-connect
        :loading="connecting"
        :disabled="connecting"
        :label="connecting ? (isCredentialProvider ? 'Checking…' : 'Waiting…') : (selected.credential_schema?.submit_label || (isReauth ? 'Reconnect' : 'Connect'))"
        @click="doConnect"
      >
        <template #icon><Icon icon="tabler:plug-connected" aria-hidden="true" /></template>
      </Button>
    </template>
  </Dialog>
</template>
