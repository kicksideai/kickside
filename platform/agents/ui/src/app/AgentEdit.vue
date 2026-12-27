<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { api } from '@wippy-fe/proxy'
import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import { useParentId } from '@widgets/app/useParentId'
import { errMsg } from '@kickside/ui-kit/errMsg'
import AgentForm from './AgentForm.vue'
import { loadToolCatalog } from './toolCatalog.ts'

// Host wrapper exposing the shared AgentForm as the <wc-agent-edit> custom element
// for both the Agents page and the workspace agent kind. It reads host attributes,
// loads the editor's option lists, and bridges AgentForm's save/close to DOM events.
// Edit mode when an agent id arrives (component-id / entry-id, or the workspace
// route channel); create mode when only parent-id is given.
// Keys are camelCased: WippyVueElement exposes host attributes camelCased
// (component-id -> componentId, parent-id -> parentId, entry-id -> entryId).
interface EditProps { parentId?: string; componentId?: string; entryId?: string; route?: string; mode?: string }
interface EditEvents { saved: { id: string }; created: { id: string }; close: { id: string } }

const wprops = useProps<EditProps>()
const emit = useEvents<EditEvents>()

const editId = computed(() => {
  const p = wprops.value
  return p.componentId || p.entryId || (!p.parentId ? (p.route || '') : '')
})
const agentId = computed<string | null>(() => editId.value || null)
// useParentId accepts the structural host-props ref and handles camel/kebab keys.
const parentId = useParentId(wprops)

const traits = ref<any[]>([])
const tools = ref<any[]>([])
const models = ref<any[]>([])
const agents = ref<any[]>([])
const optionsError = ref('')

function isOptionalUnavailable(e: unknown): boolean {
  return (e as { response?: { status?: number } } | null)?.response?.status === 404
}

// Option lists for the editor; each endpoint degrades to an empty list when its
// owning module is not installed (404), while 5xx/network failures surface an error.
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
  try {
    const { data } = await api.get('/api/v1/models/list?capability=generate', { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } })
    if (data?.success === false && data?.error) throw new Error(String(data.error))
    models.value = data?.success ? (data.models || []) : []
  } catch (e) {
    models.value = []
    if (!isOptionalUnavailable(e)) failures.push(errMsg(e, 'could not load models'))
  }
  try {
    const { data } = await api.get('/api/v1/user-agents')
    if (data?.success === false && data?.error) throw new Error(String(data.error))
    agents.value = data?.success ? (data.agents || []) : []
  } catch (e) {
    agents.value = []
    if (!isOptionalUnavailable(e)) failures.push(errMsg(e, 'could not load agents'))
  }
  if (failures.length) optionsError.value = failures[0]
}

onMounted(loadOptions)

function onSaved(id: string) {
  if (agentId.value) emit('saved', { id: id || agentId.value })
  else emit('created', { id: id || '' })
}
function onClose() { emit('close', { id: agentId.value || '' }) }
</script>

<template>
  <div v-if="optionsError" class="kx-err" role="alert" data-testid="agent-options-error">{{ optionsError }}</div>
  <AgentForm
    :open="true"
    :embedded="true"
    :agent-id="agentId"
    :parent-id="parentId.value"
    :traits="traits"
    :tools="tools"
    :models="models"
    :agents="agents"
    @saved="onSaved"
    @close="onClose"
  />
</template>
