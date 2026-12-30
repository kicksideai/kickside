<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick, useId } from 'vue'
import { Icon } from '@iconify/vue'
import { api, host } from '@wippy-fe/proxy'
import Dialog from 'primevue/dialog'
import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import { errMsg as baseErrMsg } from '@kickside/ui-kit/errMsg'
import PrincipalPicker from './PrincipalPicker.vue'
import { resolvePrincipals, type Principal } from '../principals'

// kickside-share — reusable share popup over the component access model. Access is
// the real capability bitmask (READ/WRITE/DELETE/ADMIN), sourced from the
// component layer — no invented roles. Principals come from the directory seam.
// The host passes the resource's endpoints via `config`.
interface ShareConfig { resource_id?: string; access_url?: string; share_url?: string; title?: string }
interface ShareProps { config?: ShareConfig | null }
interface ShareEvents {
  changed: { resource_id?: string }
  close: undefined
  load: undefined
  error: { message: string; error: unknown }
}
const props = useProps<ShareProps>()
const emit = useEvents<ShareEvents>()

interface Capability { bit: number; key: string; label: string; description?: string }
interface AccessRow { id: string; type: 'user' | 'group'; label: string; sublabel?: string; access_mask: number; owner: boolean; resolved: boolean }

// A grant whose subject resolvePrincipals() can't match (a revoked account, a
// stale group id) never surfaces its raw principal id as the row's name.
function unknownPrincipalLabel(type: 'user' | 'group'): string {
  return type === 'group' ? 'Unknown group' : 'Unknown user'
}

const cfg = computed<ShareConfig>(() => (props.value.config || {}) as ShareConfig)

// The canonical capability vocabulary, sourced from the component layer.
const caps = ref<Capability[]>([])
const capsError = ref('')
const adminBit = computed(() => caps.value.find(c => c.key === 'admin')?.bit ?? 8)
const capabilityId = useId()

function labelId(capability: Capability): string {
  return `${capabilityId}-label-${capability.bit}`
}

function descriptionId(capability: Capability): string | undefined {
  return capability.description ? `${capabilityId}-permission-${capability.bit}` : undefined
}

function hasBit(mask: number, bit: number): boolean { return (mask & bit) === bit }
function toggleBit(mask: number, bit: number): number { return mask ^ bit }
function isOnlyAdmin(row: AccessRow): boolean {
  if (!hasBit(row.access_mask, adminBit.value)) return false
  return rows.value.filter(r => hasBit(r.access_mask, adminBit.value)).length <= 1
}

const loading = ref(false)
const error = ref('')
const rows = ref<AccessRow[]>([])

function looksLikeGroup(id: string): boolean { return id.includes(':') && !id.includes('@') }

function errMsg(e: unknown, fallback: string): string {
  if (e && typeof e === 'object') {
    const ax = e as { response?: { data?: { error?: unknown }; status?: number }; message?: string }
    if (ax.response?.status === 401) host.handleError?.('auth-expired', ax as Record<string, unknown>)
  }
  return baseErrMsg(e, fallback)
}

async function loadCaps() {
  capsError.value = ''
  try {
    const { data } = await api.get('/api/v1/components/access-model')
    if (data?.success && Array.isArray(data.capabilities) && data.capabilities.length) {
      caps.value = data.capabilities as Capability[]
      return
    }
    caps.value = []
    capsError.value = 'could not load permissions'
  } catch (e) {
    caps.value = []
    capsError.value = errMsg(e, 'could not load permissions')
  }
}

async function loadAccess() {
  const url = cfg.value.access_url
  if (!url) { rows.value = []; return }
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get(url)
    const list = (data?.success ? (data.access || []) : []) as Array<Record<string, any>>
    const owner = data?.owner as string | undefined
    const mapped: AccessRow[] = list.map(r => {
      const id = r.subject_id || r.user_id || r.id
      const type: 'user' | 'group' = r.subject_type || (looksLikeGroup(id) ? 'group' : 'user')
      return { id, type, label: r.full_name || r.email || '', sublabel: r.email || '', access_mask: Number(r.access_mask) || 0, owner: r.owner === true || (!!owner && id === owner), resolved: true }
    })
    // Resolve any missing labels (groups, unenriched rows) through the seam.
    const need = mapped.filter(m => !m.label)
    if (need.length) {
      try {
        const resolved = await resolvePrincipals(need.map(m => ({ type: m.type, id: m.id })))
        const byId = new Map<string, Principal>(resolved.map((p) => [p.id, p]))
        for (const m of mapped) { if (!m.label) { const p = byId.get(m.id); m.label = p?.label || ''; m.sublabel = m.sublabel || p?.sublabel || '' } }
      } catch { /* leave labels empty; the terminal fallback below covers it */ }
    }
    // Whatever resolvePrincipals could not match (or the call failed outright)
    // gets a neutral name, never the bare id.
    for (const m of mapped) { if (!m.label) { m.label = unknownPrincipalLabel(m.type); m.resolved = false } }
    // Owner first, then admins, then by label.
    mapped.sort((a, b) => Number(b.owner) - Number(a.owner) || b.access_mask - a.access_mask || a.label.localeCompare(b.label))
    rows.value = mapped
  } catch (e) {
    rows.value = []
    error.value = errMsg(e, 'could not load access')
  } finally {
    loading.value = false
  }
}

const dialogOpen = ref(true)
const confirmingRevoke = ref(false)
// Let the host unmount Share after any dismissal, including a local Escape.
watch(dialogOpen, (visible) => { if (!visible) emit('close', undefined) })
function onEscape() { dialogOpen.value = false }

onMounted(loadCaps)
watch(() => cfg.value.access_url, () => loadAccess(), { immediate: true })

const selected = ref<Principal | null>(null)
const newMask = ref<number>(1)
const granting = ref(false)
const principalPickerKey = ref(0)
function pick(value: { id: string; type: 'user' | 'group'; label: string }) { selected.value = { ...value } }
function toggleNew(bit: number) { newMask.value = toggleBit(newMask.value, bit) }

async function apply(subjectId: string, subjectType: 'user' | 'group', mask: number, revoke?: boolean) {
  const url = cfg.value.share_url
  if (!url) return false
  error.value = ''
  try {
    const body = revoke
      ? { subject_id: subjectId, subject_type: subjectType, action: 'revoke' }
      : { subject_id: subjectId, subject_type: subjectType, access_mask: mask }
    const { data } = await api.post(url, body)
    if (!data?.success) throw new Error(data?.error || 'failed')
    await loadAccess()
    emit('changed', { resource_id: cfg.value.resource_id })
    return true
  } catch (e) {
    error.value = errMsg(e, 'change failed')
    return false
  }
}

async function grant() {
  if (!selected.value || newMask.value === 0) return
  granting.value = true
  const label = selected.value.label
  const ok = await apply(selected.value.id, selected.value.type, newMask.value)
  if (ok) { host.toast?.({ severity: 'success', summary: 'Shared', detail: label }); selected.value = null; principalPickerKey.value += 1; newMask.value = 1 }
  granting.value = false
}

// Toggle a capability on an existing grant. Removing the last admin bit, or
// touching the owner, is blocked (the server enforces it too).
async function toggleRow(row: AccessRow, bit: number) {
  if (row.owner) return
  const removing = hasBit(row.access_mask, bit)
  if (removing && bit === adminBit.value && isOnlyAdmin(row)) {
    error.value = 'At least one admin is required.'
    return
  }
  const next = toggleBit(row.access_mask, bit)
  if (next === 0) { await revoke(row); return }
  await apply(row.id, row.type, next)
}

async function revoke(row: AccessRow) {
  const { share_url: shareUrl, resource_id: resourceId, title } = cfg.value
  if (row.owner || !shareUrl) return
  const name = title?.trim() || resourceId
  const resource = name ? `“${name}”` : 'this resource'

  confirmingRevoke.value = true
  try {
    await nextTick()
    const accepted = await host.confirm({
      header: 'Remove access',
      message: `Remove ${row.label}’s access to ${resource}?`,
      acceptLabel: 'Remove access',
      rejectLabel: 'Cancel',
      acceptProps: { severity: 'danger' },
      rejectProps: { severity: 'secondary', outlined: true },
      defaultFocus: 'reject',
    })
    if (accepted && dialogOpen.value && cfg.value.share_url === shareUrl) {
      await apply(row.id, row.type, 0, true)
    }
  } finally {
    confirmingRevoke.value = false
  }
}
</script>

<template>
  <!-- The shadow portal uses the browser's top layer. Yield it to host confirmation. -->
  <Dialog
    v-model:visible="dialogOpen"
    modal
    :dismissable-mask="true"
    :close-on-escape="false"
    :append-to="confirmingRevoke ? 'self' : 'body'"
    :auto-z-index="!confirmingRevoke"
    :style="{ width: '560px', maxWidth: 'calc(100vw - 32px)' }"
    :pt="{ header: { class: 'kxs-dialog-head' }, content: { class: 'kxs-dialog-content' } }"
    aria-label="Share"
    class="kxs-dialog"
    @keydown.esc.stop="onEscape"
  >
    <template #header>
      <span class="kxs-head-ico" aria-hidden="true">
        <Icon icon="tabler:user-share" aria-hidden="true" />
      </span>
      <div class="kxs-head-text">
        <div class="kxs-title">Share<template v-if="cfg.title"><span class="kxs-title-sep" aria-hidden="true"> · </span><span class="kxs-title-target" :title="cfg.title">{{ cfg.title }}</span></template></div>
        <div class="kxs-sub">Choose people or groups and exactly what they can do.</div>
      </div>
    </template>

    <div class="kxs">
    <!-- Add people/groups -->
    <div class="kxs-invite" @click.stop>
      <div class="kxs-add">
        <div class="kxs-pick">
          <PrincipalPicker :key="principalPickerKey" kinds="user,group" @change="pick" />
        </div>
        <button type="button" class="kxs-btn kxs-btn-primary" :disabled="!selected || newMask === 0 || granting" @click="grant">
          <Icon :icon="granting ? 'tabler:loader-2' : 'tabler:plus'" :class="granting && 'spin'" aria-hidden="true" /> Share
        </button>
      </div>
      <div v-if="caps.length" class="kxs-caps-new" role="group" aria-label="Permissions">
        <button
          v-for="c in caps"
          :key="c.key"
          type="button"
          class="kxs-cap kxs-cap-card"
          :class="hasBit(newMask, c.bit) && 'kxs-cap-on'"
          :aria-pressed="hasBit(newMask, c.bit)"
          :aria-labelledby="labelId(c)"
          :aria-describedby="descriptionId(c)"
          @click="toggleNew(c.bit)"
        >
          <span class="kxs-cap-check" aria-hidden="true">
            <Icon v-if="hasBit(newMask, c.bit)" icon="tabler:check" aria-hidden="true" />
          </span>
          <span class="kxs-cap-copy">
            <span :id="labelId(c)" class="kxs-cap-label">{{ c.label }}</span>
            <span v-if="c.description" :id="descriptionId(c)" class="kxs-cap-description">{{ c.description }}</span>
          </span>
        </button>
      </div>
    </div>

    <div v-if="capsError" class="kxs-err" role="alert">{{ capsError }}</div>
    <div v-if="error" class="kxs-err" role="alert">{{ error }}</div>

    <!-- Current access -->
    <div class="kxs-section">
      <div class="kxs-section-head">
        <div class="kxs-list-head">People with access</div>
        <span v-if="!loading && rows.length" class="kxs-list-count">{{ rows.length }}</span>
      </div>
      <div v-if="loading" class="kxs-loading"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…</div>
      <div v-else-if="!rows.length" class="kxs-empty"><Icon icon="tabler:lock" aria-hidden="true" /> Not shared with anyone yet.</div>
      <div v-else class="kxs-list">
        <div v-for="row in rows" :key="row.type + ':' + row.id" class="kxs-row" :class="row.owner && 'kxs-row-owner'">
          <span class="kxs-ava" :class="row.type === 'group' && 'kxs-ava-group'">
            <Icon :icon="row.type === 'group' ? 'tabler:users-group' : 'tabler:user'" aria-hidden="true" />
          </span>
          <div class="kxs-row-text">
            <div class="kxs-row-name">
              <span class="kxs-row-label" :title="row.label">{{ row.label }}<span v-if="!row.resolved" class="kxs-id"> {{ row.id }}</span></span>
              <span v-if="row.owner" class="kxs-owner">Owner</span>
            </div>
            <span v-if="row.sublabel" class="kxs-row-sub" :title="row.sublabel">{{ row.sublabel }}</span>
          </div>
          <div class="kxs-caps">
            <button v-for="c in caps" :key="c.key" type="button" class="kxs-cap kxs-cap-sm"
              :class="[hasBit(row.access_mask, c.bit) && 'kxs-cap-on', row.owner && 'kxs-cap-locked']"
              :disabled="row.owner" :title="row.owner ? 'The owner has full access' : c.description"
              :aria-pressed="hasBit(row.access_mask, c.bit)" :aria-describedby="descriptionId(c)"
              @click="toggleRow(row, c.bit)">
              {{ c.label }}
            </button>
          </div>
          <button v-if="!row.owner" type="button" class="kxs-icon-btn" title="Remove access" :aria-label="`Remove ${row.label}`" @click="revoke(row)">
            <Icon icon="tabler:x" aria-hidden="true" />
          </button>
          <span v-else class="kxs-icon-btn kxs-icon-locked" title="The owner can't be removed"><Icon icon="tabler:lock" aria-hidden="true" /></span>
        </div>
      </div>
    </div>
    </div>
  </Dialog>
</template>
