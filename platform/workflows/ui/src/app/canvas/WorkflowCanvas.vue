<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, markRaw, nextTick, onMounted, provide, proxyRefs, ref, shallowRef, watch } from 'vue'
import { host } from '@wippy-fe/proxy'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import { useVueFlow } from '@vue-flow/core'
import type { Connection, EdgeMouseEvent, EdgeTypesObject, NodeDragEvent, NodeTypesObject } from '@vue-flow/core'
import { restoreOverlayFocusAfterHide } from '../overlay-focus'
import WorkflowNode from '../nodes/WorkflowNode.vue'
import NoteNode from '../nodes/NoteNode.vue'
import FrameNode from '../nodes/FrameNode.vue'
import ContainerNode from '../nodes/ContainerNode.vue'
import MappingCompletenessEdge from './MappingCompletenessEdge.vue'
import { SyncEngine } from '../mapping/sync'
import { workflowEdits } from './workflow-edits'
import { WorkflowEditJournal } from './workflow-edit-journal'
import { finishPreviousWorkflowWriter, registerWorkflowWriter, useWorkflowEditLifecycle } from './useWorkflowEditLifecycle'
import { asRecord, get } from '../api/http'
import { buildFlowData } from './graph-projection'
import { hydrateNodeContracts } from '../domain/schema-policy'
import { idleRunState, type RunState } from '../runs/run-overlay'
import { humanTitle } from '../domain/labels'
import type { CatalogItem } from '../catalog/catalog'
import * as C from '../api/commands'
import { applyCommands, getRunNodeData, getState, humanError, listWorkflows, redo, undo, type RunNodeHeader, type RunRow } from '../api/api'
import { buildNodeInspection } from '../runs/run-detail'
import { useCanvasConnect } from './canvas-connect'
import { useCanvasPlacement } from './canvas-placement'
import { useCanvasKeyboard } from './canvas-keyboard'
import { useCanvasRun } from './canvas-run'
import { buildDragSnapCache, findSnapGuides, type DragSnapBox } from './canvas-drag-snap'
import { applyPastedResult, buildDuplicateCommands, buildPasteCommands, copySelectionSnapshot, type ClipboardSnapshot } from './canvas-clipboard'
import { useResponsiveRails } from './use-responsive-rails'
import { readableFitOptions } from './canvas-fit'
import { useCanvasAuthoring } from './use-canvas-authoring'
import { useCanvasShell } from './use-canvas-shell'
import { useCanvasInspectorState } from './useCanvasInspectorState'
import { useCanvasPublishing } from './useCanvasPublishing'
import { useCanvasOverlayActions } from './useCanvasOverlayActions'
import { useCanvasLayoutActions } from './useCanvasLayoutActions'
import { useCanvasConnectionEditor } from './useCanvasConnectionEditor'
import { useCanvasCreateMenu } from './useCanvasCreateMenu'
import { useCanvasIntentAnchors } from './useCanvasIntentAnchors'
import { useWorkflowCanvasRealtime } from './useWorkflowCanvasRealtime'
import { CANVAS_PORT_INTERACTION_KEY, type PortAnchorRect } from './port-interaction'
import { loadPinnedOutputs, persistPinnedOutputs } from './pinned-outputs'
import { classifyEdgeTone } from './edge-routing'
import { portTone } from '../nodes/node-summary'
import { isBoundaryKind, isFailedSourcePort, kindDef } from '../domain/node-policy'
import { nodeDimensionsFor, nodeOutPorts, resolvePositions } from '../mapping/graph-sync'
import type { PortConnectionTarget, PortRouteOption } from './PortConnectionPopover.vue'
import type { NodePortEdgeSummary } from '../panels/NodeConfigPanel.vue'
import WorkflowCanvasView from './WorkflowCanvasView.vue'

const props = defineProps<{ workflowId: string; workflowTitle?: string; workflowFolder?: string; runId?: string }>()
const emit = defineEmits<{ (e: 'back'): void; (e: 'open-workflow', id: string, title: string): void; (e: 'published', reference: {kind: 'flow'; id: string; version: number}): void }>()

const fetchedTitle = ref('')
const fetchedFolder = ref('')
const fetchedDraftChanges = ref(false)
const workflowTitle = computed(() => (props.workflowTitle || '').trim() || fetchedTitle.value)
const workflowFolder = computed(() => (props.workflowFolder || '').trim() || fetchedFolder.value)

const engine = new SyncEngine()
const rev = ref(0)
const loading = ref(true)
const error = ref('')
const overlayInvoker = shallowRef<HTMLElement | null>(null)
const overlayFallback = shallowRef<HTMLElement | null>(null)
let overlayFocusGeneration = 0

function rememberOverlayInvoker(fallback: HTMLElement | null = null) {
  overlayFocusGeneration += 1
  const root = rootEl.value?.getRootNode() as ShadowRoot | undefined
  overlayInvoker.value = root?.activeElement instanceof HTMLElement ? root.activeElement : null
  overlayFallback.value = fallback ?? rootEl.value?.querySelector<HTMLElement>(
    'button[aria-label="More workflow actions"]',
  ) ?? null
}

async function restoreOverlayFocusFallback() {
  const generation = overlayFocusGeneration
  const target = overlayInvoker.value
  const fallback = overlayFallback.value ?? rootEl.value?.querySelector<HTMLElement>(
    'button[aria-label="More workflow actions"]',
  ) ?? null
  await nextTick()
  const root = rootEl.value?.getRootNode() as ShadowRoot | undefined
  const restored = await restoreOverlayFocusAfterHide({
    root: root ?? null,
    target,
    fallback,
    isCurrent: () => generation === overlayFocusGeneration,
  })
  if (!restored) return
  overlayFocusGeneration += 1
  overlayInvoker.value = null
  overlayFallback.value = null
}

const flowNodes = shallowRef<ReturnType<typeof buildFlowData>['flowNodes']>([])
const flowEdges = shallowRef<ReturnType<typeof buildFlowData>['flowEdges']>([])
const publishIssues = ref<Map<string, string>>(new Map())

// Pinned test outputs (client draft persistence per workflowId).
const pinnedOutputs = ref<Record<string, unknown>>(loadPinnedOutputs(props.workflowId))
watch(() => props.workflowId, (id) => {
  pinnedOutputs.value = loadPinnedOutputs(id)
})
const pinnedOutputIds = computed(() => new Set(Object.keys(pinnedOutputs.value)))
function togglePinOutput(nodeId: string, value: unknown) {
  const next = { ...pinnedOutputs.value }
  if (nodeId in next && value === undefined) {
    delete next[nodeId]
  } else if (nodeId in next && value !== undefined && JSON.stringify(next[nodeId]) === JSON.stringify(value)) {
    delete next[nodeId]
  } else {
    next[nodeId] = value
  }
  pinnedOutputs.value = next
  persistPinnedOutputs(props.workflowId, next)
  rebuild()
}

// Interactive port popover + reactive node/edge hover spotlighting (decoupled from rebuild).
const hoveredNodeId = ref<string | null>(null)
const hoveredEdgeId = ref<string | null>(null)
const openPort = ref<{ nodeId: string; portId: string; rect: PortAnchorRect } | null>(null)
const activePortKey = computed(() => (openPort.value ? `${openPort.value.nodeId}:${openPort.value.portId}` : null))

function closePortPopover() {
  if (!openPort.value) return
  openPort.value = null
}

function onNodeHover(nodeId: string | null) {
  if (hoveredNodeId.value === nodeId) return
  hoveredNodeId.value = nodeId
}

function onEdgeHover(edgeId: string | null) {
  if (hoveredEdgeId.value === edgeId) return
  hoveredEdgeId.value = edgeId
}

function onEdgeMouseEnter(event: EdgeMouseEvent) {
  onEdgeHover(String(event.edge.id))
}

function onEdgeMouseLeave(event: EdgeMouseEvent) {
  if (hoveredEdgeId.value === String(event.edge.id)) onEdgeHover(null)
}

// Active drag alignment snap guides + live coordinate HUD.
const dragHudText = ref('')
const dragGuideScreen = ref<{ x: number | null; y: number | null }>({ x: null, y: null })

const layoutDir = computed(() => { rev.value; return engine.doc.direction })

const catalog = ref<CatalogItem[]>([])
const catalogErrors = ref<string[]>([])
const catalogLoading = ref(true)
const availableSteps = computed(() => {
  const unique = new Map<string, string>()
  for (const item of catalog.value) {
    const kind = String(item.kind)
    if (item.ref || kind === 'start' || kind === 'finish' || kind === 'error') continue
    if (!unique.has(kind)) unique.set(kind, item.title)
  }
  return [...unique].map(([kind, title]) => ({ kind, title }))
})

const runState = ref<RunState>(idleRunState())
const notice = ref('')
const toast = useToast()
const confirm = useConfirm()
watch(notice, (message) => {
  if (!message) return
  toast.add({ severity: 'success', summary: 'Workflow updated', detail: message, life: 5000 })
  notice.value = ''
})

const viewingRun = ref<RunRow | null>(null)
const viewingNodeHeaders = ref<RunNodeHeader[]>([])

const {
  panelOpen,
  paletteOpen,
  historyOpen,
  addTriggerOpen,
  shareOpen,
  shareHost,
} = useCanvasShell()

const {
  selectedNodeId,
  selectedEdgeId,
  selectedNoteId,
  selectedNode,
  selectedEdge,
  selectedNote,
  hasSelection,
  select,
  clearSelection,
  onNodeClick: authoringNodeClick,
  onEdgeClick: authoringEdgeClick,
  onPaneClick: authoringPaneClick,
  updateNode,
  updateEdge,
  updateNote,
  removeNodeById,
  removeSelectedNode,
  removeSelectedEdge,
  removeEdge,
  removeSelectedNote,
  deleteSelection,
} = useCanvasAuthoring({
  doc: () => engine.doc,
  revision: rev,
  readOnly: () => !!viewingRun.value,
  apply: (commands) => apply(commands),
  openInspector: () => { panelOpen.value = true },
  reportError: (message) => { error.value = message },
  getMultiSelectedIds: () => getSelectedNodes.value
    .filter((n) => n.type !== 'wfContainer')
    .map((n) => String(n.id)),
  confirmNodeRemoval: (node, accept) => {
    confirm.require({
      group: 'node-delete',
      header: 'Delete step?',
      message: `Delete “${humanTitle(node.title, node.ref)}” and its connections? You can undo this change.`,
      rejectLabel: 'Cancel',
      acceptProps: { severity: 'danger' },
      rejectProps: { severity: 'secondary', outlined: true },
      acceptLabel: 'Delete step',
      accept,
    })
  },
  confirmBatchNodeRemoval: (nodes, accept) => {
    confirm.require({
      group: 'node-delete',
      header: `Delete ${nodes.length} steps?`,
      message: `Delete ${nodes.length} selected steps and their connections? You can undo this change.`,
      rejectLabel: 'Cancel',
      acceptProps: { severity: 'danger' },
      rejectProps: { severity: 'secondary', outlined: true },
      acceptLabel: `Delete ${nodes.length} steps`,
      accept,
    })
  },
})

function onNodeClick(event: Parameters<typeof authoringNodeClick>[0]) {
  closePortPopover()
  closeNodeMenu()
  authoringNodeClick(event)
}
function onEdgeClick(event: Parameters<typeof authoringEdgeClick>[0]) {
  closePortPopover()
  closeNodeMenu()
  authoringEdgeClick(event)
}
function onPaneClick() {
  closePortPopover()
  closeNodeMenu()
  authoringPaneClick()
}

function onPortClick(nodeId: string, portId: string, rect: PortAnchorRect) {
  const key = `${nodeId}:${portId}`
  if (activePortKey.value === key) {
    closePortPopover()
    return
  }
  if (engine.doc.nodes[nodeId]) select('node', nodeId)
  openPort.value = { nodeId, portId, rect }
}

const isCanvasReadOnly = computed(() => !!viewingRun.value)
let openEdgeInsertHandler: (edgeId: string, point: { x: number; y: number }) => void = () => {}

provide(CANVAS_PORT_INTERACTION_KEY, {
  activePortKey,
  hoveredNodeId,
  hoveredEdgeId,
  readOnly: isCanvasReadOnly,
  onPortClick,
  onNodeHover,
  onEdgeHover,
  onEdgeInsert: (edgeId, point) => openEdgeInsertHandler(edgeId, point),
  onOpenAnswerRoute: (route) => { if (route) host.navigate(route) },
})

const {
  publishBusy, publishedVersion, exportBusy,
  loadPublishedState, exportDefinition, definitionEditSeq, doPublish,
} = useCanvasPublishing({
  engine,
  workflowId: props.workflowId,
  revision: rev,
  error,
  notice,
  historyOpen,
  publishIssues,
  rebuild,
  select,
  requireSavedEdits,
  published: (version) => emit('published', {kind: 'flow', id: props.workflowId, version}),
})

const nodeTypes = { wfNode: markRaw(WorkflowNode), wfNote: markRaw(NoteNode), wfFrame: markRaw(FrameNode), wfContainer: markRaw(ContainerNode) } as unknown as NodeTypesObject
const edgeTypes = { 'mapping-completeness': markRaw(MappingCompletenessEdge) } as unknown as EdgeTypesObject
const flowId = `wf-${props.workflowId}`
const { fitView, screenToFlowCoordinate, getViewport, onNodesInitialized, findNode, getNodes, getSelectedNodes, addSelectedNodes } = useVueFlow(flowId)
const viewportRev = ref(0)
function onViewportMove() {
  viewportRev.value++
  if (!openPort.value) return
  // Re-anchor the open port popover smoothly if the canvas auto-fits after inspector open,
  // instead of closing it out from under the user.
  const root = rootEl.value
  const open = openPort.value
  const pill = root?.querySelector<HTMLElement>(
    `[data-id="${CSS.escape(open.nodeId)}"] [data-port-id="${CSS.escape(open.portId)}"]`,
  )
  if (!pill) return
  const r = pill.getBoundingClientRect()
  if (r.width > 0 && r.height > 0) {
    openPort.value = {
      ...open,
      rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height },
    }
  }
}
let didInitialFit = false
onNodesInitialized(() => {
  if (didInitialFit || loading.value) return
  didInitialFit = true
  nextTick(() => fitView(canvasFitOptions()))
})

const inspector = useCanvasInspectorState({
  engine,
  revision: rev,
  selectedNode,
  selectedEdge,
  runState,
  viewingRun,
  error,
  loading,
  panelOpen,
  select,
})
const {
  selectedEdgeUpstream, selectedEdgeDownstream, selectedEdgeSourceTitle, selectedEdgeTargetTitle,
  selectedNodeUpstream, selectedCombineConflict, selectedRunStatus,
  failedNode, failedNodeTitle, failedReason, errorView, openFailedDetails,
  countLabel, canUndo, canRedo, isEmpty,
} = inspector

// Connected ports summary + pinned output bindings for the selected node in NodeConfigPanel.
const selectedNodeOutEdges = computed<NodePortEdgeSummary[]>(() => {
  void rev.value
  const node = selectedNode.value
  if (!node) return []
  const outPorts = nodeOutPorts(node)
  return Object.values(engine.doc.edges)
    .filter((edge) => edge.source_id === node.id)
    .map((edge) => {
      const target = engine.doc.nodes[edge.target_id]
      const portId = edge.source_port || ''
      const portLabel = isFailedSourcePort(portId)
        ? 'Failed'
        : (outPorts.find((p) => p.id === portId)?.label || (node.kind === 'start' ? 'Start' : 'Result'))
      return {
        edgeId: edge.id,
        portId,
        portLabel,
        targetId: edge.target_id,
        targetTitle: target ? humanTitle(target.title, target.ref) : edge.target_id,
        tone: classifyEdgeTone(edge.source_port, target?.kind),
      }
    })
})

const selectedNodeHasPinnedOutput = computed(() => !!selectedNode.value && selectedNode.value.id in pinnedOutputs.value)
const selectedNodePinnedOutput = computed(() => (selectedNode.value ? pinnedOutputs.value[selectedNode.value.id] : undefined))
const selectedNodeUpstreamSource = computed(() => {
  void rev.value
  const node = selectedNode.value
  if (!node) return null
  const incoming = Object.values(engine.doc.edges).filter((e) => e.target_id === node.id)
  if (!incoming.length) return null
  return engine.doc.nodes[incoming[0].source_id] || null
})
const selectedNodeUpstreamTitle = computed(() => {
  const src = selectedNodeUpstreamSource.value
  return src ? humanTitle(src.title, src.ref) : ''
})
const selectedNodeUpstreamPinnedOutput = computed(() => {
  const src = selectedNodeUpstreamSource.value
  return src && src.id in pinnedOutputs.value ? pinnedOutputs.value[src.id] : undefined
})

// PortConnectionPopover computed view model (open whitespace anchored beside clicked port).
const portPopoverModel = computed(() => {
  void rev.value
  void viewportRev.value
  const open = openPort.value
  if (!open) return null
  const node = engine.doc.nodes[open.nodeId]
  if (!node) return null
  const canvasRect = canvasEl.value?.getBoundingClientRect()
  const outPorts = nodeOutPorts(node)
  const portLabel = isFailedSourcePort(open.portId)
    ? 'Failed'
    : (outPorts.find((p) => p.id === open.portId)?.label || (node.kind === 'start' ? 'Start' : 'Result'))
  const tone = portTone(open.portId, node.kind === 'start' ? 'start' : undefined)

  const connections: PortConnectionTarget[] = Object.values(engine.doc.edges)
    .filter((edge) => edge.source_id === open.nodeId && (edge.source_port || '') === open.portId)
    .map((edge) => {
      const target = engine.doc.nodes[edge.target_id]
      return {
        edgeId: edge.id,
        targetId: edge.target_id,
        targetTitle: target ? humanTitle(target.title, target.ref) : edge.target_id,
        mappingSummary: edge.transform
          ? edge.transform
          : isFailedSourcePort(open.portId)
            ? 'code, message → error'
            : 'Pass-through',
      }
    })

  const existingTargets = new Set(connections.map((c) => c.targetId))
  const routeTargets: PortRouteOption[] = Object.values(engine.doc.nodes)
    .filter((candidate) => candidate.id !== open.nodeId && candidate.kind !== 'start' && !existingTargets.has(candidate.id))
    .sort((a, b) => {
      const aScore = isFailedSourcePort(open.portId) ? (a.kind === 'error' ? 0 : a.kind === 'finish' ? 1 : 2) : (a.kind === 'finish' ? 0 : a.kind === 'error' ? 2 : 1)
      const bScore = isFailedSourcePort(open.portId) ? (b.kind === 'error' ? 0 : b.kind === 'finish' ? 1 : 2) : (b.kind === 'finish' ? 0 : b.kind === 'error' ? 2 : 1)
      return aScore - bScore
    })
    .map((candidate) => ({
      nodeId: candidate.id,
      title: humanTitle(candidate.title, candidate.ref),
      kind: candidate.kind,
      icon: candidate.icon || kindDef(candidate.kind, candidate.ref).icon,
    }))

  const quickSteps = catalog.value
    .filter((item) => item.kind !== 'start' && item.kind !== 'finish' && item.kind !== 'error')

  const popW = 260
  const popH = 260
  // Anchor cleanly in open canvas whitespace to the right of the port (or left if near right edge).
  const relLeft = canvasRect ? open.rect.right - canvasRect.left + 20 : open.rect.right + 20
  const relTop = canvasRect ? open.rect.top - canvasRect.top - 42 : open.rect.top - 42
  const maxW = canvasRect ? canvasRect.width : window.innerWidth
  const maxH = canvasRect ? canvasRect.height : window.innerHeight
  let left = relLeft
  let caretSide: 'left' | 'right' = 'left'
  if (left + popW > maxW - 14) {
    left = Math.max(12, (canvasRect ? open.rect.left - canvasRect.left : open.rect.left) - popW - 20)
    caretSide = 'right'
  }
  const top = Math.max(12, Math.min(maxH - popH - 14, relTop))

  return {
    nodeId: open.nodeId,
    portId: open.portId,
    portLabel,
    tone,
    connections,
    routeTargets,
    quickSteps,
    left,
    top,
    caretSide,
  }
})

function portJumpToNode(targetId: string) {
  closePortPopover()
  if (engine.doc.nodes[targetId]) select('node', targetId)
}

function portEditEdge(edgeId: string) {
  closePortPopover()
  if (engine.doc.edges[edgeId]) select('edge', edgeId)
}

function portDisconnectEdge(edgeId: string) {
  removeEdge(edgeId)
  rebuild()
}

function portConnectExisting(targetId: string) {
  const open = openPort.value
  if (!open) return
  const sourceNode = engine.doc.nodes[open.nodeId]
  const outPorts = sourceNode ? nodeOutPorts(sourceNode) : []
  const named = outPorts.length > 1 || (outPorts[0]?.id ?? '') !== ''
  const sourceHandle = open.portId || (named ? outPorts[0]?.id : (layoutDir.value === 'LR' ? 'out-right' : 'out-bottom'))
  connectFromDrag({
    source: open.nodeId,
    sourceHandle: sourceHandle || null,
    target: targetId,
    targetHandle: null,
  } as Connection)
  closePortPopover()
}

function portInsertStep(item: CatalogItem, edgeId?: string) {
  const open = openPort.value
  if (!open) return
  const positions = resolvePositions(engine.doc, layoutDir.value)
  const srcPos = positions[open.nodeId] || { x: 120, y: 120 }
  if (edgeId && engine.doc.edges[edgeId]) {
    const edge = engine.doc.edges[edgeId]
    const tgtPos = positions[edge.target_id] || { x: srcPos.x, y: srcPos.y + 160 }
    const mid = { x: Math.round((srcPos.x + tgtPos.x) / 2), y: Math.round((srcPos.y + tgtPos.y) / 2) }
    placeItem(item, mid, { edge: edgeId })
  } else {
    const at = { x: srcPos.x + (isFailedSourcePort(open.portId) ? 280 : 0), y: srcPos.y + 140 }
    const newId = placeItem(item, at)
    const sourceNode = engine.doc.nodes[open.nodeId]
    const outPorts = sourceNode ? nodeOutPorts(sourceNode) : []
    const named = outPorts.length > 1 || (outPorts[0]?.id ?? '') !== ''
    const sourceHandle = open.portId || (named ? outPorts[0]?.id : (layoutDir.value === 'LR' ? 'out-right' : 'out-bottom'))
    connectFromDrag({
      source: open.nodeId,
      sourceHandle: sourceHandle || null,
      target: newId,
      targetHandle: null,
    } as Connection)
  }
  closePortPopover()
}

function rebuild(refit = false) {
  hydrateNodeContracts(engine.doc.nodes, catalog.value)
  const showOverlay = runState.value.active || !!viewingRun.value
  const built = buildFlowData(
    engine.doc,
    showOverlay ? runState.value : undefined,
    layoutDir.value,
    publishIssues.value,
    !!viewingRun.value,
    {
      pinnedOutputIds: pinnedOutputIds.value,
    },
  )
  pruneIntent(new Set(built.flowEdges.map((e) => String(e.id))))
  decorateEdges(built.flowEdges)
  flowNodes.value = built.flowNodes
  flowEdges.value = built.flowEdges
  rev.value++
  if (refit) nextTick(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    try { fitView(canvasFitOptions()) } catch { /* no-op */ }
  })))
}

let loadInFlight: Promise<void> | null = null
let readAgain = false
let refitDue = false
let journal: WorkflowEditJournal | null = null
let writerKey = ''
const documentReady = ref(false)

async function readDocument() {
  try {
    if (!journal) {
      const me = await get('/api/v1/user/me')
      const user = asRecord(me.user)
      const owner = String(user.id || user.email || '')
      if (!owner) throw new Error('Unable to identify the Workflow editor session.')
      writerKey = `${owner}:${props.workflowId}`
      await finishPreviousWorkflowWriter(writerKey)
      journal = new WorkflowEditJournal(owner, props.workflowId, localStorage)
    }
    const state = await getState(props.workflowId)
    engine.reset(state)
    if (!documentReady.value) {
      const pending = journal.read(engine.doc)
      journal.write(pending)
      documentReady.value = true
      registerWorkflowWriter(writerKey, saveEdits)
      for (const commands of pending) void saveEdits(commands)
    }
    publishIssues.value = new Map()
    error.value = ''
    rebuild(refitDue)
    refitDue = false
  } catch (e) {
    error.value = humanError(e, 'Couldn’t load this Workflow.')
  }
}

function load(refit = false): Promise<void> {
  refitDue ||= refit
  if (loadInFlight) {
    readAgain = true
    return loadInFlight
  }
  loadInFlight = (async () => {
    loading.value = true
    do {
      readAgain = false
      await readDocument()
    } while (readAgain)
    loading.value = false
    loadInFlight = null
  })()
  return loadInFlight
}

async function loadWorkflowIdentity() {
  try {
    const rows = await listWorkflows()
    const match = rows.find((r) => r.id === props.workflowId)
    if (!match) return
    if (match.title) fetchedTitle.value = match.title
    if (match.breadcrumb || match.parent_name) fetchedFolder.value = match.breadcrumb || match.parent_name || ''
    fetchedDraftChanges.value = match.has_draft_changes === true
  } catch {
    // Non-blocking enrichment: canvas stays fully functional if list lookup fails.
  }
}
onMounted(() => { void loadWorkflowIdentity() })

let saveFailure = ''
const saveEdits = workflowEdits({
  checkpoint: commands => {
    if (!journal) throw new Error('Workflow edits are not ready to save.')
    journal.write(commands)
  },
  engine,
  request: async (commands) => {
    const result = await applyCommands(props.workflowId, commands)
    error.value = ''
    return result
  },
  rebuild,
  recover: async (cause) => {
    saveFailure = humanError(cause, 'Couldn’t save the change.')
    await load()
    error.value = saveFailure
  },
})

useWorkflowEditLifecycle(saveEdits, () => writerKey)

// The server runs, publishes and restores what it has stored.
async function requireSavedEdits(): Promise<void> {
  if (!await saveEdits.flush()) throw new Error(saveFailure)
}

async function leaveCanvas(action: () => void) {
  if (await saveEdits.flush()) action()
}

async function apply(cmds: C.Command[], refit = false): Promise<boolean> {
  if (viewingRun.value) { error.value = 'Exit run view to edit this Workflow.'; return false }
  if (!cmds.length) return false
  if (!documentReady.value) { error.value = 'Wait for Workflow edits to finish loading.'; return false }
  try {
    return await saveEdits(cmds, refit)
  } catch (cause) {
    error.value = humanError(cause, 'Couldn’t preserve the pending change.')
    return false
  }
}

async function runHistory(action: 'undo' | 'redo') {
  if (viewingRun.value) return
  if (action === 'undo' && !engine.doc.canUndo) return
  if (action === 'redo' && !engine.doc.canRedo) return
  try {
    if (!await saveEdits.flush()) return
    engine.applyResponse(await (action === 'undo' ? undo : redo)(props.workflowId))
    rebuild()
    await load()
  } catch (e) {
    error.value = humanError(e, action === 'undo' ? 'Nothing to undo.' : 'Nothing to redo.')
  }
}

let prepareCanvasAction = async (): Promise<boolean> => false

const { canvasEl, placeItem, placeNote, placeFrame, onDrop, onDragOver } = useCanvasPlacement({
  engine, layoutDir, apply, select, catalog, getViewport, screenToFlowCoordinate,
})

const { onNodeDragStop: commitNodeDragStop, runAutoLayout, toggleDir, fit } = useCanvasLayoutActions({
  engine,
  layoutDir,
  viewingRun,
  canvasEl,
  apply,
  prepareCanvasAction: () => prepareCanvasAction(),
  fitView,
  canvasFitOptions,
})

let dragSnapCache: DragSnapBox[] | null = null

function onNodeDragStart(event: NodeDragEvent) {
  closePortPopover()
  closeNodeMenu()
  const draggedNodes = event.nodes?.length ? event.nodes : (event.node ? [event.node] : [])
  const exclude = new Set(draggedNodes.map((n) => String(n.id)))
  dragSnapCache = buildDragSnapCache(engine.doc, layoutDir.value, exclude)
}

function onNodeDrag(event: NodeDragEvent) {
  const dragged = event.node
  if (!dragged) return
  closePortPopover()
  const id = String(dragged.id)
  const docNode = engine.doc.nodes[id]
  const title = docNode ? humanTitle(docNode.title, docNode.ref) : id
  const x = Math.round(dragged.position.x)
  const y = Math.round(dragged.position.y)
  dragHudText.value = `Dragging “${title}” · x: ${x}, y: ${y}`

  if (!dragSnapCache) {
    dragSnapCache = buildDragSnapCache(engine.doc, layoutDir.value, new Set([id]))
  }
  const dims = docNode ? nodeDimensionsFor(docNode) : { width: 268, height: 96 }
  dragGuideScreen.value = findSnapGuides(id, dragged.position, dims, getViewport(), dragSnapCache)
}

function onNodeDragStop(event: NodeDragEvent) {
  dragSnapCache = null
  dragHudText.value = ''
  dragGuideScreen.value = { x: null, y: null }
  commitNodeDragStop(event)
}

function canvasFitOptions(duration = 250) {
  const width = canvasEl.value?.getBoundingClientRect().width || 0
  const uiScale = typeof document === 'undefined'
    ? 1
    : Number.parseFloat(getComputedStyle(document.documentElement).zoom || '1') || 1
  return readableFitOptions(duration, width > 0 && width <= 640 ? 0.04 : 0.14, uiScale)
}

const {
  connectStatus, connectMessage, connectXY, connectLineStyle, isValidConnection,
  onConnect: connectFromDrag, onEdgeUpdate, onConnectEnd: settleConnectHint, onCanvasMouseMove,
  pendingEdge, autoMapped, intentRev, dismissPending, acceptPending, openPendingMapper,
  dismissAutoMapped, openAutoMapped, clearIntentOverlays, pruneIntent, decorateEdges,
} = useCanvasConnect({
  engine, apply, select, layoutDir, viewingRun,
})

const {
  connectionsOpen, connectionSources, connectionTargets, connectionEdges, connectionTargetHandle,
  openConnections, closeConnections, createConnection,
} = useCanvasConnectionEditor({
  engine,
  revision: rev,
  layoutDir,
  clearIntentOverlays,
  rememberOverlayInvoker,
  restoreOverlayFocusFallback,
  onConnect: connectFromDrag,
})

const {
  pendingOverlaySize, autoOverlaySizes, pendingAnchor, autoMapAnchored, connectHintPosition,
  measurePending, measureAuto,
} = useCanvasIntentAnchors({
  engine,
  flowNodes,
  canvasEl,
  findNode,
  getViewport,
  revision: rev,
  viewportRevision: viewportRev,
  intentRevision: intentRev,
  pendingEdge,
  autoMapped,
  connectXY,
  rebuild,
})

const {
  latestRun,
  runsOpen, runRows, runsLoading, runsError,
  simOpen, simBusy, simInput, simInputKey, simError, simInputValid,
  startInputSchema, startHasFields, canRunSimulate,
  stopRun, seedLatestRun, toggleRuns: toggleRunsPanel, viewRun, openRun, openSim: openRunDialog, closeSim, rerunSameInput, onSimInput, onSimValid, runSimulate,
} = useCanvasRun({
  engine, workflowId: props.workflowId, rev, runState, viewingRun, viewingNodeHeaders, rebuild, clearSelection, error, panelOpen, historyOpen, requireSavedEdits,
})

onMounted(() => { void seedLatestRun() })

// Edit-mode Input/Output tab hydration from the latest run's real recorded step data.
const latestNodeIO = ref<Record<string, { input?: unknown; output?: unknown }>>({})
let latestNodeIORead = 0
let latestNodeIOShown = 0

watch([() => props.workflowId, () => latestRun.value?.run_id], () => { latestNodeIO.value = {} })

// The selected step's data is read when the step changes and with every read of the run. An
// answer older than the one shown, or of another workflow or run, changes nothing.
watch([() => selectedNode.value?.id, latestRun, () => !!viewingRun.value] as const, async ([nodeId, run, isViewing]) => {
  const runId = run?.run_id
  if (!nodeId || !runId || isViewing) return
  const workflowId = props.workflowId
  const read = ++latestNodeIORead
  const key = `${runId}:${nodeId}`
  try {
    const rows = await getRunNodeData(workflowId, runId, nodeId)
    if (read < latestNodeIOShown || workflowId !== props.workflowId || runId !== latestRun.value?.run_id) return
    latestNodeIOShown = read
    const inspected = buildNodeInspection(rows)
    latestNodeIO.value = {
      ...latestNodeIO.value,
      [key]: { input: inspected.input ?? undefined, output: inspected.output ?? undefined },
    }
  } catch {
    // Keep Input/Output tabs quiet if step data isn't retained or fetch fails.
  }
}, { immediate: true })

const selectedNodeLatestInput = computed(() => {
  const node = selectedNode.value
  const runId = latestRun.value?.run_id
  if (!node || !runId) return undefined
  return latestNodeIO.value[`${runId}:${node.id}`]?.input
})

const selectedNodeLatestOutput = computed(() => {
  const node = selectedNode.value
  const run = latestRun.value
  if (!node || !run) return undefined
  const cached = latestNodeIO.value[`${run.run_id}:${node.id}`]?.output
  if (cached !== undefined) return cached
  return node.kind === 'finish' ? run.output : undefined
})

const selectedRunAnswerRoute = computed(() => (
  selectedNode.value ? runState.value.answerRoute?.[selectedNode.value.id] : undefined
))

function focusNode(nodeId: string) {
  if (!engine.doc.nodes[nodeId]) return
  select('node', nodeId)
  void nextTick(() => {
    try { fitView({ nodes: [nodeId], padding: 0.4, duration: 220, maxZoom: 1.2 }) } catch { /* no-op */ }
  })
}

// Clipboard & duplicate ergonomics (Cmd+C, Cmd+V, Cmd+D, node context menu).
const clipboardSnapshot = ref<ClipboardSnapshot | null>(null)
let pasteOffsetCount = 0

function activeSelectionBuckets(explicitNodeId?: string): { nodeIds: string[]; noteIds: string[] } {
  if (explicitNodeId) {
    return engine.doc.nodes[explicitNodeId]
      ? { nodeIds: [explicitNodeId], noteIds: [] }
      : engine.doc.notes[explicitNodeId]
        ? { nodeIds: [], noteIds: [explicitNodeId] }
        : { nodeIds: [], noteIds: [] }
  }
  const multi = getSelectedNodes.value
    .filter((n) => n.type !== 'wfContainer')
    .map((n) => String(n.id))
  const ids = multi.length ? multi : [selectedNodeId.value, selectedNoteId.value].filter((v): v is string => !!v)
  const nodeIds = ids.filter((id) => id in engine.doc.nodes)
  const noteIds = ids.filter((id) => id in engine.doc.notes)
  return { nodeIds, noteIds }
}

function copySelection(explicitNodeId?: string) {
  if (viewingRun.value) return
  const { nodeIds, noteIds } = activeSelectionBuckets(explicitNodeId)
  const snap = copySelectionSnapshot(engine.doc, layoutDir.value, nodeIds, noteIds)
  if (!snap) return
  clipboardSnapshot.value = snap
  pasteOffsetCount = 0
}

async function pasteSelection() {
  if (viewingRun.value || !clipboardSnapshot.value) return
  pasteOffsetCount += 1
  await applyPastedResult(
    buildPasteCommands(clipboardSnapshot.value, pasteOffsetCount),
    apply,
    select,
    (cause) => { error.value = humanError(cause, 'Couldn’t paste the selection.') },
  )
}

async function duplicateSelection(explicitNodeId?: string) {
  if (viewingRun.value) return
  const { nodeIds, noteIds } = activeSelectionBuckets(explicitNodeId)
  const result = buildDuplicateCommands(engine.doc, layoutDir.value, nodeIds, noteIds)
  if (!result) return
  await applyPastedResult(
    result,
    apply,
    select,
    (cause) => { error.value = humanError(cause, 'Couldn’t duplicate the selection.') },
  )
}

function selectAllNodes() {
  const selectable = getNodes.value.filter((n) => n.selectable !== false)
  if (!selectable.length) return
  addSelectedNodes(selectable)
}

const {
  openShare, toggleHistory, closeHistory, openAddTrigger, closeAddTrigger,
  openSim, closeRunDialog, toggleRuns, closeRuns,
} = useCanvasOverlayActions({
  workflowId: props.workflowId,
  shareOpen,
  shareHost,
  historyOpen,
  addTriggerOpen,
  runsOpen,
  simOpen,
  publishedVersion,
  error,
  clearIntentOverlays,
  rememberOverlayInvoker,
  restoreOverlayFocusFallback,
  openRunDialog,
  closeSim,
  toggleRunsPanel,
})
const publishedRunOpen = ref(false)
function openPublishedRun(invoker: HTMLElement | null = null) {
  if (!publishedVersion.value || viewingRun.value) return
  clearIntentOverlays(); rememberOverlayInvoker(invoker)
  publishedRunOpen.value = true
  historyOpen.value = false; runsOpen.value = false; simOpen.value = false; addTriggerOpen.value = false
}
function closePublishedRun() { publishedRunOpen.value = false; void restoreOverlayFocusFallback() }

let dismissCanvasMenus: () => boolean = () => false

const { rootEl, spacePanning, onKeyDown, focusPaletteSearch } = useCanvasKeyboard({
  deleteSelection, runHistory, paletteOpen, hasSelection, clearSelection,
  dismissOpenMenu: () => dismissCanvasMenus(),
  leaveInspectorLevel: () => leaveInspectorLevel(),
  copySelection: () => copySelection(),
  pasteSelection: () => { void pasteSelection() },
  duplicateSelection: () => { void duplicateSelection() },
  selectAll: selectAllNodes,
  runWorkflow: () => { if (!viewingRun.value) openSim() },
  fit: () => fit(),
  zoomSelection: () => {
    const ids = getSelectedNodes.value.map(n => n.id)
    if (ids.length) void fitView({ nodes: ids, padding: 0.4, duration: 200, maxZoom: 1.2 })
  },
})

const {
  paneMenu, nodeMenu, paneMenuEl, nodeMenuEl, openPaneMenu, onPaneContextMenu, onNodeContextMenu,
  closePaneMenu, closeNodeMenu, onMenuKeyDown, menuAddStep, menuAddNote, menuAddFrame,
  dropPicker, openEdgeInsertPicker, onConnectStart, onConnect,
  onConnectEnd, closeDropPicker, dropPickerPick,
} = useCanvasCreateMenu({
  viewingRun,
  catalog,
  paletteOpen,
  screenToFlowCoordinate,
  placeItem,
  placeNote,
  placeFrame,
  focusPaletteSearch,
  onConnect: connectFromDrag,
  settleConnectHint,
  onSelectNode: (nodeId) => { if (engine.doc.nodes[nodeId]) select('node', nodeId) },
})

dismissCanvasMenus = () => {
  if (nodeMenu.value) { closeNodeMenu(); return true }
  if (paneMenu.value) { closePaneMenu(); return true }
  if (dropPicker.value) { closeDropPicker(); return true }
  return false
}

openEdgeInsertHandler = openEdgeInsertPicker

const nodeMenuNode = computed(() => {
  void rev.value
  return nodeMenu.value ? engine.doc.nodes[nodeMenu.value.nodeId] || null : null
})
const nodeMenuLocked = computed(() => {
  const node = nodeMenuNode.value
  return !node || isBoundaryKind(node.kind) || node.pinned === true || !!node.boundary
})
function nodeMenuCopy() {
  const id = nodeMenu.value?.nodeId
  closeNodeMenu()
  if (id) copySelection(id)
}
function nodeMenuDuplicate() {
  const id = nodeMenu.value?.nodeId
  closeNodeMenu()
  if (id) duplicateSelection(id)
}
function nodeMenuDelete() {
  const id = nodeMenu.value?.nodeId
  closeNodeMenu()
  if (id) removeNodeById(id)
}

const responsiveRails = useResponsiveRails({
  rootEl, panelOpen, paletteOpen, hasSelection, viewingRun, clearSelection,
  reframe: () => {
    try { fitView(canvasFitOptions(180)) } catch { /* inert before VueFlow mounts */ }
  },
})
const { narrow: narrowEditor, inspectorVisible, togglePalette, openInspector, closeInspector, leaveInspectorLevel } = responsiveRails
prepareCanvasAction = responsiveRails.prepareCanvasAction

function showSuggestedNode(kind: string) {
  const item = catalog.value.find((candidate) => !candidate.ref && String(candidate.kind) === kind)
  dismissPending()
  paletteOpen.value = true
  notice.value = item ? `Suggested step: ${item.title}. Choose it from the palette.` : 'Choose the suggested step from the palette.'
}

// A route that names a run (Open run in a chat) shows that run once the canvas has loaded.
let shownRunId = ''
watch(loading, (busy) => {
  const runId = props.runId || ''
  if (busy || !runId || runId === shownRunId || error.value) return
  shownRunId = runId
  void openRun(runId)
})

useWorkflowCanvasRealtime({
  workflowId: props.workflowId,
  engine,
  catalog,
  catalogErrors,
  catalogLoading,
  load,
  loadPublishedState,
  rebuild,
})

const viewModel = proxyRefs({
  rootEl, canvasEl, shareHost,
  workflowTitle, workflowFolder, hasDraftChanges: fetchedDraftChanges,
  runState, viewingRun, onKeyDown,
  paletteOpen, countLabel, canUndo, canRedo, layoutDir, runsOpen, simBusy,
  publishedVersion, exportBusy, historyOpen, publishBusy, publishedRunOpen, openPublishedRun, closePublishedRun,
  togglePalette, runHistory, fit, runAutoLayout, toggleDir, openConnections,
  toggleRuns, openAddTrigger, openShare, openSim, exportDefinition, toggleHistory, doPublish,
  connectionsOpen, connectionSources, connectionTargets, connectionEdges, connectionTargetHandle,
  removeEdge, closeConnections, createConnection,
  runRows, runsLoading, runsError, viewRun, closeRuns,
  simOpen, startInputSchema, simInput, simInputKey, startHasFields, simInputValid, simError,
  canRunSimulate, closeRunDialog, runSimulate, onSimInput, onSimValid,
  definitionEditSeq, requireSavedEdits, closeHistory, addTriggerOpen, closeAddTrigger, shareOpen,
  dropPicker, catalog, dropPickerPick, closeDropPicker,
  paneMenu, paneMenuEl, closePaneMenu, onMenuKeyDown, menuAddStep, menuAddNote, menuAddFrame,
  nodeMenu, nodeMenuEl, nodeMenuLocked, closeNodeMenu, nodeMenuCopy, nodeMenuDuplicate, nodeMenuDelete,
  stopRun, spacePanning,
  error, errorView, catalogLoading, catalogErrors, placeItem, placeNote, placeFrame,
  onDrop, onDragOver, onCanvasMouseMove, flowId, flowNodes, flowEdges, nodeTypes,
  edgeTypes, connectLineStyle, isValidConnection, onNodeClick, onEdgeClick, onPaneClick,
  onPaneContextMenu, onNodeContextMenu, onConnectStart, onConnect, onEdgeUpdate, onConnectEnd,
  onNodeDragStart, onNodeDrag, onNodeDragStop, onEdgeMouseEnter, onEdgeMouseLeave, onViewportMove, isEmpty, failedNode, failedNodeTitle, failedReason,
  openFailedDetails, connectStatus, connectHintPosition, connectMessage, autoMapAnchored,
  measureAuto, openAutoMapped, dismissAutoMapped, pendingEdge, pendingAnchor,
  availableSteps, pendingOverlaySize, measurePending, acceptPending, showSuggestedNode,
  openPendingMapper, dismissPending, loading, documentReady, panelOpen, hasSelection, openInspector,
  narrowEditor, inspectorVisible, closeInspector, leaveInspectorLevel, selectedNode, selectedRunStatus, selectedRunAnswerRoute,
  viewingNodeHeaders, clearSelection, rerunSameInput, focusNode, selectedEdge, selectedNote,
  selectedEdgeUpstream, selectedEdgeDownstream, selectedEdgeSourceTitle, selectedEdgeTargetTitle,
  selectedNodeUpstream, selectedCombineConflict, updateNode, removeSelectedNode,
  updateEdge, removeSelectedEdge, updateNote, removeSelectedNote,
  selectedNodeOutEdges, selectedNodeHasPinnedOutput, selectedNodePinnedOutput,
  selectedNodeUpstreamTitle, selectedNodeUpstreamPinnedOutput,
  selectedNodeLatestInput, selectedNodeLatestOutput, togglePinOutput, select,
  portPopoverModel, closePortPopover, portJumpToNode, portEditEdge, portDisconnectEdge,
  portConnectExisting, portInsertStep,
  dragHudText, dragGuideScreen,
})
</script>

<template>
  <WorkflowCanvasView
    :workflow-id="props.workflowId"
    :model="viewModel"
    @back="leaveCanvas(() => emit('back'))"
    @open-workflow="(id, title) => leaveCanvas(() => emit('open-workflow', id, title))"
  />
</template>
