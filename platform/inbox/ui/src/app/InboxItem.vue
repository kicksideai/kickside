<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Tag from 'primevue/tag'
import { loadByTagName } from '@wippy-fe/proxy'
import { relativeTime } from '@widgets/app/datetime'
import type { Item } from './item'
import ItemFiles from './ItemFiles.vue'
import { statusLabel, humanizeItemType } from './labels'
import { humanizeKey, formatContext, decisionFields, defaultFormValues, missingRequired } from './decision'

// Full reading view for one item. The HOST owns the chrome — header (icon, title,
// priority, time, read/archive controls) and the action footer — so every item type
// looks consistent. The COMPONENT (if declared) fills the body and receives both
// HTML attributes and structured JS properties kept reactively in sync; types without
// a component (or if the WC fails to load) fall back cleanly to the native body.

const props = defineProps<{
  item: Item
  tag?: string
  icon?: string
  typeLabel?: string
  actions?: string[]
  actionOwner?: 'component'
  resolving?: boolean
  resolvingAction?: string
  stateBusy?: boolean
  /** Where the item stands in the open folder, from 1; 0 when it is not listed there. */
  position?: number
  count?: number
}>()
const emit = defineEmits<{
  (e: 'resolve', payload: { id: string; action: string; form?: Record<string, unknown> }): void
  (e: 'delete', id: string): void
  (e: 'mark-read', payload: { id: string; read: boolean }): void
  (e: 'archive', payload: { id: string; archived: boolean }): void
  (e: 'refresh'): void
  (e: 'step', by: 1 | -1): void
}>()

const host = ref<HTMLElement | null>(null)
const detailBody = ref<HTMLElement | null>(null)
const stepsNav = ref<HTMLElement | null>(null)
const wcLoading = ref(false)
const wcFailed = ref(false)
let mountedEl: HTMLElement | null = null
let mountedItemId: string | null = null
let mountSeq = 0

const pending = computed(() => props.item.status === 'pending')
const isRead = computed(() => props.item.is_read === true || props.item.read_at !== undefined)
const isArchived = computed(() => props.item.is_archived === true || props.item.archived_at !== undefined)
const prevDisabled = computed(() => !props.position || props.position <= 1)
const nextDisabled = computed(() => !!props.position && props.position >= (props.count ?? 0))

// Actions come from the item type declaration, preserving declaration order.
const ACTION_LABEL: Record<string, string> = { approve: 'Approve', reject: 'Reject', dismiss: 'Dismiss' }
const actions = computed(() => {
  const declared = Array.isArray(props.actions) ? props.actions : []
  return declared.filter((action): action is string => typeof action === 'string' && action.length > 0)
})
function actionLabel(a: string): string {
  const meta = props.item.metadata
  if (a === 'approve' && typeof meta?.approve_label === 'string' && meta.approve_label) return meta.approve_label
  if (a === 'reject' && typeof meta?.reject_label === 'string' && meta.reject_label) return meta.reject_label
  return ACTION_LABEL[a] || humanizeKey(a)
}

function formatFieldValue(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value) && value.every(v => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')) {
    return value.map(String).join(', ')
  }
  const view = formatContext(value)
  if (view.kind === 'rows') return view.rows.map(r => `${r.label}: ${r.value}`).join('\n')
  if (view.kind === 'text') return view.text
  return ''
}

const metaFields = computed<Array<{ label: string; value: string; long: boolean }>>(() => {
  const f = (props.item.metadata as { fields?: unknown })?.fields
  if (!Array.isArray(f)) return []
  return f.map((x: Record<string, unknown>) => {
    const formatted = formatFieldValue(x.value)
    return {
      label: String(x.label ?? (typeof x.key === 'string' ? humanizeKey(x.key) : '')),
      value: formatted,
      long: formatted.length > 80 || formatted.includes('\n'),
    }
  })
})

// flow_decision: metadata.context is the upstream
// step's real output, metadata.form an optional set of fields to collect on decision.
const isDecision = computed(() => props.item.item_type === 'flow_decision')
const decisionPrompt = computed(() => {
  const prompt = props.item.metadata?.prompt
  return typeof prompt === 'string' && prompt !== props.item.title ? prompt : ''
})
// Why a review closed without an answer, from the note its producer closed it with.
const closingNote = computed(() => {
  const note = props.item.metadata?.closing_note
  return typeof note === 'string' ? note.trim() : ''
})
const decisionContextView = computed(() => (isDecision.value ? formatContext(props.item.metadata?.context) : { kind: 'empty' as const }))
const decisionFieldsList = computed(() => (isDecision.value ? decisionFields(props.item.metadata?.form) : []))
const submittedFormRows = computed(() => {
  const view = formatContext(props.item.form)
  if (view.kind !== 'rows') return []
  return view.rows.map(row => ({ ...row, label: decisionFieldsList.value.find(field => field.key === row.key)?.label || row.label }))
})
const formValues = ref<Record<string, unknown>>(defaultFormValues(decisionFieldsList.value))
const formValid = computed(() => !missingRequired(decisionFieldsList.value, formValues.value))
function canResolve(action: string): boolean {
  return pending.value && (action !== 'approve' || formValid.value)
}

function textValue(value: unknown): string | undefined { return typeof value === 'string' ? value : undefined }
function numberValue(value: unknown): number | undefined { return typeof value === 'number' ? value : undefined }

function onAction(action: string) {
  if (props.resolving || props.stateBusy || !canResolve(action)) return
  const payload: { id: string; action: string; form?: Record<string, unknown> } = { id: props.item.id, action }
  if (decisionFieldsList.value.length) payload.form = { ...formValues.value }
  emit('resolve', payload)
}

// The declared item-type title reaches the item as typeLabel; an item whose type is not
// a declared registry entry (e.g. a workflow-emitted type) has no title, so its raw
// item_type reads as de-snake-cased Title Case rather than a machine token.
const typeText = computed(() => props.typeLabel || humanizeItemType(props.item.item_type))
function when(unix?: number) { return unix ? new Date(unix * 1000).toLocaleString() : '' }
// The header shows a relative time ("2d ago") with the absolute form one hover away.
function relativeWhen(unix?: number) { return relativeTime(unix, { maxUnit: 'year' }) }
// The dot and the icon tile are not Tags, so they take a class named for the
// priority rather than for a colour; the colour itself still comes from the
// theme's severity ramp, in styles.css.
function priorityClass(p?: string): string {
  return `kx-priority-${p === 'urgent' || p === 'high' || p === 'low' ? p : 'normal'}`
}
// Tag carries severity rather than inheriting a colour, so the same priority
// scale is expressed as PrimeVue severities.
function prioritySeverity(p?: string): string {
  if (p === 'urgent') return 'danger'
  if (p === 'high') return 'warn'
  if (p === 'low') return 'secondary'
  return 'info'
}

// Standard CustomEvents from embedded item-type web components.
function onWcResolve(ev: Event) {
  if (props.resolving || props.stateBusy) return
  const d = (ev as CustomEvent).detail
  if (d && typeof d === 'object' && typeof d.action === 'string' && d.action) {
    emit('resolve', { id: typeof d.id === 'string' && d.id ? d.id : props.item.id, action: d.action, form: d.form })
  }
}
function onWcMarkRead(ev: Event) {
  if (props.resolving || props.stateBusy) return
  const d = (ev as CustomEvent).detail
  const read = typeof d === 'boolean' ? d : (d && typeof d === 'object' && typeof d.read === 'boolean' ? d.read : true)
  const id = d && typeof d === 'object' && typeof d.id === 'string' && d.id ? d.id : props.item.id
  emit('mark-read', { id, read })
}
function onWcArchive(ev: Event) {
  if (props.resolving || props.stateBusy) return
  const d = (ev as CustomEvent).detail
  const archived = typeof d === 'boolean' ? d : (d && typeof d === 'object' && typeof d.archived === 'boolean' ? d.archived : true)
  const id = d && typeof d === 'object' && typeof d.id === 'string' && d.id ? d.id : props.item.id
  emit('archive', { id, archived })
}
function onWcDelete(ev: Event) {
  if (props.resolving || props.stateBusy) return
  const d = (ev as CustomEvent).detail
  const id = d && typeof d === 'object' && typeof d.id === 'string' && d.id ? d.id : props.item.id
  emit('delete', id)
}
function onWcRefresh() {
  emit('refresh')
}

function setOrRemove(el: HTMLElement, name: string, value: string | undefined) {
  if (value !== undefined && value !== '') el.setAttribute(name, value)
  else el.removeAttribute(name)
}

function setProp(el: HTMLElement, key: string, value: unknown) {
  try {
    ;(el as unknown as Record<string, unknown>)[key] = value
  } catch {
    // Some custom elements expose read-only getters; attributes remain the fallback.
  }
}

// Synchronizes both HTML attributes (for declarative/lightweight WCs like
// kickside-inbox-notice and kickside-crm-merge-review) and structured JS
// properties (for rich framework WCs).
function describeItem(el: HTMLElement) {
  const item = props.item
  el.setAttribute('item-id', item.id)
  el.setAttribute('item-type', item.item_type)
  el.setAttribute('content', item.content || '')
  // Built-in notice reads item-title; omit native HTML `title` on it to avoid a
  // browser tooltip over the whole notice body while preserving the documented
  // `title` attribute contract for external item-type web components.
  if (el.tagName.toLowerCase() !== 'kickside-inbox-notice') {
    setOrRemove(el, 'title', item.title)
  } else {
    el.removeAttribute('title')
  }
  setOrRemove(el, 'item-title', item.title)
  setOrRemove(el, 'data-meta', item.metadata ? JSON.stringify(item.metadata) : undefined)
  setOrRemove(el, 'status', item.status)
  setOrRemove(el, 'data-status', item.status)
  setOrRemove(el, 'action', item.action)
  setOrRemove(el, 'data-action', item.action)
  setOrRemove(el, 'priority', item.priority)
  el.setAttribute('data-read', isRead.value ? 'true' : 'false')
  el.setAttribute('data-archived', isArchived.value ? 'true' : 'false')
  setOrRemove(el, 'data-created-at', item.created_at ? String(item.created_at) : undefined)
  setOrRemove(el, 'data-resolved-at', item.resolved_at ? String(item.resolved_at) : undefined)
  setOrRemove(el, 'data-resolving', props.resolving ? 'true' : undefined)

  setProp(el, 'item', item)
  setProp(el, 'itemId', item.id)
  setProp(el, 'itemType', item.item_type)
  setProp(el, 'itemTitle', item.title)
  setProp(el, 'content', item.content || '')
  setProp(el, 'meta', item.metadata || {})
  setProp(el, 'status', item.status)
  setProp(el, 'action', item.action)
  setProp(el, 'priority', item.priority)
  setProp(el, 'read', isRead.value)
  setProp(el, 'archived', isArchived.value)
  setProp(el, 'form', item.form)
  setProp(el, 'files', item.files)
  setProp(el, 'createdAt', item.created_at)
  setProp(el, 'resolvedAt', item.resolved_at)
  setProp(el, 'resolving', Boolean(props.resolving))
}

function unmountWc() {
  if (mountedEl) {
    mountedEl.removeEventListener('inbox-resolve', onWcResolve)
    mountedEl.removeEventListener('inbox-mark-read', onWcMarkRead)
    mountedEl.removeEventListener('inbox-archive', onWcArchive)
    mountedEl.removeEventListener('inbox-delete', onWcDelete)
    mountedEl.removeEventListener('inbox-refresh', onWcRefresh)
    mountedEl = null
  }
  mountedItemId = null
  if (host.value) host.value.innerHTML = ''
}

async function mountWc() {
  const seq = ++mountSeq
  unmountWc()
  if (!props.tag || !host.value) {
    wcLoading.value = false
    return
  }
  const tag = props.tag
  const itemId = props.item.id
  wcLoading.value = true
  wcFailed.value = false
  try {
    await loadByTagName(tag, { timeoutMs: 8000 })
    if (seq !== mountSeq || !host.value || props.tag !== tag || props.item.id !== itemId) return
    const el = document.createElement(tag)
    el.style.display = 'block'
    el.style.height = '100%'
    describeItem(el)
    el.addEventListener('inbox-resolve', onWcResolve)
    el.addEventListener('inbox-mark-read', onWcMarkRead)
    el.addEventListener('inbox-archive', onWcArchive)
    el.addEventListener('inbox-delete', onWcDelete)
    el.addEventListener('inbox-refresh', onWcRefresh)
    host.value.innerHTML = ''
    host.value.appendChild(el)
    mountedEl = el
    mountedItemId = itemId
    wcLoading.value = false
  } catch {
    if (seq === mountSeq) {
      wcLoading.value = false
      wcFailed.value = true
    }
  }
}

function stepBtnEl(btn: 'prev' | 'next'): HTMLButtonElement | null {
  return stepsNav.value?.querySelector<HTMLButtonElement>(
    btn === 'prev' ? '[data-testid="inbox-previous"]' : '[data-testid="inbox-next"]',
  ) ?? null
}

function activeNode(): Element | null {
  const root = stepsNav.value?.getRootNode() as (Document | ShadowRoot) | undefined
  return root?.activeElement ?? null
}

function onStep(by: 1 | -1) {
  const active = activeNode()
  const prevBtn = stepBtnEl('prev')
  const nextBtn = stepBtnEl('next')
  const triggeredBtn = by === -1 ? prevBtn : nextBtn
  const siblingBtn = by === -1 ? nextBtn : prevBtn
  const hadFocus = !!triggeredBtn && active === triggeredBtn
  emit('step', by)
  if (hadFocus) {
    void nextTick(() => {
      if (triggeredBtn && triggeredBtn.isConnected && !triggeredBtn.disabled) {
        if (activeNode() !== triggeredBtn) triggeredBtn.focus()
      } else if (siblingBtn && siblingBtn.isConnected && !siblingBtn.disabled) {
        siblingBtn.focus()
      }
    })
  }
}

function resetScroll() {
  if (!detailBody.value) return
  detailBody.value.scrollTop = 0
  const pane = detailBody.value.closest<HTMLElement>('.kx-detail-pane')
  if (pane) pane.scrollTop = 0
}

// Ensure the shared markdown renderer element is defined before the decision
// body references it, so agent prose renders formatted rather than as raw text.
onMounted(() => {
  resetScroll()
  void loadByTagName('wc-render-markdown', { timeoutMs: 8000 }).catch(() => {})
})
onUnmounted(() => {
  ++mountSeq
  unmountWc()
})

watch(() => props.item.id, () => {
  formValues.value = defaultFormValues(decisionFieldsList.value)
  wcFailed.value = false
  resetScroll()
})

watch(() => props.tag, () => {
  wcFailed.value = false
})

// flush: 'post' guarantees `<div v-if="tag && !wcFailed" ref="host">` is in the
// DOM before mountWc() runs, eliminating the race when item-types load after the
// initial item selection (e.g. deep-linking /inbox/:id).
watch([() => props.tag, () => props.item.id, host], () => {
  if (!props.tag) {
    ++mountSeq
    unmountWc()
    wcLoading.value = false
    wcFailed.value = false
    return
  }
  if (host.value && (!mountedEl || mountedEl.tagName.toLowerCase() !== props.tag.toLowerCase() || mountedItemId !== props.item.id)) {
    wcFailed.value = false
    void mountWc()
  }
}, { immediate: true, flush: 'post' })

watch(
  () => [
    props.item.title,
    props.item.content,
    props.item.metadata,
    props.item.status,
    props.item.action,
    props.item.priority,
    props.item.read_at,
    props.item.is_read,
    props.item.archived_at,
    props.item.is_archived,
    props.item.resolved_at,
    props.item.form,
    props.item.files,
    props.resolving,
  ],
  () => {
    if (mountedEl && mountedItemId === props.item.id) describeItem(mountedEl)
  },
)
</script>

<template>
  <div class="kx-detail">
    <header class="kx-detail-head">
      <div class="kx-detail-icon" :class="priorityClass(item.priority)">
        <Icon :icon="icon || 'tabler:inbox'" aria-hidden="true" />
      </div>
      <div class="kx-detail-title-block">
        <h2 class="kx-detail-title">{{ item.title }}</h2>
        <div class="kx-detail-meta">
          <Tag :severity="prioritySeverity(item.priority)" :value="item.priority" class="kx-pill kx-tag-sm" />
          <span>{{ typeText }}</span>
          <span :title="when(item.created_at)">{{ relativeWhen(item.created_at) }}</span>
          <Tag v-if="!pending" severity="secondary" :value="statusLabel(item)" class="kx-pill kx-tag-sm" />
          <Tag v-if="isArchived" severity="secondary" value="Archived" class="kx-pill kx-tag-sm" />
        </div>
      </div>
      <div class="kx-detail-tools">
        <Button
          type="button"
          text
          rounded
          size="small"
          severity="secondary"
          data-testid="inbox-toggle-read"
          :disabled="stateBusy || resolving"
          :aria-label="isRead ? 'Mark unread' : 'Mark read'"
          :title="isRead ? 'Mark unread' : 'Mark read'"
          @click="emit('mark-read', { id: item.id, read: !isRead })"
        >
          <template #icon="{ class: iconClass }">
            <Icon :icon="isRead ? 'tabler:mail' : 'tabler:mail-opened'" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
        <Button
          type="button"
          text
          rounded
          size="small"
          severity="secondary"
          data-testid="inbox-toggle-archive"
          :disabled="stateBusy || resolving"
          :aria-label="isArchived ? 'Unarchive' : 'Archive'"
          :title="isArchived ? 'Unarchive' : 'Archive'"
          @click="emit('archive', { id: item.id, archived: !isArchived })"
        >
          <template #icon="{ class: iconClass }">
            <Icon :icon="isArchived ? 'tabler:archive-off' : 'tabler:archive'" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </div>
      <nav v-if="count && count > 1" ref="stepsNav" class="kx-steps" aria-label="Inbox items">
        <span v-if="position" class="kx-step-count">{{ position }} of {{ count }}</span>
        <Button
          type="button"
          data-testid="inbox-previous"
          aria-label="Previous item"
          title="Previous item"
          severity="secondary"
          text
          rounded
          size="small"
          :disabled="prevDisabled"
          @click="onStep(-1)"
        >
          <template #icon="{ class: iconClass }"><Icon icon="tabler:chevron-up" :class="iconClass" aria-hidden="true" /></template>
        </Button>
        <Button
          type="button"
          data-testid="inbox-next"
          aria-label="Next item"
          title="Next item"
          severity="secondary"
          text
          rounded
          size="small"
          :disabled="nextDisabled"
          @click="onStep(1)"
        >
          <template #icon="{ class: iconClass }"><Icon icon="tabler:chevron-down" :class="iconClass" aria-hidden="true" /></template>
        </Button>
      </nav>
    </header>

    <div ref="detailBody" class="kx-detail-body">
      <div v-if="tag && !wcFailed" class="kx-wc-wrap">
        <div v-if="wcLoading" class="kx-wc-loading" role="status" data-testid="inbox-wc-loading">
          <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />
          <span>Loading view…</span>
        </div>
        <div ref="host" class="kx-wc-host" />
      </div>
      <div v-else-if="isDecision" class="kx-native-body">
        <wc-render-markdown v-if="decisionPrompt" class="kx-md" :source="decisionPrompt"></wc-render-markdown>
        <wc-render-markdown v-if="decisionContextView.kind === 'text'" class="kx-md" :source="decisionContextView.text"></wc-render-markdown>
        <dl v-else-if="decisionContextView.kind === 'rows'" class="kx-fields">
          <div v-for="row in decisionContextView.rows" :key="row.key" class="kx-field-row">
            <dt>{{ row.label }}</dt>
            <dd :class="{ 'kx-field-long': row.long }">{{ row.value }}</dd>
          </div>
        </dl>
        <wc-render-markdown v-else-if="item.content" class="kx-md" :source="item.content"></wc-render-markdown>

        <div v-if="!pending">
          <p v-if="item.action" data-testid="decision-outcome">Outcome: {{ actionLabel(item.action) }}</p>
          <p v-else-if="closingNote" class="kx-form-hint" data-testid="decision-closing-note">{{ closingNote }}</p>
          <dl v-if="submittedFormRows.length" data-testid="decision-submitted-form" class="kx-fields">
            <div v-for="row in submittedFormRows" :key="row.key" class="kx-field-row">
              <dt>{{ row.label }}</dt>
              <dd :class="{ 'kx-field-long': row.long }">{{ row.value }}</dd>
            </div>
          </dl>
        </div>
        <div v-else-if="decisionFieldsList.length" :key="item.id" class="kx-decision-form">
          <div v-for="f in decisionFieldsList" :key="f.key" class="kx-form-field">
            <div v-if="f.type === 'checkbox'" class="kx-checkbox-row">
              <Checkbox
                v-model="formValues[f.key]"
                binary
                :input-id="`kx-df-${f.key}`"
                :data-testid="`decision-${f.key}`"
              />
              <label :for="`kx-df-${f.key}`">{{ f.label }}<span v-if="f.required" class="kx-required">*</span></label>
            </div>
            <template v-else>
              <label class="kx-form-label" :for="`kx-df-${f.key}`">{{ f.label }}<span v-if="f.required" class="kx-required">*</span></label>
              <InputText
                v-if="f.type === 'text'"
                :id="`kx-df-${f.key}`"
                :model-value="textValue(formValues[f.key])"
                :data-testid="`decision-${f.key}`"
                @update:model-value="value => formValues[f.key] = value"
              />
              <Textarea
                v-else-if="f.type === 'textarea'"
                :id="`kx-df-${f.key}`"
                :model-value="textValue(formValues[f.key])"
                :data-testid="`decision-${f.key}`"
                rows="8"
                auto-resize
                @update:model-value="value => formValues[f.key] = value"
              />
              <InputNumber
                v-else-if="f.type === 'number'"
                :model-value="numberValue(formValues[f.key])"
                :input-id="`kx-df-${f.key}`"
                :data-testid="`decision-${f.key}`"
                @update:model-value="value => formValues[f.key] = value"
              />
              <Select
                v-else
                v-model="formValues[f.key]"
                :options="f.options"
                :input-id="`kx-df-${f.key}`"
                :data-testid="`decision-${f.key}`"
                placeholder="Choose…"
              />
            </template>
          </div>
          <p v-if="!formValid" class="kx-form-hint">Fill in the required fields to approve.</p>
        </div>
      </div>
      <div v-else class="kx-native-body kx-notice-body">
        <wc-render-markdown v-if="item.content" class="kx-md" :source="item.content"></wc-render-markdown>
        <dl v-if="metaFields.length" class="kx-fields">
          <div v-for="(f, i) in metaFields" :key="i" class="kx-field-row">
            <dt>{{ f.label }}</dt>
            <dd :class="{ 'kx-field-long': f.long }">{{ f.value }}</dd>
          </div>
        </dl>
      </div>
      <ItemFiles v-if="item.file_count || item.files?.length" :key="item.id" :item-id="item.id" :files="item.files" :count="item.file_count" :version="item.file_version" />
    </div>

    <footer class="kx-detail-foot">
      <template v-if="pending && actionOwner !== 'component'">
        <Button
          v-for="(a, i) in actions"
          :key="a"
          type="button"
          class="kx-detail-action"
          data-testid="inbox-action"
          :severity="i === 0 ? undefined : 'secondary'"
          :outlined="i !== 0"
          :label="resolving && resolvingAction === a ? 'Resolving…' : actionLabel(a)"
          :loading="resolving && resolvingAction === a"
          :disabled="resolving || stateBusy || !canResolve(a)"
          @click="onAction(a)"
        />
      </template>
      <template v-else-if="!pending">
        <span class="kx-resolved">{{ statusLabel(item) }}<span v-if="item.resolved_at"> · {{ when(item.resolved_at) }}</span></span>
        <Button class="kx-detail-action" type="button" data-testid="inbox-delete" label="Delete" severity="secondary" outlined :disabled="stateBusy" @click="emit('delete', item.id)">
          <template #icon="{ class: iconClass }"><Icon icon="tabler:trash" :class="iconClass" /></template>
        </Button>
      </template>
    </footer>
  </div>
</template>
