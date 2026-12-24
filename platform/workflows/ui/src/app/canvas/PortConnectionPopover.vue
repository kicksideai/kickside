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

const primaryConnection = computed(() => props.connections[0] || null)
const isErrorPort = computed(() => props.tone === 'err')

function openInsert(edgeId?: string) {
  activeEdgeId.value = edgeId
  pickerOpen.value = true
}

function chooseStep(item: CatalogItem) {
  pickerOpen.value = false
  emit('insert-step', item, activeEdgeId.value)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    if (pickerOpen.value) pickerOpen.value = false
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
        <span>{{ primaryConnection ? 'Port Connection' : 'Connect / Add Step' }}</span>
      </div>
      <button type="button" class="wf-pp-close" title="Close" aria-label="Close port popover" @click="emit('close')">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>

    <template v-if="pickerOpen">
      <div class="wf-pp-sec-label">
        <button type="button" class="wf-pp-back" @click="pickerOpen = false">
          <Icon icon="tabler:arrow-left" aria-hidden="true" />
          <span>Choose step to insert</span>
        </button>
      </div>
      <div class="wf-pp-step-list">
        <button
          v-for="item in quickSteps"
          :key="item.paletteId"
          type="button"
          class="wf-pp-action"
          @click="chooseStep(item)"
        >
          <Icon :icon="item.icon" aria-hidden="true" />
          <span class="wf-pp-action-label">{{ item.title }}</span>
        </button>
      </div>
    </template>

    <template v-else-if="primaryConnection">
      <div v-for="conn in connections" :key="conn.edgeId" class="wf-pp-conn">
        <div class="wf-pp-conn-to">→ {{ conn.targetTitle }}</div>
        <div class="wf-pp-conn-map">{{ conn.mappingSummary }}</div>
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
      <template v-if="routeTargets.length && !readOnly">
        <div class="wf-pp-sec-label">Route to existing step</div>
        <button
          v-for="target in routeTargets"
          :key="target.nodeId"
          type="button"
          class="wf-pp-action"
          @click="emit('connect-existing', target.nodeId)"
        >
          <Icon :icon="target.icon" aria-hidden="true" />
          <span class="wf-pp-action-label">Route to {{ target.title }}</span>
        </button>
      </template>

      <template v-if="quickSteps.length && !readOnly">
        <div class="wf-pp-sec-label">Or add a new step on {{ portLabel }}</div>
        <button
          v-for="item in quickSteps.slice(0, 4)"
          :key="item.paletteId"
          type="button"
          class="wf-pp-action"
          @click="emit('insert-step', item)"
        >
          <Icon :icon="item.icon" aria-hidden="true" />
          <span class="wf-pp-action-label">+ Add {{ item.title }}</span>
        </button>
      </template>

      <p v-if="readOnly" class="wf-pp-empty">This port is not connected in this run.</p>
    </template>
  </div>
</template>
