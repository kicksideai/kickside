<script setup lang="ts">
import { ref, computed, onMounted, useId } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import ToggleSwitch from 'primevue/toggleswitch'
import { useEvents, useProps } from '@wippy-fe/webcomponent-vue'
import { api } from '@wippy-fe/proxy'
import { confirmSettingChange, type DestructiveSetting } from './setting-change'
import WcMount from '@widgets/app/WcMount.vue'

// A shared, config-driven provider settings card. One element, reused by every
// connection/tool provider block: it is handed a `config = { namespace, title?,
// icon?, help?, steps? }` and renders that namespace's declared settings as a tidy,
// purpose-built card — a header, optional numbered steps to take at the provider
// first ({callback} in a step becomes this app's OAuth callback address with a
// copy button), settings grouped by their declared category,
// each with a control fit to its value_type, dirty tracking, a sticky Save /
// Discard toolbar, and per-field reset. It carries no provider-specific
// knowledge; the provider's identity lives in the block config, not here.

interface ProviderConfig {
  namespace: string
  title?: string
  icon?: string
  help?: string
  steps?: string[]
}

interface FieldSchema {
  type?: string
  minimum?: number
  maximum?: number
  minLength?: number
  maxLength?: number
  pattern?: string
  enum?: unknown[]
}

interface Setting extends DestructiveSetting {
  namespace: string
  key: string
  value: unknown
  value_type: 'string' | 'int' | 'bool' | 'duration' | 'json' | 'secret'
  default: unknown
  is_default: boolean
  is_secret?: boolean
  has_value?: boolean
  description?: string
  editable?: boolean
  schema?: FieldSchema | null
  title?: string | null
  category?: string | null
  order?: number | null
  control?: { tag: string; props?: Record<string, unknown> } | null
}

const props = useProps<{ config?: ProviderConfig | null }>()
const emit = useEvents<{ saved: { provider: string } }>()
const cfg = computed<ProviderConfig | null>(() => props.value?.config || null)
const namespace = computed(() => cfg.value?.namespace || '')
const title = computed(() => cfg.value?.title || 'Provider')
const icon = computed(() => cfg.value?.icon || 'tabler:plug-connected')
const help = computed(() => cfg.value?.help || '')

const CALLBACK = '{callback}'
const callback = ref('')
const steps = computed(() => (Array.isArray(cfg.value?.steps) ? cfg.value!.steps! : [])
  .map(step => ({ text: step.replace(CALLBACK, '').trim(), callback: step.includes(CALLBACK) })))
const copied = ref(false)

async function loadCallback() {
  if (!steps.value.some(step => step.callback)) return
  const { data } = await api.get('/api/v1/oauth/providers/discover')
  callback.value = data?.callback_url || ''
}

async function copyCallback() {
  try {
    await navigator.clipboard.writeText(callback.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1400)
  } catch {
    error.value = 'Copying is blocked here. Select the address and copy it.'
  }
}

const loading = ref(true)
const saving = ref(false)
const error = ref('')
const settings = ref<Setting[]>([])
// Live edit buffer keyed by setting key. Secrets hold the typed replacement
// ('' = keep the stored value).
const draft = ref<Record<string, string | number | boolean>>({})

const DEFAULT_CATEGORY = 'General'
const formId = useId()
const fieldId = (s: Setting, part: string) => `${formId}-${encodeURIComponent(s.key)}-${part}`
const controlAttrs = (s: Setting) => ({
  'aria-labelledby': fieldId(s, 'title'),
  'aria-describedby': s.description ? fieldId(s, 'description') : undefined,
})

function humanize(key: string): string {
  const words = key.split(/[._\-\s]+/).filter(Boolean)
  if (!words.length) return key
  return words.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w)).join(' ')
}
const titleOf = (s: Setting) => (s.title && s.title.length ? s.title : humanize(s.key))
const enumOptions = (s: Setting): unknown[] | null =>
  Array.isArray(s.schema?.enum) ? (s.schema!.enum as unknown[]) : null

// Group settings by their declared category, ordered by the smallest member
// order then name; a single default group renders without a subheading.
interface Group { name: string, items: Setting[] }
const groups = computed<Group[]>(() => {
  const buckets = new Map<string, Setting[]>()
  for (const s of settings.value) {
    const c = s.category && s.category.length ? s.category : DEFAULT_CATEGORY
    if (!buckets.has(c)) buckets.set(c, [])
    buckets.get(c)!.push(s)
  }
  const ord = (s: Setting) => (typeof s.order === 'number' ? s.order : 100)
  const out: Group[] = []
  for (const [name, items] of buckets) {
    items.sort((a, b) => ord(a) - ord(b) || titleOf(a).localeCompare(titleOf(b)))
    out.push({ name, items })
  }
  out.sort((a, b) => {
    const oa = Math.min(...a.items.map(ord))
    const ob = Math.min(...b.items.map(ord))
    return oa - ob || a.name.localeCompare(b.name)
  })
  return out
})
const singleDefaultGroup = computed(() =>
  groups.value.length === 1 && groups.value[0].name === DEFAULT_CATEGORY)

function seed(s: Setting, value: unknown) {
  draft.value[s.key] = s.value_type === 'json' ? JSON.stringify(value, null, 2) : (value as string | number | boolean)
}

// A field is dirty when its draft differs from the stored value. A secret is
// dirty only when a replacement has been typed (empty = keep).
function dirtyField(s: Setting): boolean {
  const buf = draft.value[s.key]
  if (s.value_type === 'secret') return String(buf ?? '').length > 0
  if (s.value_type === 'json') return buf !== JSON.stringify(s.value, null, 2)
  return buf !== s.value
}
const dirty = computed(() => settings.value.some(dirtyField))

function coerce(s: Setting, raw: string | number | boolean): unknown {
  switch (s.value_type) {
    case 'int': return Math.trunc(Number(raw))
    case 'bool': return Boolean(raw)
    case 'json': return JSON.parse(String(raw))
    default: return String(raw)
  }
}

async function load() {
  if (!namespace.value) { loading.value = false; return }
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get(`/api/v1/settings?namespace=${encodeURIComponent(namespace.value)}`)
    if (!data?.success) throw new Error(data?.error || 'failed to load settings')
    settings.value = Array.isArray(data.settings) ? (data.settings as Setting[]) : []
    draft.value = {}
    for (const s of settings.value) seed(s, s.value_type === 'secret' ? '' : s.value)
    await loadCallback()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    loading.value = false
  }
}

// Save every dirty field via PUT /api/v1/settings, then reload.
async function save() {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    const changes = settings.value.filter(dirtyField).map(s => ({ s, value: coerce(s, draft.value[s.key]) }))
    for (const { s, value } of changes) {
      if (!await confirmSettingChange(s, value, titleOf(s), 'Save')) return
    }
    for (const { s, value } of changes) {
      const { data } = await api.put('/api/v1/settings', { namespace: s.namespace, key: s.key, value })
      if (!data?.success) throw new Error(data?.error || `could not save ${titleOf(s)}`)
    }
    if (changes.length) emit('saved', { provider: namespace.value })
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    saving.value = false
  }
}

// Reset one field to its declared default (null override), then reload.
async function resetField(s: Setting) {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    if (!await confirmSettingChange(s, s.default, titleOf(s), 'Reset to default')) return
    const { data } = await api.put('/api/v1/settings', { namespace: s.namespace, key: s.key, value: null })
    if (!data?.success) throw new Error(data?.error || 'reset failed')
    emit('saved', { provider: namespace.value })
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="ap">
    <div class="ap-body">
      <header class="ap-bar">
        <span v-if="dirty" class="ap-dirty">Unsaved changes</span>
        <Button
          type="button"
          label="Discard"
          :aria-label="`Discard ${title} changes`" :aria-description="help || undefined"
          severity="secondary"
          outlined
          :disabled="!dirty || saving"
          @click="load" />
        <Button
          type="button"
          :label="saving ? 'Saving…' : 'Save'"
          :aria-label="`Save ${title} settings`" :aria-description="help || undefined"
          :loading="saving"
          :disabled="!dirty || saving"
          @click="save">
          <template #icon>
            <Icon v-if="!saving" icon="tabler:device-floppy" aria-hidden="true" />
          </template>
        </Button>
      </header>

      <div v-if="error" class="ap-msg ap-err">{{ error }}</div>
      <div v-if="loading" class="ap-loading"><Icon icon="tabler:loader-2" class="spin" /> Loading…</div>

      <div v-else class="ap-cards">
        <section class="ap-card">
          <header class="ap-h"><Icon :icon="icon" aria-hidden="true" /> {{ title }}</header>
          <p v-if="help" class="ap-sub">{{ help }}</p>
          <ol v-if="steps.length" class="pv-steps">
            <li v-for="step in steps" :key="step.text">
              {{ step.text }}
              <span v-if="step.callback" class="pv-callback">
                <span v-if="!callback">Set PUBLIC_API_URL for this app first. The address is built from it.</span>
                <code v-if="callback">{{ callback }}</code>
                <Button v-if="callback" type="button" severity="secondary" outlined size="small" :label="copied ? 'Copied' : 'Copy'"
                  aria-label="Copy the callback address" @click="copyCallback" />
              </span>
            </li>
          </ol>

          <div v-if="!settings.length" class="ks-empty">No settings declared.</div>

          <template v-else>
            <div v-for="g in groups" :key="g.name" class="pv-group">
              <h3 v-if="!singleDefaultGroup" class="pv-group-title">{{ g.name }}</h3>

              <div v-for="s in g.items" :key="s.key" class="pv-field">
                <div class="pv-field-head">
                  <span :id="fieldId(s, 'title')" class="ap-blabel">{{ titleOf(s) }}</span>
                  <span v-if="s.is_secret && s.has_value" class="ks-tag kx-tag-caps ks-tag-on">set</span>
                  <span v-else-if="!s.is_default && !s.is_secret" class="ks-tag kx-tag-caps ks-tag-on">overridden</span>
                  <Button
                    v-if="!s.is_default"
                    class="pv-reset"
                    type="button"
                    severity="secondary"
                    text
                    rounded
                    title="Reset to default"
                    :aria-label="`Reset ${titleOf(s)} to default`"
                    :aria-describedby="controlAttrs(s)['aria-describedby']"
                    :disabled="saving"
                    @click="resetField(s)">
                    <template #icon>
                      <Icon icon="tabler:rotate" aria-hidden="true" />
                    </template>
                  </Button>
                </div>

                <template v-if="s.control">
                  <span v-if="s.editable === false">{{ s.value }}</span>
                  <WcMount v-else :tag="s.control.tag" :label="titleOf(s)"
                    :attrs="{ ...s.control.props, role: 'group', description: s.description, ...controlAttrs(s), value: coerce(s, draft[s.key]) }"
                    @select="seed(s, $event)" />
                  <p :id="fieldId(s, 'description')" v-if="s.description" class="ap-hint">{{ s.description }}</p>
                </template>

                <!-- bool: a real toggle switch -->
                <div v-else-if="s.value_type === 'bool'" class="ap-toggle-row pv-toggle">
                  <div class="ap-toggle-text">
                    <span :id="fieldId(s, 'description')" v-if="s.description" class="ap-toggle-desc">{{ s.description }}</span>
                  </div>
                  <ToggleSwitch :pt="{ input: controlAttrs(s) }"
                    :model-value="!!draft[s.key]"
                    @update:model-value="draft[s.key] = $event" />
                </div>

                <template v-else>
                  <Select v-if="enumOptions(s)" class="ap-select" :pt="{ label: controlAttrs(s) }"
                    :model-value="draft[s.key]"
                    :options="enumOptions(s) as unknown[]"
                    @update:model-value="draft[s.key] = $event" />

                  <input v-bind="controlAttrs(s)" v-else-if="s.value_type === 'int'" class="ap-binput" type="number"
                    :min="s.schema?.minimum" :max="s.schema?.maximum"
                    :value="draft[s.key]"
                    @input="draft[s.key] = Number(($event.target as HTMLInputElement).value)" />

                  <input v-bind="controlAttrs(s)" v-else-if="s.value_type === 'secret'" class="ap-binput" type="password" autocomplete="off"
                    :placeholder="s.has_value ? '•••••••• set — type to replace' : 'Not set'"
                    :value="draft[s.key]"
                    @input="draft[s.key] = ($event.target as HTMLInputElement).value" />

                  <textarea v-bind="controlAttrs(s)" v-else-if="s.value_type === 'json'" class="ap-binput pv-textarea" rows="4"
                    :value="draft[s.key] as string"
                    @input="draft[s.key] = ($event.target as HTMLTextAreaElement).value"></textarea>

                  <input v-bind="controlAttrs(s)" v-else class="ap-binput" type="text"
                    :minlength="s.schema?.minLength" :maxlength="s.schema?.maxLength"
                    :value="draft[s.key]"
                    @input="draft[s.key] = ($event.target as HTMLInputElement).value" />

                  <p :id="fieldId(s, 'description')" v-if="s.description" class="ap-hint">{{ s.description }}</p>
                </template>
              </div>
            </div>
          </template>
        </section>
      </div>
    </div>
  </div>
</template>

<!-- Card styles (.pv-*) live in styles.css, which each entry imports `?inline`
     and injects into the shadow DOM; scoped SFC styles are not injected by this
     web-component build, so they must not live here. -->
