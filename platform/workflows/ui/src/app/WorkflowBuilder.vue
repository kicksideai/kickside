<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import WorkflowList from './list/WorkflowList.vue'
import WorkflowCanvas from './canvas/WorkflowCanvas.vue'
import WorkflowPreview from './WorkflowPreview.vue'

// The single mount for kickside/workflows. Route in a prop, navigation out an event:
//   ''  or '/'   → the workflow list
//   '/{id}'      → that workflow's canvas
//   '/{id}/runs/{run_id}' → that workflow's canvas showing the run (Open run in a chat)
// The host owns the URL; we emit `navigate` so the shell round-trips the route back
// as a prop. A local override keeps clicks responsive even before that round-trip.
// Creation is a separate surface (kickside-workflow-setup / WorkflowSetup.vue); this
// mount is the list plus the per-workflow manage view.

interface Props {
  route?: string
  // 'preview' renders the compact glance card the workspace preview panel
  // expects from every renderer; anything else is the full builder.
  mode?: string
}

const props = useProps<Props>()
const emit = useEvents<{
  navigate: { route: string }
}>()

// ─── Builder view ────────────────────────────────────────────────────────
const localRoute = ref<string | null>(null)
const selected = ref({ id: '', title: '' })
watch(
  () => props.value?.route,
  () => {
    localRoute.value = null
  },
)

const route = computed(() => localRoute.value ?? props.value?.route ?? '')
const parts = computed(() => route.value.replace(/^\//, '').split('/'))
const returnRoute = computed(() => parts.value[1] === 'return' ? decodeURIComponent(parts.value[2] || '') : '')

function workflowOf(to: string): string {
  const m = /^\/?([^/]+)(?:\/(?:return|runs)\/[^/]+)?\/?$/.exec(to.trim())
  const id = m ? m[1] : ''
  return id && id !== '/' ? id : ''
}
const workflowId = computed(() => workflowOf(route.value))
const workflowTitle = computed(() => selected.value.id === workflowId.value ? selected.value.title : '')
const runId = computed(() => parts.value[1] === 'runs' ? decodeURIComponent(parts.value[2] || '') : '')

function navigate(to: string, title?: string) {
  if (title !== undefined) selected.value = { id: workflowOf(to), title }
  localRoute.value = to
  emit('navigate', { route: to })
}
function back() {
  if (returnRoute.value) emit('navigate', {route: returnRoute.value})
  else navigate('')
}
function published() {
  if (returnRoute.value) emit('navigate', {route: returnRoute.value})
}

const rootEl = ref<HTMLElement | null>(null)

const isPreview = computed(() => props.value?.mode === 'preview')
</script>

<template>
  <div ref="rootEl" class="wf">
    <WorkflowPreview v-if="isPreview && workflowId" :workflow-id="workflowId" />
    <WorkflowCanvas v-else-if="workflowId" :key="workflowId" :workflow-id="workflowId" :workflow-title="workflowTitle" :run-id="runId" @back="back" @open-workflow="navigate" @published="published" />
    <WorkflowList v-else @open="(id: string, title?: string) => navigate(id, title)" />
  </div>
</template>
