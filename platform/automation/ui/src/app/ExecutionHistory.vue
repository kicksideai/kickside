<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { api } from '@wippy-fe/proxy'
import Button from 'primevue/button'
import { relativeTime } from '@widgets/app/datetime'
import { errMsg } from '@kickside/ui-kit/errMsg'
import type { ActivitySummary } from './automation-types'
import { resolvePrincipals, type Principal, type PrincipalRef } from '../../../../users/ui/src/principals'

interface Subject { kind: string; id: string }
interface WorkflowRun {
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled' | 'terminated'
  error?: string
}
interface Delivery {
  drive_key: string; round_token: string; source_port: string; item_key: string; identity_key: string
  state: string; awaiting_action?: boolean; in_flight?: boolean; round_at: string; evidence_status: 'recorded' | 'absent' | 'inferred' | 'unresolved'
  evidence?: { identity?: { principal: Subject; authorized_by?: Subject } }
  error?: unknown
  workflow_run?: WorkflowRun
  source_url?: string
}
interface Control {
  generation: number; request_id: string; state: string; created_at: string; completed_at?: string
  initiation?: { actor_id: string }
}
interface Page<T> { success: boolean; kind: string; entries: T[]; next_page_token?: string; error?: { message?: string } }
const props = defineProps<{ root: string }>()
const emit = defineEmits<{
  (e: 'error', cause: { message: string; error: unknown }): void
  (e: 'summary', summary: ActivitySummary | null): void
}>()
const deliveries = ref<Delivery[]>([]), controls = ref<Control[]>([]), principals = ref<Principal[]>([])
const deliveryCursor = ref(''), controlCursor = ref(''), busy = ref(false), error = ref('')
let sequence = 0

function clear() {
  deliveries.value = []; controls.value = []; principals.value = []
  deliveryCursor.value = ''; controlCursor.value = ''
}
function subject(ref?: Subject) {
  return principals.value.find(row => row.type === ref?.kind && row.id === ref?.id)?.label || 'Account unavailable'
}
function historicalAccount(row: Delivery, account?: Subject) {
  const label = subject(account)
  return row.evidence_status === 'inferred' ? `${label} (unverified)` : label
}
function runAccount(row: Delivery) {
  if (row.evidence_status === 'absent') return 'Account not recorded'
  if (row.evidence_status === 'unresolved') return 'Account unavailable'
  return historicalAccount(row, row.evidence?.identity?.principal)
}
// The delivery ledger's states and the command op's states, each in the reader's words.
const deliveryOutcomes: Record<string, string> = {
  resolved: 'Delivered', waiting: 'Waiting to retry', retrying: 'Retrying',
  uncertain: 'Needs attention', parked: 'Access needed', dead: 'Failed',
}
const controlOutcomes: Record<string, string> = {
  pending: 'Updating…', succeeded: 'Accepted', failed: 'Failed', superseded: 'Replaced',
}
function outcome(labels: Record<string, string>, state: string) {
  return labels[state] || 'Outcome unavailable'
}
const workflowOutcomes: Record<WorkflowRun['status'], string> = {
  pending: 'Pending', running: 'Running', completed: 'Completed',
  failed: 'Failed', cancelled: 'Cancelled', terminated: 'Terminated',
}
function deliveryResult(row: Delivery) {
  if (row.in_flight) return 'Running'
  return row.workflow_run ? workflowOutcomes[row.workflow_run.status] : outcome(deliveryOutcomes, row.state)
}
function deliveryFailed(row: Delivery) {
  return row.state === 'dead' || row.workflow_run?.status === 'failed'
}
function sourceLink(value?: string) {
  if (typeof value !== 'string') return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }
}
const history = computed(() => [
  ...deliveries.value.map(row => ({ key: deliveryKey(row), at: row.round_at, outcome: row.in_flight ? 'Running' : outcome(deliveryOutcomes, row.state),
    account: runAccount(row), role: 'Run by', authorizer: row.evidence?.identity?.authorized_by
      ? historicalAccount(row, row.evidence.identity.authorized_by) : undefined,
    error: row.in_flight ? '' : errorMessage(row.error), recover: row.awaiting_action ? { drive: row.drive_key, item: row.item_key } : undefined, workflowRun: row.workflow_run, sourceLink: sourceLink(row.source_url) })),
  ...controls.value.map(row => ({ key: `${row.generation}:${row.request_id}`, at: row.created_at, outcome: outcome(controlOutcomes, row.state),
    account: row.initiation ? subject({ kind: 'user', id: row.initiation.actor_id }) : 'Account not recorded',
    role: 'Requested by', authorizer: undefined, error: '', recover: undefined, workflowRun: undefined, sourceLink: undefined })),
].sort((a, b) => b.at.localeCompare(a.at) || a.key.localeCompare(b.key)))
const summary = computed<ActivitySummary | null>(() => {
  if (error.value || (busy.value && !deliveries.value.length)) return null
  const newest = [...deliveries.value].sort((a, b) => b.round_at.localeCompare(a.round_at))[0]
  return {
    latest: newest ? deliveryResult(newest) : null,
    failed: deliveries.value.filter(deliveryFailed).length,
    more: Boolean(deliveryCursor.value),
  }
})
watch(summary, value => emit('summary', value), { immediate: true })
function deliveryKey(row: Delivery) {
  return JSON.stringify([row.drive_key, row.round_token, row.source_port, row.item_key, row.identity_key])
}
function errorMessage(value: unknown) {
  return errMsg(value, typeof value === 'string' ? value : '')
}
async function page<T>(root: string, kind: string, cursor = '') {
  const { data } = await api.get<Page<T>>('/api/v1/automations/' + encodeURIComponent(root) + '/history',
    { params: { kind, page_size: 25, ...(cursor ? { page_token: cursor } : {}) } })
  if (!data.success || data.kind !== kind || !Array.isArray(data.entries)) throw new Error(data.error?.message || 'Could not read execution history')
  if (data.next_page_token && data.next_page_token === cursor) throw new Error('History page repeats its cursor')
  return data
}
async function labels(deliveryRows: Delivery[], controlRows: Control[]) {
  const refs = new Map<string, PrincipalRef>()
  function add(value?: Subject) {
    if (value && (value.kind === 'user' || value.kind === 'group')) {
      refs.set(value.kind + ':' + value.id, { type: value.kind, id: value.id })
    }
  }
  for (const row of deliveryRows) { add(row.evidence?.identity?.principal); add(row.evidence?.identity?.authorized_by) }
  for (const row of controlRows) { if (row.initiation) add({ kind: 'user', id: row.initiation.actor_id }) }
  return resolvePrincipals([...refs.values()])
}
function report(cause: unknown) {
  clear()
  error.value = errMsg(cause, 'Could not read execution history')
  emit('error', { message: error.value, error: cause })
}
async function read() {
  const version = ++sequence, root = props.root
  clear(); error.value = ''; busy.value = false
  if (!root) return
  busy.value = true
  try {
    const [deliveryPage, controlPage] = await Promise.all([page<Delivery>(root, 'deliveries'), page<Control>(root, 'controls')])
    const accounts = await labels(deliveryPage.entries, controlPage.entries)
    if (version !== sequence) return
    deliveries.value = deliveryPage.entries; controls.value = controlPage.entries; principals.value = accounts
    deliveryCursor.value = deliveryPage.next_page_token || ''; controlCursor.value = controlPage.next_page_token || ''
  } catch (cause) { if (version === sequence) report(cause) }
  finally { if (version === sequence) busy.value = false }
}
async function recover(control: 'replay' | 'discard', target: { drive: string; item: string }) {
  if (busy.value) return
  busy.value = true; error.value = ''
  try {
    await api.post('/api/v1/automations/' + encodeURIComponent(props.root) + '/control',
      { control, drive_key: target.drive, keys: [target.item], request_id: crypto.randomUUID() })
  } catch (cause) { report(cause); return }
  finally { busy.value = false }
  await read()
}
async function more() {
  if (busy.value || (!deliveryCursor.value && !controlCursor.value)) return
  const version = sequence, root = props.root
  busy.value = true; error.value = ''
  try {
    const [deliveryPage, controlPage] = await Promise.all([
      deliveryCursor.value ? page<Delivery>(root, 'deliveries', deliveryCursor.value) : null,
      controlCursor.value ? page<Control>(root, 'controls', controlCursor.value) : null,
    ])
    const deliveryRows = [...deliveries.value, ...(deliveryPage?.entries || [])]
    const controlRows = [...controls.value, ...(controlPage?.entries || [])]
    const accounts = await labels(deliveryRows, controlRows)
    if (version !== sequence) return
    deliveries.value = deliveryRows; controls.value = controlRows; principals.value = accounts
    deliveryCursor.value = deliveryPage?.next_page_token || ''; controlCursor.value = controlPage?.next_page_token || ''
  } catch (cause) { if (version === sequence) report(cause) }
  finally { if (version === sequence) busy.value = false }
}
watch(() => props.root, () => { void read() }, { immediate: true })
onBeforeUnmount(() => { sequence += 1 })
</script>

<template>
  <section aria-label="History" class="kx-history">
    <h3 class="kx-dsub-lbl">History</h3>
    <p v-if="busy" role="status" class="kx-dnote">Loading history…</p>
    <p v-if="error" role="alert" class="kx-dnote kx-dnote-err">{{ error }}</p>
    <template v-else>
      <p v-if="!busy && !history.length" class="kx-dnote">No history yet.</p>
      <article v-for="row in history" :key="row.key" class="kx-history-entry">
        <div class="kx-history-head">
          <time class="kx-history-meta" :datetime="row.at">{{ relativeTime(row.at, { future: true }) }}</time>
          <span v-if="row.recover" class="kx-history-actions">
            <Button type="button" label="Replay" size="small" text :disabled="busy" aria-label="Replay this run" @click="recover('replay', row.recover)" />
            <Button type="button" label="Discard" size="small" text severity="secondary" :disabled="busy" aria-label="Discard this run" @click="recover('discard', row.recover)" />
          </span>
          <span class="kx-history-state">{{ row.outcome }}</span>
        </div>
        <dl class="kx-history-kv">
          <dt class="kx-dfact-k">{{ row.role }}</dt><dd class="kx-history-v" :aria-label="row.role">{{ row.account }}</dd>
          <template v-if="row.authorizer">
            <dt class="kx-dfact-k">Authorized by</dt><dd class="kx-history-v" aria-label="Authorized by">{{ row.authorizer }}</dd>
          </template>
          <template v-if="row.workflowRun">
            <dt class="kx-dfact-k">Workflow run</dt><dd class="kx-history-v">{{ workflowOutcomes[row.workflowRun.status] }}</dd>
          </template>
          <template v-if="row.sourceLink">
            <dt class="kx-dfact-k">Source</dt>
            <dd class="kx-history-v"><a :href="row.sourceLink" target="_blank" rel="noopener noreferrer">Open item</a></dd>
          </template>
        </dl>
        <p v-if="row.error" class="kx-dmsg is-err">{{ row.error }}</p>
        <p v-if="row.workflowRun?.error" class="kx-dmsg is-err">{{ row.workflowRun.error }}</p>
      </article>
      <Button v-if="deliveryCursor || controlCursor" label="More history" severity="secondary" :disabled="busy" @click="more" />
    </template>
  </section>
</template>
