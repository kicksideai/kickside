// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { MarkerType } from '@vue-flow/core'
import type { Edge as FlowEdge, Node as FlowNode } from '@vue-flow/core'
import type { WfDoc, WfEdge, WfNode } from '../types'
import type { GraphRunState, WfContainerData, WfNodeData, WfNoteData } from '../domain/graph-data'
import { FAILED_PORT, isBoundaryKind, isFailedSourcePort, kindDef, type OutPort } from '../domain/node-policy'
import { humanTitle } from '../domain/labels'
import { edgeCompat } from '../domain/connection-policy'
import { edgeMappingCompleteness } from '../mapping/mapping-completeness'
import {
  edgeSourceSchema,
  effectiveNodeInputSchema,
  needsDeclaredInputContract,
} from '../domain/schema-policy'
import {
  deriveContainers,
  isBoundFlow,
  nodeDeclaresFailedPort,
  nodeDimensionsFor,
  nodeOutPorts,
  positionFor,
  resolvePositions,
} from '../mapping/graph-sync'
import { nodeConfigSummary } from '../nodes/node-summary'
import { classifyEdgeTone, type EdgeTone } from './edge-routing'
import { formatDuration } from '../runs/run-detail'

const NOTE_W = 248
const NOTE_H = 128
const FRAME_W = 420
const FRAME_H = 280

export interface BuildFlowOptions {
  pinnedOutputIds?: Set<string>
  focusNodeId?: string | null
  focusPortKey?: string | null
}

function edgeMarkerColor(tone: EdgeTone): string {
  switch (tone) {
    case 'ok': return 'var(--wf-edge-ok)'
    case 'err': return 'var(--wf-edge-err)'
    case 'reject': return 'var(--wf-edge-reject)'
    case 'false': return 'var(--wf-edge-false)'
    default: return 'var(--wf-edge-default)'
  }
}

function runPillForEdge(edge: WfEdge, run: GraphRunState | undefined): string | undefined {
  if (!run) return undefined
  const st = run.edge[edge.id]
  if (st !== 'done' && st !== 'active') return undefined
  const port = (edge.source_port || '').toLowerCase()
  if (port === 'true') return 'True'
  if (port === 'false') return 'False'
  if (port === 'approve' || port === 'approved') return 'Approved'
  if (port === 'reject' || port === 'rejected') return 'Rejected'
  if (port === 'failed') return 'Failed'
  return undefined
}

export function buildFlowData(
  doc: WfDoc,
  run?: GraphRunState,
  direction: 'TB' | 'LR' = 'TB',
  issues?: Map<string, string>,
  viewingRun = false,
  options: BuildFlowOptions = {},
): { flowNodes: FlowNode[]; flowEdges: FlowEdge[] } {
  const flowNodes: FlowNode[] = []
  const nodeList = Object.values(doc.nodes)
  const pos = resolvePositions(doc, direction)
  const outEdges: Record<string, WfEdge[]> = {}
  for (const edge of Object.values(doc.edges)) (outEdges[edge.source_id] ||= []).push(edge)

  const noteList = Object.values(doc.notes)
  noteList.forEach((note, index) => {
    if (note.kind !== 'frame') return
    const saved = positionFor(doc, note.id, index, {})
    const width = saved.width || note.width || FRAME_W
    const height = saved.height || note.height || FRAME_H
    flowNodes.push({
      id: note.id,
      type: 'wfFrame',
      ariaLabel: `Frame: ${note.text || 'Untitled frame'}`,
      focusable: true,
      position: { x: saved.x, y: saved.y },
      data: { text: note.text, kind: 'frame', width, height, color: note.color } as WfNoteData,
      zIndex: 0,
      style: { width: `${width}px`, height: `${height}px` },
    })
  })

  const { containers } = deriveContainers(doc, pos, outEdges)
  for (const container of containers) {
    const node = doc.nodes[container.id]
    flowNodes.push({
      id: `__box_${container.id}`,
      type: 'wfContainer',
      position: { x: container.box.x, y: container.box.y },
      class: 'wf-container-node',
      data: {
        kind: container.kind,
        label: humanTitle(node.title, node.ref),
        icon: kindDef(container.kind).icon,
      } as WfContainerData,
      zIndex: 0,
      selectable: false,
      draggable: false,
      focusable: false,
      style: {
        width: `${container.box.width}px`,
        height: `${container.box.height}px`,
        pointerEvents: 'none',
      },
    })
  }

  noteList.forEach((note, index) => {
    if (note.kind === 'frame') return
    const saved = positionFor(doc, note.id, index, {})
    const width = saved.width || note.width || NOTE_W
    const height = saved.height || note.height || NOTE_H
    flowNodes.push({
      id: note.id,
      type: 'wfNote',
      ariaLabel: `Note: ${note.text || 'Empty note'}`,
      focusable: true,
      position: { x: saved.x, y: saved.y },
      data: { text: note.text, kind: 'note', width, height, color: note.color } as WfNoteData,
      zIndex: 0,
      style: { width: `${width}px`, height: `${height}px` },
    })
  })

  // Compute the rightmost edge of non-error spine nodes so orthogonal bypass and error
  // bus lanes route cleanly in open space without crossing behind cards.
  let spineMaxRight = 0
  for (const node of nodeList) {
    if (node.kind === 'error') continue
    const p = pos[node.id]
    if (!p) continue
    const dims = nodeDimensionsFor(node)
    spineMaxRight = Math.max(spineMaxRight, p.x + dims.width)
  }

  const handles: Record<string, RenderedHandles> = {}
  nodeList.forEach((node) => {
    const def = kindDef(node.kind, node.ref)
    const point = pos[node.id]
    const boundaryRole = isBoundaryKind(node.kind)
      ? node.kind as 'start' | 'finish' | 'error'
      : undefined
    const pinned = !!boundaryRole || node.pinned === true || !!node.boundary
    const boundFlow = isBoundFlow(node)
    const outPorts = nodeOutPorts(node)
    const failedPort = nodeDeclaresFailedPort(node)
    const nodeOutList = outEdges[node.id] || []
    const wiredPorts = nodeOutList.map((e) => e.source_port || '')
    const failedWired = failedPort
      && nodeOutList.some((edge) => isFailedSourcePort(edge.source_port))
    const title = humanTitle(node.title, node.ref)
    const runStatus = run?.node[node.id] || 'idle'
    const durMs = run?.durationMs?.[node.id]
    const runDurationLabel = durMs != null ? formatDuration(durMs) : undefined
    const summary = nodeConfigSummary(node, boundFlow)
    handles[node.id] = renderedHandles(outPorts, boundaryRole, failedPort, direction)
    flowNodes.push({
      id: node.id,
      type: 'wfNode',
      ariaLabel: `${def.label} step: ${title}${runStatus === 'idle' ? '' : `, status ${runStatus}`}`,
      focusable: true,
      position: { x: point.x, y: point.y },
      zIndex: 1,
      data: {
        id: node.id,
        kind: node.kind,
        kindLabel: def.label,
        title,
        ref: node.ref_label || node.ref || '',
        icon: node.icon || def.icon,
        hueVar: def.hueVar,
        runStatus,
        runDurationLabel,
        outPorts,
        failedPort,
        failedWired,
        wiredPorts,
        pinned,
        pinnedOutput: options.pinnedOutputIds?.has(node.id) === true,
        boundaryRole,
        direction,
        awaitingLabel: 'Waiting for review',
        awaitingIcon: 'tabler:hourglass',
        answerRoute: runStatus === 'awaiting' ? run?.answerRoute?.[node.id] : undefined,
        sub: boundFlow ? summary : undefined,
        summary,
        issue: issues?.get(node.id),
      } as WfNodeData,
    })
  })

  const present = new Set(nodeList.map((node) => node.id))
  const validEdges = Object.values(doc.edges).filter(
    (edge) => present.has(edge.source_id) && present.has(edge.target_id),
  )

  // Track parallel bypass edges (e.g. multiple FALSE paths targeting Finish) so each gets
  // a staggered right-side lane and distinct top entry slot on Finish.
  const incomingByTarget = new Map<string, WfEdge[]>()
  for (const edge of validEdges) {
    const arr = incomingByTarget.get(edge.target_id) || []
    arr.push(edge)
    incomingByTarget.set(edge.target_id, arr)
  }

  let bypassCount = 0
  const bypassInfo = new Map<string, { laneX: number; landOffset: number }>()
  for (const edge of validEdges) {
    if (direction !== 'TB') continue
    const srcPos = pos[edge.source_id]
    const tgtPos = pos[edge.target_id]
    const tgt = doc.nodes[edge.target_id]
    if (!srcPos || !tgtPos || !tgt || tgt.kind === 'error') continue
    const tone = classifyEdgeTone(edge.source_port, tgt.kind)
    // Only route explicit FALSE-branch bypasses heading to Finish along the outer right bus
    // lane; normal dataflow edges (including fan-in steps inside For each / Loop containers)
    // keep the same smooth Bezier curves as every other wire on the canvas.
    if (tone === 'false' && tgt.kind === 'finish' && tgtPos.y - srcPos.y > 150 && Math.abs(srcPos.x - tgtPos.x) < 160) {
      const idx = bypassCount++
      bypassInfo.set(edge.id, {
        laneX: spineMaxRight + 26 + idx * 24,
        landOffset: 18 + idx * 8,
      })
    }
  }

  // Spread multiple edges converging on Finish across clean top entry slots.
  const finishSlotOffsets = new Map<string, number>()
  for (const [targetId, edges] of incomingByTarget) {
    const target = doc.nodes[targetId]
    if (direction !== 'TB' || !target || target.kind !== 'finish' || edges.length < 2) continue
    const sorted = [...edges].sort((a, b) => {
      const aBypass = bypassInfo.has(a.id) ? 1 : 0
      const bBypass = bypassInfo.has(b.id) ? 1 : 0
      if (aBypass !== bBypass) return aBypass - bBypass
      return (pos[a.source_id]?.y || 0) - (pos[b.source_id]?.y || 0)
    })
    const step = Math.min(34, Math.floor(140 / Math.max(1, sorted.length - 1)))
    const startOff = -Math.round(((sorted.length - 1) * step) / 2)
    sorted.forEach((e, idx) => {
      finishSlotOffsets.set(e.id, startOff + idx * step)
    })
  }

  const errorBusX = spineMaxRight + 28 + bypassCount * 24

  const flowEdges: FlowEdge[] = []
  for (const edge of validEdges) {
    const source = doc.nodes[edge.source_id]
    const target = doc.nodes[edge.target_id]
    const sourceSchema = edgeSourceSchema(doc, edge)
    const targetSchema = effectiveNodeInputSchema(target, sourceSchema)
    const contractUnavailable = needsDeclaredInputContract(target, targetSchema)
    const needsMapping = !edge.transform
      && edgeCompat(sourceSchema, targetSchema) === 'needs-mapping'
    const completeness = edgeMappingCompleteness(edge, targetSchema, sourceSchema)
    const sourceTitle = humanTitle(source.title, source.ref)
    const targetTitle = humanTitle(target.title, target.ref)
    const portLabel = isFailedSourcePort(edge.source_port)
      ? 'Failed'
      : nodeOutPorts(source).find((port) => port.id === (edge.source_port || ''))?.label
    const ariaLabel = `Connection from ${sourceTitle}${portLabel ? `, ${portLabel} output` : ''} to ${targetTitle}`
    const tone = classifyEdgeTone(edge.source_port, target.kind)
    const bypass = bypassInfo.get(edge.id)
    const edgePortKey = `${edge.source_id}:${edge.source_port || ''}`
    const focusPort = options.focusPortKey || null
    const focusNode = options.focusNodeId || (focusPort ? focusPort.split(':')[0] : null)
    const isPortMatch = !!focusPort && focusPort === edgePortKey
    const isNodeMatch = !!focusNode && (edge.source_id === focusNode || edge.target_id === focusNode)
    const runStatus = run?.edge[edge.id]
    const runDim = !!run && runStatus !== 'done' && runStatus !== 'active'
    const dimmed = runDim || (!!focusPort && !isPortMatch) || (!focusPort && !!focusNode && !isNodeMatch)
    const highlighted = isPortMatch || (!focusPort && isNodeMatch)

    flowEdges.push(buildFlowEdge(
      edge,
      run,
      !viewingRun && needsMapping,
      viewingRun ? [] : completeness.unmappedRequired,
      direction,
      {
        sources: handles[edge.source_id]?.sources,
        targets: handles[edge.target_id]?.targets,
      },
      !viewingRun && contractUnavailable,
      ariaLabel,
      {
        tone,
        targetKind: target.kind,
        busX: tone === 'err' ? errorBusX : undefined,
        bypassLaneX: bypass?.laneX,
        bypassLandOffset: bypass?.landOffset,
        targetOffset: finishSlotOffsets.get(edge.id),
        runPill: runPillForEdge(edge, run),
        dimmed,
        highlighted,
      },
    ))
  }
  return { flowNodes, flowEdges }
}

export interface RenderedHandles {
  sources: string[]
  targets: string[]
}

export function renderedHandles(
  outPorts: OutPort[],
  boundaryRole: 'start' | 'finish' | 'error' | undefined,
  hasFailedPort = false,
  direction: 'TB' | 'LR' = 'TB',
): RenderedHandles {
  const targets = boundaryRole === 'start'
    ? []
    : direction === 'LR' || boundaryRole === 'error'
      ? ['in-left']
      : ['in-top']
  const named = outPorts.length > 1 || (outPorts[0]?.id ?? '') !== ''
  const showSources = boundaryRole !== 'finish' && boundaryRole !== 'error'
  const sources = !showSources
    ? []
    : named
      ? outPorts.map((port) => port.id)
      : [direction === 'LR' ? 'out-right' : 'out-bottom']
  if (showSources && hasFailedPort) sources.push(FAILED_PORT.id)
  return { sources, targets }
}

function resolveHandle(
  stored: string | undefined,
  rendered: string[] | undefined,
  fallback: string,
): string {
  const desired = stored || fallback
  if (!rendered) return desired
  if (rendered.includes(desired)) return desired
  return rendered.includes(fallback) ? fallback : (rendered[0] ?? fallback)
}

export interface BuildFlowEdgeExtra {
  tone?: EdgeTone
  targetKind?: string
  busX?: number
  bypassLaneX?: number
  bypassLandOffset?: number
  targetOffset?: number
  runPill?: string
  dimmed?: boolean
  highlighted?: boolean
}

export function buildFlowEdge(
  edge: WfEdge,
  run?: GraphRunState,
  needsMapping = false,
  unmappedRequired: string[] = [],
  direction: 'TB' | 'LR' = 'TB',
  handles?: { sources?: string[]; targets?: string[] },
  contractUnavailable = false,
  ariaLabel?: string,
  extra: BuildFlowEdgeExtra = {},
): FlowEdge {
  const active = run?.edge[edge.id] === 'active'
  const done = run?.edge[edge.id] === 'done'
  const tone = extra.tone || classifyEdgeTone(edge.source_port, extra.targetKind)
  const classes = ['wf-edge', `wf-edge--tone-${tone}`]
  if (active) classes.push('wf-edge--active')
  else if (done) classes.push('wf-edge--done')
  else if (needsMapping) classes.push('wf-edge--needs-map')
  if (unmappedRequired.length) classes.push('wf-edge--unmapped-required')
  if (contractUnavailable) classes.push('wf-edge--contract-unavailable')
  if (extra.dimmed) classes.push('wf-edge--dim')
  if (extra.highlighted) classes.push('wf-edge--highlight')

  const defaultTarget = direction === 'LR' || extra.targetKind === 'error' ? 'in-left' : 'in-top'

  const built: FlowEdge = {
    id: edge.id,
    source: edge.source_id,
    target: edge.target_id,
    type: 'mapping-completeness',
    ariaLabel,
    focusable: true,
    animated: active,
    data: {
      active,
      done,
      needsMapping,
      unmappedRequired,
      contractUnavailable,
      transform: edge.transform || '',
      sourcePort: edge.source_port || '',
      tone,
      busX: extra.busX,
      bypassLaneX: extra.bypassLaneX,
      bypassLandOffset: extra.bypassLandOffset,
      targetOffset: extra.targetOffset,
      runPill: extra.runPill,
      dimmed: extra.dimmed,
      highlighted: extra.highlighted,
    },
    class: classes.join(' '),
    style: { strokeWidth: extra.highlighted ? 2.6 : active ? 2.4 : 1.9 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      width: 14,
      height: 12,
      color: edgeMarkerColor(tone),
    },
    labelBgPadding: [5, 3],
    labelBgBorderRadius: 4,
  } as unknown as FlowEdge
  built.sourceHandle = resolveHandle(
    edge.source_port,
    handles?.sources,
    direction === 'LR' ? 'out-right' : 'out-bottom',
  )
  built.targetHandle = resolveHandle(
    edge.target_port,
    handles?.targets,
    defaultTarget,
  )
  return built
}
