<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, inject } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { Icon } from '@iconify/vue'
import type { WfNodeData } from '../domain/graph-data'
import {
  nodeDimensionsForPorts,
  PORT_GAP,
  PORT_LABEL_MIN_WIDTH,
  PORT_ROW_HEIGHT,
  PORT_SIDE_INSET,
} from '../mapping/node-geometry'
import { hueClass } from '../domain/node-policy'
import { boundaryEyebrow, portTone, type PortTone } from './node-summary'
import { CANVAS_PORT_INTERACTION_KEY } from '../canvas/port-interaction'

// One workflow step, rendered as a refined 3-zone vertical card:
//  1. Header row: hue-tinted icon well, uppercase kind/contract eyebrow, inline run latency
//     or pinned output badge, subtle drag grip (no mystery floating lock circle!).
//  2. Title + 1-line declarative monospace config summary.
//  3. Docked interactive bottom port tray: clickable port pills (START, RESULT, TRUE, FALSE,
//     APPROVE, REJECT, FAILED) that both open the Port Connection popover on click and start
//     a VueFlow wire drag on pointer movement.
const props = defineProps<{ id?: string; data: WfNodeData; selected?: boolean }>()

const portInteraction = inject(CANVAS_PORT_INTERACTION_KEY, null)

const nodeId = computed(() => props.id || props.data.id || '')
const named = computed(() => props.data.outPorts.length > 1 || (props.data.outPorts[0]?.id ?? '') !== '')
const role = computed(() => props.data.boundaryRole)
const direction = computed(() => props.data.direction || 'TB')

const showTargets = computed(() => role.value !== 'start')
const showSources = computed(() => role.value !== 'finish' && role.value !== 'error')

// In TB layout: ordinary and Finish nodes accept input on top; Error boundary accepts
// input cleanly on its left socket so the right-hand red failure bus lands horizontally.
// In LR layout: all target nodes accept input on the left.
const showTopTarget = computed(() => showTargets.value && direction.value === 'TB' && role.value !== 'error')
const showLeftTarget = computed(() => showTargets.value && (direction.value === 'LR' || role.value === 'error'))

const eyebrowLabel = computed(() => boundaryEyebrow(role.value) || props.data.kindLabel)
const summaryLine = computed(() => props.data.summary || props.data.sub || '')

const wiredPortSet = computed(() => new Set(props.data.wiredPorts || []))

interface TrayPort {
  handleId: string
  portKey: string
  label: string
  tone: PortTone
  wired: boolean
  isFailed: boolean
  position: Position
}

const trayPorts = computed<TrayPort[]>(() => {
  if (!showSources.value) return []
  const outPos = direction.value === 'LR' && !named.value ? Position.Right : Position.Bottom
  const list: TrayPort[] = []
  if (named.value) {
    for (const p of props.data.outPorts) {
      list.push({
        handleId: p.id,
        portKey: p.id,
        label: p.label || p.id,
        tone: portTone(p.id, role.value),
        wired: wiredPortSet.value.has(p.id),
        isFailed: false,
        position: Position.Bottom,
      })
    }
  } else {
    const defaultHandle = direction.value === 'LR' ? 'out-right' : 'out-bottom'
    list.push({
      handleId: defaultHandle,
      portKey: '',
      label: role.value === 'start' ? 'Start' : 'Result',
      tone: role.value === 'start' ? 'ok' : 'ok',
      wired: wiredPortSet.value.has('') || wiredPortSet.value.has('out') || wiredPortSet.value.has(defaultHandle),
      isFailed: false,
      position: outPos,
    })
  }
  if (props.data.failedPort) {
    list.push({
      handleId: 'failed',
      portKey: 'failed',
      label: 'Failed',
      tone: 'err',
      wired: props.data.failedWired,
      isFailed: true,
      position: Position.Bottom,
    })
  }
  return list
})

const HANDLE_FILL_STYLE = {
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
  transform: 'none',
  left: '0',
  top: '0',
  borderRadius: 'inherit',
  background: 'transparent',
  border: '0',
}

const geometry = computed(() => nodeDimensionsForPorts(props.data.outPorts, props.data.failedPort))
const nodeStyle = computed(() => ({
  width: `${geometry.value.width}px`,
  minHeight: `${showSources.value ? geometry.value.height : 74}px`,
  '--wfn-port-columns': String(Math.min(trayPorts.value.length || 1, geometry.value.columns || 1)),
  '--wfn-port-rows': String(geometry.value.rows),
  '--wfn-port-cell-width': `${geometry.value.cellWidth}px`,
  '--wfn-port-row-height': `${PORT_ROW_HEIGHT}px`,
  '--wfn-port-left': `${PORT_SIDE_INSET}px`,
  '--wfn-port-right': `${PORT_SIDE_INSET}px`,
  '--wfn-port-gap': `${PORT_GAP}px`,
  '--wfn-port-min-width': `${PORT_LABEL_MIN_WIDTH}px`,
}))

const runInlineBadge = computed<{ tone: 'ok' | 'wait' | 'fail'; label: string } | null>(() => {
  const s = props.data.runStatus
  if (s === 'completed') {
    return { tone: 'ok', label: props.data.runDurationLabel ? `✓ ${props.data.runDurationLabel}` : '✓ Done' }
  }
  if (s === 'awaiting') {
    return { tone: 'wait', label: props.data.awaitingLabel || 'Waiting for review' }
  }
  if (s === 'running') {
    return { tone: 'wait', label: 'Running' }
  }
  if (s === 'failed') {
    return { tone: 'fail', label: '✕ Failed' }
  }
  return null
})

// Track pointer travel so a click on a port pill opens the Port Connection Popover,
// while dragging from the same pill lets VueFlow wire a connection cleanly.
let downPoint: { x: number; y: number; portId: string } | null = null

function onPortPointerDown(event: PointerEvent, portId: string) {
  if (event.button !== 0) return
  downPoint = { x: event.clientX, y: event.clientY, portId }
}

function onPortClick(event: MouseEvent, portId: string) {
  event.stopPropagation()
  if (downPoint && downPoint.portId === portId) {
    const moved = Math.hypot(event.clientX - downPoint.x, event.clientY - downPoint.y)
    downPoint = null
    if (moved > 6) return
  } else {
    downPoint = null
  }
  const el = event.currentTarget as HTMLElement | null
  if (!el || !portInteraction || !nodeId.value) return
  const r = el.getBoundingClientRect()
  portInteraction.onPortClick(nodeId.value, portId, {
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
    width: r.width,
    height: r.height,
  })
}

function isPortActive(portId: string): boolean {
  if (!portInteraction || !nodeId.value) return false
  return portInteraction.activePortKey.value === `${nodeId.value}:${portId}`
}

function onMouseEnter() {
  if (portInteraction && nodeId.value) portInteraction.onNodeHover(nodeId.value)
}

function onMouseLeave() {
  if (portInteraction && portInteraction.hoveredNodeId.value === nodeId.value) {
    portInteraction.onNodeHover(null)
  }
}

function openAnswerRoute() {
  if (props.data.answerRoute) portInteraction?.onOpenAnswerRoute?.(props.data.answerRoute)
}
</script>

<template>
  <div
    class="wfn"
    :class="[
      `wfn--${data.kind}`,
      hueClass(data.hueVar),
      selected && 'wfn--selected',
      `is-${data.runStatus}`,
      showSources && 'wfn--has-tray',
      named && 'wfn--ports',
      data.failedPort && 'wfn--has-failport',
      data.pinned && 'wfn--pinned',
      data.failedWired && 'wfn--failwired',
      data.issue && 'wfn--issue',
      role && `wfn--boundary wfn--boundary-${role}`,
    ]"
    :style="nodeStyle"
    :title="data.issue || data.ref || data.title"
    role="group"
    :aria-label="`${data.kindLabel}: ${data.title}${data.runStatus !== 'idle' ? `, ${data.runStatus}` : ''}`"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <span v-if="data.issue" class="wfn-issue" :title="data.issue" aria-hidden="true"><Icon icon="tabler:alert-triangle" /></span>

    <Handle
      v-if="showTopTarget"
      id="in-top"
      type="target"
      :position="Position.Top"
      class="wfn-port wfn-port--in"
      aria-label="Connect into step"
      title="Connect into step"
    />
    <Handle
      v-if="showLeftTarget"
      id="in-left"
      type="target"
      :position="Position.Left"
      class="wfn-port wfn-port--in wfn-port--in-left"
      aria-label="Connect into step"
      title="Connect into step"
    />

    <span class="wfn-ring" aria-hidden="true"></span>

    <div class="wfn-main">
      <div class="wfn-well">
        <Icon :icon="data.icon" aria-hidden="true" />
        <span v-if="data.runStatus === 'completed'" class="wfn-status wfn-status--ok" aria-hidden="true"><Icon icon="tabler:check" /></span>
        <span v-else-if="data.runStatus === 'failed'" class="wfn-status wfn-status--fail" aria-hidden="true"><Icon icon="tabler:x" /></span>
      </div>
      <div class="wfn-body">
        <div class="wfn-eyebrow">
          <span class="wfn-kind">{{ eyebrowLabel }}</span>
          <span class="wfn-eyebrow-badges">
            <span
              v-if="runInlineBadge"
              class="wfn-inline-run"
              :class="[`wfn-inline-run--${runInlineBadge.tone}`, data.runStatus === 'awaiting' && 'wfn-await']"
            >
              <span v-if="data.runStatus === 'awaiting'" class="wfn-await-pulse" aria-hidden="true"></span>
              <span>{{ runInlineBadge.label }}</span>
            </span>
            <span v-if="data.pinnedOutput" class="wfn-pin-chip" title="Sample output pinned locally">
              <Icon icon="tabler:pin-filled" aria-hidden="true" />
              <span>Pinned</span>
            </span>
            <span class="wfn-grip" aria-hidden="true">
              <Icon icon="tabler:grip-vertical" />
            </span>
          </span>
        </div>
        <div class="wfn-title">{{ data.title }}</div>
        <div v-if="summaryLine" class="wfn-sub" :title="summaryLine">{{ summaryLine }}</div>
        <button
          v-if="data.runStatus === 'awaiting' && data.answerRoute"
          type="button"
          class="wfn-await-action"
          @click.stop="openAnswerRoute"
        >
          <Icon icon="tabler:inbox" aria-hidden="true" />
          <span>Answer in Inbox</span>
          <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-if="showSources && trayPorts.length" class="wfn-ports wfn-portrow" role="group" aria-label="Outputs">
      <div
        v-for="p in trayPorts"
        :key="p.handleId"
        class="wfn-port-pill"
        :class="[
          `wfn-port-pill--${p.tone}`,
          p.isFailed && !p.wired && 'is-unwired',
          isPortActive(p.portKey) && 'is-active',
        ]"
        :data-port-id="p.portKey"
        @pointerdown="onPortPointerDown($event, p.portKey)"
        @click="onPortClick($event, p.portKey)"
      >
        <Handle
          :id="p.handleId"
          type="source"
          :position="p.position"
          class="wfn-port wfn-port--pill-handle"
          :class="[`wfn-port--${p.handleId}`, p.isFailed && 'wfn-port--failed']"
          :style="HANDLE_FILL_STYLE"
          :aria-label="`Connect from ${p.label}`"
          :title="`Connect from ${p.label}`"
        />
        <span class="wfn-port-dot" aria-hidden="true"></span>
        <span class="wfn-port-text" :title="p.label">{{ p.label }}</span>
        <span class="wfn-port-socket" aria-hidden="true"></span>
      </div>
    </div>
  </div>
</template>
