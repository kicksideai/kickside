<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import ComponentDeletion from '@kickside/ui-kit/ComponentDeletion.vue'
import { useComponentDeletion } from '@kickside/ui-kit/useComponentDeletion'
import type { ComponentDeletionState } from '@kickside/ui-kit/useComponentDeletion'
import { ref, computed, watch } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import { api, host, loadByTagName } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { useComponentEvents, useComponentProps } from '../constants.ts'
import AgentForm from './AgentForm.vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { loadToolCatalog } from './toolCatalog.ts'

// Canonical WC: the authenticated client comes from @wippy-fe/proxy; in-component
// modals replace window.confirm; the universal --p-* theme vocabulary renders it
// in any host's shadow DOM.
interface Agent extends ComponentDeletionState {
  id: string
  title?: string
  description?: string
  icon?: string
  model?: string
  // Session start-token packed by the API per agent (wippy.session); opening a
  // chat with it starts a chat with this specific agent.
  start_token?: string
  access_level?: number
}
interface TraitAffects { tools?: boolean; behavior?: boolean; memory?: boolean }
interface Trait { id: string; title?: string; description?: string; icon?: string; tags?: string[]; prompt?: string; tools?: string[]; web_component?: string; provider?: string; affects?: TraitAffects }
interface Tool { id: string; title?: string; icon?: string; llm_alias?: string; llm_description?: string }
interface Model { name: string; title?: string; provider?: string }


const loading = ref(false)
const error = ref('')
const optionsError = ref('')
const agents = ref<Agent[]>([])
const query = ref('')

const traits = ref<Trait[]>([])
const tools = ref<Tool[]>([])
const models = ref<Model[]>([])
const emit = useComponentEvents()
const hostProps = useComponentProps()

function cap(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s }

// A card's model is stored as a model name or a "class:<name>" reference. Resolve
// it to a human label: the class name (e.g. "Fast") or the model's title.
function modelLabel(m?: string): string {
  if (!m) return ''
  if (m.startsWith('class:')) return cap(m.slice(6))
  return models.value.find(x => x.name === m)?.title || m
}
function isClass(m?: string): boolean { return !!m && m.startsWith('class:') }

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return agents.value
  return agents.value.filter(a =>
    (a.title || '').toLowerCase().includes(q) ||
    (a.description || '').toLowerCase().includes(q),
  )
})

const loaded = ref(false)
const beginLoad = latestRequest()
async function load() {
  const current = beginLoad()
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/api/v1/user-agents')
    if (!data?.success) throw new Error(data?.error || 'failed to load agents')
    if (current()) { agents.value = (data.agents || []) as Agent[]; loaded.value = true }
  } catch (e) {
    if (current()) error.value = errMsg(e, 'could not load agents')
  } finally {
    if (current()) loading.value = false
  }
}

function isOptionalUnavailable(e: unknown): boolean {
  return (e as { response?: { status?: number } } | null)?.response?.status === 404
}

// Option lists for the editor. Each endpoint degrades to an empty list when the
// owning module is not installed in this host (404), while 5xx/network failures
// surface an error instead of silently collapsing to empty.
async function loadOptions() {
  optionsError.value = ''
  const failures: string[] = []
  try {
    const { data } = await api.get('/api/v1/agents/traits')
    if (data?.success === false && data?.error) throw new Error(String(data.error))
    traits.value = data?.success ? (data.traits || []) : []
  } catch (e) {
    traits.value = []
    if (!isOptionalUnavailable(e)) failures.push(errMsg(e, 'could not load capabilities'))
  }
  try {
    tools.value = await loadToolCatalog()
  } catch (e) {
    tools.value = []
    if (!isOptionalUnavailable(e)) failures.push(errMsg(e, 'could not load tools'))
  }
  // no-cache: model discovery reflects the live registry, and a stale cached
  // response (or an SPA-fallback HTML body cached while the route was warming)
  // would leave the picker empty.
  // capability=generate: chat/tool-use models only — embedding models are not selectable for an agent.
  try {
    const { data } = await api.get('/api/v1/models/list?capability=generate', { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } })
    if (data?.success === false && data?.error) throw new Error(String(data.error))
    models.value = data?.success ? (data.models || []) : []
  } catch (e) {
    models.value = []
    if (!isOptionalUnavailable(e)) failures.push(errMsg(e, 'could not load models'))
  }
  if (failures.length) optionsError.value = failures[0]
}

// ── chat ──
// Open a chat with this specific agent: the host starts a chat from the
// agent's session start-token (packed per agent by the API).
function startChat(a: Agent) {
  if (a.start_token) emit('kickside-chat-open', { kind: 'start', startToken: a.start_token })
}

// ── editor ──
const formOpen = ref(false)
const formAgentId = ref<string | null>(null)
function openCreate() { formAgentId.value = null; formOpen.value = true }
function openEdit(a: Agent) {
  formAgentId.value = a.id
  formOpen.value = true
  emit('navigate', { path: a.id })
}
function closeForm() {
  formOpen.value = false
  if (routedId.value) emit('navigate', { path: '' })
}
function onSaved() { closeForm(); load() }

// A link to an agent opens it in the editor once the list is read; an id that
// is not listed is reported and opens nothing.
const routedId = computed(() => {
  const id = (hostProps.value.route ?? '').replace(/^\/+|\/+$/g, '')
  try { return decodeURIComponent(id) } catch { return id }
})
const linkError = ref('')
watch([routedId, loaded], ([id, ready]) => {
  linkError.value = ''
  if (!ready) return
  if (!id) { if (formAgentId.value) formOpen.value = false; return }
  if (formOpen.value && formAgentId.value === id) return
  const agent = agents.value.find(a => a.id === id && !a.deleting_at)
  if (!agent) { formOpen.value = false; linkError.value = 'This agent does not exist, or you cannot open it.'; return }
  formAgentId.value = id
  formOpen.value = true
}, { immediate: true })

// ── delete ──
// The destructive confirm runs in the host layer via host.confirm (rendered
// outside this web component), so no in-component modal is needed.
async function askRemove(a: Agent) {
  const ok = await host.confirm({
    header: 'Delete agent',
    message: `Delete “${a.title || '(untitled)'}”? This can't be undone.`,
    icon: 'tabler:trash',
    acceptLabel: 'Delete',
    rejectLabel: 'Cancel',
    acceptProps: { severity: 'danger' },
    rejectProps: { severity: 'secondary', outlined: true },
  })
  if (!ok) return
  error.value = ''
  try {
    const { data } = await api.delete(`/api/v1/user-agents/${encodeURIComponent(a.id)}`)
    if (!data?.success) throw new Error(data?.error || 'delete failed')
    acceptDeletion(a.id, data)
    await load()
  } catch (e) {
    error.value = errMsg(e, 'delete failed')
  }
}

// ── share ──
// An agent is a component, so it shares through the generic component access
// endpoints + the reusable kickside-share popup, mounted by tag.
const shareOpen = ref(false)
const shareTarget = ref<Agent | null>(null)
const shareHost = ref<HTMLElement | null>(null)

function openShare(a: Agent) { shareTarget.value = a; shareOpen.value = true }
function closeShare() { shareOpen.value = false; shareTarget.value = null }

async function mountShare() {
  const a = shareTarget.value
  if (!shareHost.value || !a) return
  shareHost.value.innerHTML = ''
  if (!customElements.get('kickside-share')) {
    try { await loadByTagName('kickside-share', { timeoutMs: 8000 }) } catch { /* inert if undefined */ }
  }
  const el = document.createElement('kickside-share')
  el.setAttribute('config', JSON.stringify({
    resource_id: a.id,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(a.id)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(a.id)}`,
    title: a.title || '',
  }))
  el.style.display = 'block'
  el.addEventListener('close', closeShare)
  shareHost.value.appendChild(el)
}

watch([shareOpen, shareHost], async () => {
  if (shareOpen.value && shareHost.value) await mountShare()
})

useHostVisibilityRefresh(async () => {
  await Promise.all([load(), loadOptions()])
})
const {acceptDeletion} = useComponentDeletion(agents, row => row.id, undefined, load)
</script>

<template>
  <div class="kx">
    <header class="kx-head">
      <div class="kx-head-icon"><Icon icon="tabler:robot" aria-hidden="true" /></div>
      <div class="kx-head-text">
        <h1 class="kx-title">Agents</h1>
        <p class="kx-head-sub">Configured assistants — a model, a prompt, and the capabilities and tools they use.</p>
      </div>
      <div class="kx-head-actions">
        <span class="kx-count-muted"><Icon icon="tabler:robot" aria-hidden="true" /> {{ agents.length }} agent{{ agents.length !== 1 ? 's' : '' }}</span>
        <div class="kx-search kx-search-bar">
          <Icon icon="tabler:search" class="kx-search-ico" aria-hidden="true" />
          <input v-model="query" class="kx-search-input" type="text" placeholder="Search agents…" />
        </div>
        <Button type="button" data-testid="agents-create" label="New agent" @click="openCreate">
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:plus" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </div>
    </header>

    <div v-if="error" class="kx-err">{{ error }}</div>
    <div v-if="optionsError && !error" class="kx-err" role="alert" data-testid="agent-options-error">{{ optionsError }}</div>
    <div v-if="linkError" class="kx-err" role="alert" data-testid="agent-link-error">{{ linkError }}</div>


    <div class="kx-body">
      <div v-if="loading && !agents.length" class="kx-loading">
        <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…
      </div>

      <div v-else-if="!agents.length" class="kx-empty">
        <div class="kx-empty-ico"><Icon icon="tabler:robot" aria-hidden="true" /></div>
        <div class="kx-empty-title">No agents yet</div>
        <div class="kx-empty-sub">Agents are configured assistants — a model, a prompt, and the capabilities and tools they can use. Create one to get started.</div>
      </div>

      <div v-else-if="!filtered.length" class="kx-empty">
        <div class="kx-empty-title">No matches</div>
        <div class="kx-empty-sub">No agents match the current search.</div>
      </div>

      <div v-else class="kx-grid">
        <div
          v-for="a in filtered"
          :key="a.id"
          class="kx-card kx-focus-halo"
          tabindex="0"
          @click="!a.deleting_at && openEdit(a)"
          @keydown.enter="!a.deleting_at && openEdit(a)"
          @keydown.space.prevent="!a.deleting_at && openEdit(a)"
        >
          <ComponentDeletion :state="a" @retry="askRemove(a)" />
          <div class="kx-card-head">
            <span class="kx-ficon"><Icon :icon="a.icon || 'tabler:robot'" aria-hidden="true" /></span>
            <div class="kx-card-id">
              <div v-cut-title class="kx-card-name">{{ a.title || '(untitled)' }}</div>
              <div v-if="a.model" class="kx-card-meta">
                <span class="kx-model">
                  <Icon :icon="isClass(a.model) ? 'tabler:category' : 'tabler:cpu'" aria-hidden="true" />
                  <span v-cut-title class="kx-cut">{{ modelLabel(a.model) }}</span>
                </span>
              </div>
              <div v-else-if="!a.deleting_at" class="kx-card-meta">
                <span class="kx-model kx-model-missing" data-testid="agent-model-missing">
                  <Icon icon="tabler:alert-triangle" aria-hidden="true" />
                  Model required
                </span>
              </div>
            </div>
            <div class="kx-card-actions" @click.stop>
              <Button type="button" severity="secondary" outlined size="small" title="Edit" :aria-label="`Edit ${a.title}`" @click="!a.deleting_at && openEdit(a)" :disabled="!!a.deleting_at">
                <template #icon="{ class: iconClass }"><Icon icon="tabler:pencil" :class="iconClass" aria-hidden="true" /></template>
              </Button>
              <Button type="button" severity="secondary" outlined size="small" title="Share" :aria-label="`Share ${a.title}`" @click="openShare(a)" :disabled="!!a.deleting_at">
                <template #icon="{ class: iconClass }"><Icon icon="tabler:share" :class="iconClass" aria-hidden="true" /></template>
              </Button>
              <Button type="button" severity="danger" outlined size="small" title="Delete" :aria-label="`Delete ${a.title}`" @click="askRemove(a)" :disabled="!!a.deleting_at">
                <template #icon="{ class: iconClass }"><Icon icon="tabler:trash" :class="iconClass" aria-hidden="true" /></template>
              </Button>
            </div>
          </div>
          <div v-cut-title class="kx-card-desc">{{ a.description || 'No description' }}</div>
          <button class="kx-card-chat" :disabled="!!a.deleting_at || (!a.start_token)" @click.stop="startChat(a)" :title="a.start_token ? 'Chat with this agent' : (a.model ? 'Chat unavailable' : 'Choose a model to chat with this agent')">
            <Icon icon="tabler:message" aria-hidden="true" /> Chat
          </button>
        </div>
      </div>
    </div>

    <AgentForm
      :open="formOpen"
      :agent-id="formAgentId"
      :traits="traits"
      :tools="tools"
      :models="models"
      :agents="agents"
      @close="closeForm"
      @saved="onSaved"
    />

    <!-- Share: the reusable kickside-share popup owns its own modal chrome
         (backdrop + panel); we just mount the tag and close on its `close`. -->
    <div v-if="shareOpen" ref="shareHost"></div>
  </div>
</template>
