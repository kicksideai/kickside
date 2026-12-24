<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { BaseEdge, EdgeLabelRenderer, Position, useVueFlow, type EdgeProps } from '@vue-flow/core'
import { completenessBadgePosition } from './mapping-edge-position'
import { buildRoutedEdgePath, type EdgeTone } from './edge-routing'

interface MappingEdgeData {
  unmappedRequired?: string[]
  contractUnavailable?: boolean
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
const showErrorHalo = computed(() => props.data?.tone === 'err' && !props.data?.dimmed)
const runPill = computed(() => props.data?.runPill || '')

const badgePosition = computed(() => completenessBadgePosition(
  props.sourceX, props.sourceY, effectiveTargetX.value, props.targetY, routed.value.labelX, routed.value.labelY, getViewport().zoom,
))
</script>

<template>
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
  <EdgeLabelRenderer v-if="runPill">
    <span
      class="wf-edge-run-pill"
      :style="{ transform: `translate(-50%, -50%) translate(${routed.labelX}px, ${routed.labelY}px)` }"
    >{{ runPill }}</span>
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
