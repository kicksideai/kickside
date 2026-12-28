<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { CatalogItem } from '../catalog/catalog'
import type { PortTone } from '../nodes/node-summary'

export interface PortConnectionTarget {
  edgeId: string
  targetId: string
  targetTitle: string
  mappingSummary: string
}

export interface PortRouteOption {
  nodeId: string
  title: string
  kind: string
  icon: string
}

const props = defineProps<{
  nodeId: string
  portId: string
  portLabel: string
  tone: PortTone
  connections: PortConnectionTarget[]
  routeTargets: PortRouteOption[]
  quickSteps: CatalogItem[]
  left: number
  top: number
  caretSide: 'left' | 'right'
  readOnly?: boolean
}>()

const emit = defineEmits<{
  close: []
  'jump-node': [nodeId: string]
  'edit-edge': [edgeId: string]
  'disconnect-edge': [edgeId: string]
  'connect-existing': [targetId: string]
  'insert-step': [item: CatalogItem, edgeId?: string]
}>()

const pickerOpen = ref(false)
const activeEdgeId = ref<string | undefined>(undefined)
const query = ref('')

const primaryConnection = computed(() => props.connections[0] || null)
const hasMultipleConnections = computed(() => props.connections.length > 1)
const isErrorPort = computed(() => props.tone === 'err')

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const filteredRouteTargets = computed(() => {
  const q = normalizedQuery.value
  if (!q) return props.routeTargets
  return props.routeTargets.filter((target) => `${target.title} ${target.kind}`.toLowerCase().includes(q))
})

const filteredSteps = computed(() => {
  const q = normalizedQuery.value
  if (!q) return props.quickSteps
  return props.quickSteps.filter((item) => `${item.title} ${item.subtitle || ''} ${item.category || ''}`.toLowerCase().includes(q))
})

function openInsert(edgeId?: string) {
  activeEdgeId.value = edgeId
  query.value = ''
  pickerOpen.value = true
}

function closePicker() {
  pickerOpen.value = false
  query.value = ''
}

function chooseStep(item: CatalogItem) {
  pickerOpen.value = false
  query.value = ''
  emit('insert-step', item, activeEdgeId.value)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    if (pickerOpen.value) closePicker()
    else emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="wf-port-pop-backdrop" @click="emit('close')" />
  <div
    class="wf-port-pop"
    :class="[`wf-port-pop--${tone}`, `wf-port-pop--caret-${caretSide}`]"
    role="dialog"
    :aria-label="`${portLabel} port connection`"
    :style="{ left: `${left}px`, top: `${top}px` }"
    @click.stop
  >
    <div class="wf-pp-head">
      <div class="wf-pp-title">
        <span class="wf-pp-badge" :class="`wf-pp-badge--${tone}`">{{ portLabel }}</span>
        <span>{{ primaryConnection ? (hasMultipleConnections ? `Port Connections (${connections.length})` : 'Port Connection') : 'Connect / Add Step' }}</span>
      </div>
      <button type="button" class="wf-pp-close" title="Close" aria-label="Close port popover" @click="emit('close')">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>

    <template v-if="pickerOpen">
      <div class="wf-pp-sec-label">
        <button type="button" class="wf-pp-back" @click="closePicker">
          <Icon icon="tabler:arrow-left" aria-hidden="true" />
          <span>{{ activeEdgeId ? 'Choose step to insert' : `Add step on ${portLabel}` }}</span>
        </button>
      </div>
      <div class="wf-pp-search">
        <Icon icon="tabler:search" aria-hidden="true" />
        <input v-model="query" type="search" placeholder="Search steps…" aria-label="Search steps" />
      </div>
      <div class="wf-pp-step-list">
        <button
          v-for="item in filteredSteps"
          :key="item.paletteId"
          type="button"
          class="wf-pp-action"
          @click="chooseStep(item)"
        >
          <Icon :icon="item.icon" aria-hidden="true" />
          <span class="wf-pp-action-label">{{ item.title }}</span>
        </button>
        <p v-if="!filteredSteps.length" class="wf-pp-empty">No steps match “{{ query }}”.</p>
      </div>
    </template>

    <template v-else-if="hasMultipleConnections">
      <div class="wf-pp-conn-list">
        <div v-for="conn in connections" :key="conn.edgeId" class="wf-pp-conn wf-pp-conn--multi" :data-edge-id="conn.edgeId">
          <div class="wf-pp-conn-to">→ {{ conn.targetTitle }}</div>
          <div class="wf-pp-conn-map">{{ conn.mappingSummary }}</div>
          <div class="wf-pp-conn-actions">
            <button
              type="button"
              class="wf-pp-mini-btn"
              :title="`Jump to ${conn.targetTitle}`"
              :aria-label="`Jump to ${conn.targetTitle}`"
              @click="emit('jump-node', conn.targetId)"
            >
              <Icon icon="tabler:arrow-right" aria-hidden="true" />
              <span>Jump</span>
            </button>
            <button
              v-if="!readOnly"
              type="button"
              class="wf-pp-mini-btn"
              :title="`Edit mapping to ${conn.targetTitle}`"
              :aria-label="`Edit mapping to ${conn.targetTitle}`"
              @click="emit('edit-edge', conn.edgeId)"
            >
              <Icon icon="tabler:pencil" aria-hidden="true" />
              <span>Map</span>
            </button>
            <button
              v-if="!readOnly && quickSteps.length"
              type="button"
              class="wf-pp-mini-btn"
              :title="`Insert step before ${conn.targetTitle}`"
              :aria-label="`Insert step before ${conn.targetTitle}`"
              @click="openInsert(conn.edgeId)"
            >
              <Icon icon="tabler:circle-plus" aria-hidden="true" />
              <span>Insert</span>
            </button>
            <button
              v-if="!readOnly"
              type="button"
              class="wf-pp-mini-btn wf-pp-mini-btn--danger"
              :title="`Disconnect ${conn.targetTitle}`"
              :aria-label="`Disconnect ${conn.targetTitle}`"
              @click="emit('disconnect-edge', conn.edgeId)"
            >
              <Icon icon="tabler:unlink" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <button v-if="!readOnly && quickSteps.length" type="button" class="wf-pp-action" @click="openInsert(undefined)">
        <Icon icon="tabler:plus" aria-hidden="true" />
        <span>+ Connect another step…</span>
      </button>
    </template>

    <template v-else-if="primaryConnection">
      <div class="wf-pp-conn">
        <div class="wf-pp-conn-to">→ {{ primaryConnection.targetTitle }}</div>
        <div class="wf-pp-conn-map">{{ primaryConnection.mappingSummary }}</div>
      </div>

      <button type="button" class="wf-pp-action" @click="emit('jump-node', primaryConnection.targetId)">
        <Icon icon="tabler:arrow-right" aria-hidden="true" />
        <span>Jump to “{{ primaryConnection.targetTitle }}”</span>
      </button>
      <button v-if="!readOnly" type="button" class="wf-pp-action" @click="emit('edit-edge', primaryConnection.edgeId)">
        <Icon icon="tabler:pencil" aria-hidden="true" />
        <span>Edit payload mapping</span>
      </button>
      <button v-if="!readOnly && quickSteps.length" type="button" class="wf-pp-action" @click="openInsert(primaryConnection.edgeId)">
        <Icon icon="tabler:circle-plus" aria-hidden="true" />
        <span>{{ isErrorPort ? '+ Insert recovery step…' : '+ Insert step between…' }}</span>
      </button>
      <button v-if="!readOnly" type="button" class="wf-pp-action wf-pp-action--danger" @click="emit('disconnect-edge', primaryConnection.edgeId)">
        <Icon icon="tabler:unlink" aria-hidden="true" />
        <span>Disconnect {{ portLabel }} edge</span>
      </button>
    </template>

    <template v-else>
      <div v-if="!readOnly && (routeTargets.length || quickSteps.length)" class="wf-pp-search">
        <Icon icon="tabler:search" aria-hidden="true" />
        <input v-model="query" type="search" placeholder="Filter steps or targets…" aria-label="Filter steps or targets" />
      </div>

      <div class="wf-pp-step-list">
        <template v-if="filteredRouteTargets.length && !readOnly">
          <div class="wf-pp-sec-label">Route to existing step</div>
          <button
            v-for="target in filteredRouteTargets"
            :key="target.nodeId"
            type="button"
            class="wf-pp-action"
            @click="emit('connect-existing', target.nodeId)"
          >
            <Icon :icon="target.icon" aria-hidden="true" />
            <span class="wf-pp-action-label">Route to {{ target.title }}</span>
          </button>
        </template>

        <template v-if="filteredSteps.length && !readOnly">
          <div class="wf-pp-sec-label">Or add a new step on {{ portLabel }}</div>
          <button
            v-for="item in filteredSteps"
            :key="item.paletteId"
            type="button"
            class="wf-pp-action"
            @click="emit('insert-step', item)"
          >
            <Icon :icon="item.icon" aria-hidden="true" />
            <span class="wf-pp-action-label">+ Add {{ item.title }}</span>
          </button>
        </template>

        <p v-if="!readOnly && normalizedQuery && !filteredRouteTargets.length && !filteredSteps.length" class="wf-pp-empty">
          No targets or steps match “{{ query }}”.
        </p>
      </div>

      <p v-if="readOnly" class="wf-pp-empty">This port is not connected in this run.</p>
    </template>
  </div>
</template>
