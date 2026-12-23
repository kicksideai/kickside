<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Pure declarative SVG Mini-DAG renderer — zero VueFlow, zero raw HTML injection (XSS-safe),
// 100% inherited from @wippy-fe/theme CSS custom properties, and IntersectionObserver
// viewport-gated when `lazy` is enabled so 500+ workflow pages never blow up DOM size.

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { WorkflowPreview, WorkflowPreviewKind } from '../types'

const props = withDefaults(defineProps<{
  preview?: WorkflowPreview | null
  width?: number
  height?: number
  topPad?: number
  lazy?: boolean
  runTone?: 'ok' | 'error' | 'pending' | ''
}>(), {
  preview: null,
  width: 420,
  height: 134,
  topPad: 32,
  lazy: false,
  runTone: '',
})

const hostEl = ref<HTMLElement | null>(null)
const visible = ref(!props.lazy)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!props.lazy || visible.value) return
  if (typeof IntersectionObserver === 'undefined' || !hostEl.value) {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        visible.value = true
        observer?.disconnect()
        observer = null
      }
    },
    { rootMargin: '200px 0px' },
  )
  observer.observe(hostEl.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})

interface PlacedNode {
  id: string
  k: WorkflowPreviewKind
  label: string
  x: number
  y: number
  w: number
  h: number
}

interface PlacedEdge {
  key: string
  d: string
  branch: 'true' | 'false' | 'error' | ''
}

// Compute non-overlapping horizontal node placements from normalized 0..100 coordinates.
// Keeps nodes legible and separated even for dense 6-12 step graphs.
const layout = computed(() => {
  const pv = props.preview
  if (!pv || !pv.nodes.length) return { nodes: [] as PlacedNode[], edges: [] as PlacedEdge[] }

  const rawNodes = pv.nodes.slice(0, 12)
  // Cluster X values into clean columns so close x-coordinates align neatly without overlap.
  const sortedX = [...new Set(rawNodes.map((n) => Math.round(n.x / 10) * 10))].sort((a, b) => a - b)
  const colIndex = new Map<number, number>()
  sortedX.forEach((xBucket, idx) => colIndex.set(xBucket, idx))
  const colCount = Math.max(1, sortedX.length)

  const padX = 14
  const gapX = colCount >= 6 ? 10 : 14
  const nodeW = Math.min(82, Math.max(46, Math.floor((props.width - padX * 2 - gapX * (colCount - 1)) / colCount)))
  const nodeH = 24
  const totalGraphW = colCount * nodeW + (colCount - 1) * gapX
  const startX = Math.max(padX, (props.width - totalGraphW) / 2)
  const padYTop = props.topPad
  const padYBot = 14
  const usableH = Math.max(nodeH, props.height - padYTop - padYBot - nodeH)
  const maxChars = Math.max(4, Math.floor((nodeW - 24) / 4.8))

  // Resolve vertical collisions within each column so stacked branches never overlap.
  const byCol = new Map<number, number[]>()
  rawNodes.forEach((n, idx) => {
    const col = colIndex.get(Math.round(n.x / 10) * 10) ?? 0
    const list = byCol.get(col) ?? []
    list.push(idx)
    byCol.set(col, list)
  })

  const placed: PlacedNode[] = new Array(rawNodes.length)
  for (const [col, indices] of byCol.entries()) {
    indices.sort((a, b) => rawNodes[a].y - rawNodes[b].y)
    const countInCol = indices.length
    const x = startX + col * (nodeW + gapX)
    indices.forEach((origIdx, slot) => {
      const n = rawNodes[origIdx]
      let y: number
      if (countInCol === 1) {
        y = padYTop + (n.y / 100) * usableH
      } else {
        const step = Math.min(nodeH + 10, usableH / Math.max(1, countInCol - 1))
        const span = step * (countInCol - 1)
        const base = padYTop + (usableH - span) / 2
        y = base + slot * step
      }
      const label = n.l.length > maxChars ? `${n.l.slice(0, maxChars - 1)}…` : n.l
      placed[origIdx] = { id: n.id, k: n.k, label, x, y, w: nodeW, h: nodeH }
    })
  }

  const edges: PlacedEdge[] = []
  pv.edges.slice(0, 24).forEach((e, idx) => {
    const a = placed[e[0]]
    const b = placed[e[1]]
    if (!a || !b) return
    const x1 = a.x + a.w
    const y1 = a.y + a.h / 2
    const x2 = b.x
    const y2 = b.y + b.h / 2
    const dx = Math.max(10, Math.abs(x2 - x1) * 0.48)
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
    edges.push({ key: `e-${idx}`, d, branch: e[2] ?? '' })
  })

  return { nodes: placed, edges }
})
</script>

<template>
  <div ref="hostEl" class="wf-dag-wrap">
    <svg
      v-if="visible && layout.nodes.length"
      class="wf-dag-svg"
      :viewBox="`0 0 ${width} ${height}`"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path
        v-for="edge in layout.edges"
        :key="edge.key"
        :d="edge.d"
        fill="none"
        class="wf-dag-edge"
        :class="[
          edge.branch === 'error' && 'wf-dag-edge--err',
          edge.branch !== 'error' && runTone === 'ok' && 'wf-dag-edge--ok',
        ]"
      />
      <g v-for="node in layout.nodes" :key="node.id" class="wf-dag-node" :class="`wf-dag-node--${node.k}`">
        <rect
          :x="node.x"
          :y="node.y"
          :width="node.w"
          :height="node.h"
          rx="6"
          class="wf-dag-node-bg"
        />
        <rect
          :x="node.x + 3"
          :y="node.y + 4"
          width="16"
          height="16"
          rx="4"
          class="wf-dag-node-ico-bg"
        />
        <!-- Declarative category glyphs (pure SVG, declarative bindings only) -->
        <svg :x="node.x + 6" :y="node.y + 7" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="wf-dag-node-ico">
          <polygon v-if="node.k === 'trigger'" points="7 5 18 12 7 19 7 5" fill="currentColor" stroke="none" />
          <template v-else-if="node.k === 'agent'">
            <rect x="5" y="7" width="14" height="11" rx="2" />
            <path d="M12 7V4M9 12h.01M15 12h.01" />
          </template>
          <template v-else-if="node.k === 'condition'">
            <circle cx="6" cy="6" r="2.2" />
            <circle cx="18" cy="6" r="2.2" />
            <circle cx="12" cy="18" r="2.2" />
            <path d="M6 8.2v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-2M12 13.2V16" />
          </template>
          <template v-else-if="node.k === 'tool'">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </template>
          <template v-else-if="node.k === 'review'">
            <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
            <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
          </template>
          <template v-else-if="node.k === 'subflow'">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <path d="M10 6.5h4a2 2 0 0 1 2 2V14" />
          </template>
          <polyline v-else-if="node.k === 'end'" points="20 6 9 17 4 12" />
          <polygon v-else points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        <text :x="node.x + 22" :y="node.y + 15.2" class="wf-dag-node-lbl">{{ node.label }}</text>
        <circle
          v-if="runTone === 'ok' || runTone === 'error'"
          :cx="node.x + node.w - 4"
          :cy="node.y + 4"
          r="2.4"
          class="wf-dag-run-dot"
          :class="runTone === 'error' ? 'wf-dag-run-dot--err' : 'wf-dag-run-dot--ok'"
        />
      </g>
    </svg>
    <div v-else class="wf-dag-empty">No steps yet</div>
  </div>
</template>
