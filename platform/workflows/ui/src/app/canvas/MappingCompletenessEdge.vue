<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, inject } from 'vue'
import { BaseEdge, EdgeLabelRenderer, Position, useVueFlow, type EdgeProps } from '@vue-flow/core'
import { Icon } from '@iconify/vue'
import { completenessBadgePosition } from './mapping-edge-position'
import { buildRoutedEdgePath, type EdgeTone } from './edge-routing'
import { CANVAS_PORT_INTERACTION_KEY } from './port-interaction'

interface MappingEdgeData {
  unmappedRequired?: string[]
  contractUnavailable?: boolean
  sourcePort?: string
  tone?: EdgeTone
  busX?: number
  bypassLaneX?: number
  bypassLandOffset?: number
  targetOffset?: number
  runPill?: string
  dimmed?: boolean
  highlighted?: boolean
  active?: boolean
  done?: boolean
}

const props = defineProps<EdgeProps<MappingEdgeData>>()
const { getViewport } = useVueFlow()
const portInteraction = inject(CANVAS_PORT_INTERACTION_KEY, null)

const effectiveTargetX = computed(() => {
  const offset = props.data?.targetOffset || 0
  return (props.targetPosition || Position.Top) === Position.Top ? props.targetX + offset : props.targetX
})

const routed = computed(() => buildRoutedEdgePath({
  sourceX: props.sourceX,
  sourceY: props.sourceY,
  sourcePosition: props.sourcePosition || Position.Bottom,
  targetX: effectiveTargetX.value,
  targetY: props.targetY,
  targetPosition: props.targetPosition || Position.Top,
  curvature: props.curvature,
  tone: props.data?.tone,
  busX: props.data?.busX,
  bypassLaneX: props.data?.bypassLaneX,
  bypassLandOffset: props.data?.bypassLandOffset,
}))

const unmappedCount = computed(() => props.data?.unmappedRequired?.length || 0)
const contractUnavailable = computed(() => props.data?.contractUnavailable === true)
const runPill = computed(() => props.data?.runPill || '')

// Reactive hover & port spotlighting decoupled from graph rebuild(): reads lightweight
// refs from CANVAS_PORT_INTERACTION_KEY so hovering any node never reallocates flowNodes/flowEdges.
const spotlight = computed(() => {
  const focusPort = portInteraction?.activePortKey.value || null
  const focusNode = portInteraction?.hoveredNodeId.value || (focusPort ? focusPort.split(':')[0] : null)
  const edgePortKey = `${props.source}:${props.data?.sourcePort || ''}`
  const isPortMatch = !!focusPort && focusPort === edgePortKey
  const isNodeMatch = !!focusNode && (props.source === focusNode || props.target === focusNode)
  const dimmed = props.data?.dimmed === true
    || (!!focusPort && !isPortMatch)
    || (!focusPort && !!focusNode && !isNodeMatch)
  const highlighted = props.data?.highlighted === true
    || isPortMatch
    || (!focusPort && isNodeMatch)
  return { dimmed, highlighted }
})

const showErrorHalo = computed(() => props.data?.tone === 'err' && !spotlight.value.dimmed)
const isEdgeHovered = computed(() => portInteraction?.hoveredEdgeId.value === props.id)
const showInsertBtn = computed(() => !portInteraction?.readOnly.value && !runPill.value)
const insertBtnVisible = computed(() => isEdgeHovered.value || props.selected === true)

const badgePosition = computed(() => completenessBadgePosition(
  props.sourceX, props.sourceY, effectiveTargetX.value, props.targetY, routed.value.labelX, routed.value.labelY, getViewport().zoom,
))

function onInsertClick(event: MouseEvent) {
  event.stopPropagation()
  portInteraction?.onEdgeInsert(props.id, { x: event.clientX, y: event.clientY })
}
function onInsertEnter() {
  portInteraction?.onEdgeHover(props.id)
}
function onInsertLeave() {
  if (portInteraction?.hoveredEdgeId.value === props.id) portInteraction.onEdgeHover(null)
}
</script>

<template>
  <g :class="[spotlight.dimmed && 'wf-edge--dim', spotlight.highlighted && 'wf-edge--highlight']">
    <!-- Background halo under-stroke beneath red failure wires so crossings read cleanly as layered depth -->
    <path
      v-if="showErrorHalo"
      :d="routed.path"
      class="wf-edge-halo"
      fill="none"
    />
    <BaseEdge
      :id="id"
      :path="routed.path"
      :label="label"
      :label-x="routed.labelX"
      :label-y="routed.labelY"
      :label-style="labelStyle"
      :label-show-bg="labelShowBg"
      :label-bg-style="labelBgStyle"
      :label-bg-padding="labelBgPadding"
      :label-bg-border-radius="labelBgBorderRadius"
      :marker-start="markerStart"
      :marker-end="markerEnd"
      :interaction-width="interactionWidth"
    />
  </g>
  <EdgeLabelRenderer v-if="runPill">
    <span
      class="wf-edge-run-pill"
      :style="{ transform: `translate(-50%, -50%) translate(${routed.labelX}px, ${routed.labelY}px)` }"
    >{{ runPill }}</span>
  </EdgeLabelRenderer>
  <EdgeLabelRenderer v-if="showInsertBtn">
    <button
      type="button"
      class="wf-edge-insert-btn"
      :class="{ 'is-visible': insertBtnVisible }"
      title="Insert step on this connection"
      aria-label="Insert step on this connection"
      :style="{ transform: `translate(-50%, -50%) translate(${routed.labelX}px, ${routed.labelY}px)` }"
      @mouseenter="onInsertEnter"
      @mouseleave="onInsertLeave"
      @click="onInsertClick"
    >
      <Icon icon="tabler:plus" aria-hidden="true" />
    </button>
  </EdgeLabelRenderer>
  <EdgeLabelRenderer v-if="unmappedCount || contractUnavailable">
    <span
      class="wf-edge-completeness-badge"
      :class="contractUnavailable && 'is-contract-unavailable'"
      :title="contractUnavailable ? 'This step’s input fields are unavailable' : `${unmappedCount} required field${unmappedCount === 1 ? '' : 's'} need mapping`"
      :style="{ transform: `translate(-50%, -50%) translate(${badgePosition.x}px, ${badgePosition.y}px)` }"
    >{{ contractUnavailable ? '!' : unmappedCount }}</span>
  </EdgeLabelRenderer>
</template>
