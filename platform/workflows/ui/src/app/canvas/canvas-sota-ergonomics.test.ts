// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { computed, ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Connection } from '@vue-flow/core'
import { resolveAction } from './keymap'
import { useCanvasKeyboard } from './canvas-keyboard'
import { useCanvasAuthoring } from './use-canvas-authoring'
import { useCanvasCreateMenu } from './useCanvasCreateMenu'
import { planEdgeReconnect } from './canvas-connect'
import { CANVAS_PORT_INTERACTION_KEY } from './port-interaction'
import { runStateFromHeaders } from '../runs/run-overlay'
import { registerBlocks } from '../domain/node-policy'
import type { WfDoc, WfNode } from '../types'
import type { CatalogItem } from '../catalog/catalog'

const HERE = dirname(fileURLToPath(import.meta.url))
const read = (rel: string) => readFileSync(resolve(HERE, rel), 'utf8')

const navigateMock = vi.fn()
const apiGetMock = vi.fn()
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (...args: unknown[]) => apiGetMock(...args) },
  host: { navigate: (...args: unknown[]) => navigateMock(...args) },
  loadByTagName: vi.fn(async () => {}),
}))
vi.mock('@iconify/vue', () => ({ Icon: { props: ['icon'], template: '<i class="ic" :data-icon="icon" />' } }))
vi.mock('@vue-flow/core', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('@vue-flow/core')
  return {
    ...actual,
    Handle: { props: ['id', 'type', 'position'], template: '<span class="handle-stub" :data-id="id" />' },
    BaseEdge: { props: ['id', 'path'], template: '<path class="vue-flow__edge-path" :d="path" />' },
    EdgeLabelRenderer: { template: '<div class="edge-label-stub"><slot /></div>' },
    useVueFlow: () => ({ getViewport: () => ({ x: 0, y: 0, zoom: 1 }) }),
  }
})

const MappingCompletenessEdge = (await import('./MappingCompletenessEdge.vue')).default
const PortConnectionPopover = (await import('./PortConnectionPopover.vue')).default
const WorkflowNode = (await import('../nodes/WorkflowNode.vue')).default
const NodeConfigPanel = (await import('../panels/NodeConfigPanel.vue')).default
const RunTimeline = (await import('../runs/RunTimeline.vue')).default

function makeDoc(): WfDoc {
  return {
    nodes: {
      start: { id: 'start', kind: 'start', title: 'Start', pinned: true },
      a: { id: 'a', kind: 'block', title: 'Step A', ref: 'test:block.a' },
      b: { id: 'b', kind: 'block', title: 'Step B', ref: 'test:block.b' },
      c: { id: 'c', kind: 'block', title: 'Step C', ref: 'test:block.c' },
      review: { id: 'review', kind: 'block', title: 'Human Review', ref: 'test:block.review' },
      finish: { id: 'finish', kind: 'finish', title: 'Finish', pinned: true },
    },
    edges: {
      e1: { id: 'e1', source_id: 'a', target_id: 'b' },
    },
    notes: {
      n1: { id: 'n1', text: 'Note 1', kind: 'note' },
    },
    positions: {},
    viewport: null,
    direction: 'TB',
    params: {},
    labels: [],
    headSeq: 0,
    definitionEditSeq: 0,
    canUndo: false,
    canRedo: false,
  }
}

describe('P0-1 Performance & Smoothness', () => {
  it('decouples hover and port focus from rebuild() and caches drag bounding boxes on drag-start', () => {
    const canvasSrc = read('./WorkflowCanvas.vue')
    const viewSrc = read('./WorkflowCanvasView.vue')

    const hoverFn = canvasSrc.match(/function onNodeHover[\s\S]*?\n\}/)?.[0] || ''
    expect(hoverFn).toBeTruthy()
    expect(hoverFn).not.toContain('rebuild(')

    const portClickFn = canvasSrc.match(/function onPortClick[\s\S]*?\n\}/)?.[0] || ''
    expect(portClickFn).toBeTruthy()
    expect(portClickFn).not.toContain('rebuild(')

    const closePortFn = canvasSrc.match(/function closePortPopover[\s\S]*?\n\}/)?.[0] || ''
    expect(closePortFn).toBeTruthy()
    expect(closePortFn).not.toContain('rebuild(')

    const dragFn = canvasSrc.match(/function onNodeDrag\(event: NodeDragEvent\)[\s\S]*?\n\}/)?.[0] || ''
    expect(dragFn).toBeTruthy()
    expect(dragFn).not.toContain('resolvePositions(')
    expect(canvasSrc).toContain('function onNodeDragStart(')
    expect(canvasSrc).toContain('buildDragSnapCache(')

    expect(viewSrc).toContain(':only-render-visible-elements="true"')
    expect(viewSrc).toContain('@node-drag-start="model.onNodeDragStart"')
    expect(viewSrc).toContain(':edges-updatable="!model.viewingRun"')
    expect(viewSrc).toContain('@edge-update="model.onEdgeUpdate"')
  })

  it('spotlights edges reactively on hover without rebuilding and reveals mid-edge + insert button', async () => {
    const hoveredNodeId = ref<string | null>(null)
    const hoveredEdgeId = ref<string | null>(null)
    const activePortKey = ref<string | null>(null)
    const readOnly = ref(false)
    const onEdgeInsert = vi.fn()

    const wrapper = mount(MappingCompletenessEdge, {
      props: {
        id: 'e1',
        source: 'a',
        target: 'b',
        sourceX: 100,
        sourceY: 100,
        targetX: 100,
        targetY: 260,
        sourcePosition: 'bottom' as never,
        targetPosition: 'top' as never,
        data: { sourcePort: '', tone: 'ok' },
      } as never,
      global: {
        provide: {
          [CANVAS_PORT_INTERACTION_KEY as symbol]: {
            activePortKey,
            hoveredNodeId,
            hoveredEdgeId,
            readOnly,
            onPortClick: vi.fn(),
            onNodeHover: vi.fn(),
            onEdgeHover: (id: string | null) => { hoveredEdgeId.value = id },
            onEdgeInsert,
          },
        },
      },
    })

    // Hovering an unrelated node dims this edge reactively.
    hoveredNodeId.value = 'c'
    await flushPromises()
    expect(wrapper.find('g.wf-edge--dim').exists()).toBe(true)

    // Hovering source highlights this edge reactively.
    hoveredNodeId.value = 'a'
    await flushPromises()
    expect(wrapper.find('g.wf-edge--highlight').exists()).toBe(true)
    expect(wrapper.find('g.wf-edge--dim').exists()).toBe(false)

    // Hovering the edge reveals the subtle + insert button and emits onEdgeInsert on click.
    hoveredEdgeId.value = 'e1'
    await flushPromises()
    const btn = wrapper.get('button.wf-edge-insert-btn')
    expect(btn.classes()).toContain('is-visible')
    await btn.trigger('click')
    expect(onEdgeInsert).toHaveBeenCalledWith('e1', expect.objectContaining({ x: expect.any(Number), y: expect.any(Number) }))
    wrapper.unmount()
  })
})

describe('P0-2 Truthful Debugging, Duration Pills & Inbox Jump', () => {
  it('populates durationMs and awaiting answerRoute from node headers', () => {
    registerBlocks([{ id: 'test:block.review', label: 'Review', category: 'Human', waits: true }])
    const doc = makeDoc()
    const state = runStateFromHeaders(doc, [
      {
        engine_node_id: 'eng-a',
        def_node_id: 'a',
        type: 'block',
        status: 'completed',
        title: 'Step A',
        started_at: '2026-12-01T10:00:00.000Z',
        updated_at: '2026-12-01T10:00:00.142Z',
      },
      {
        engine_node_id: 'eng-rev',
        def_node_id: 'review',
        type: 'block',
        status: 'waiting',
        title: 'Human Review',
        answer_route: '/inbox/workflow-decision:df-1:sig-1',
      },
    ], 'running')

    expect(state.durationMs?.a).toBe(142)
    expect(state.node.review).toBe('awaiting')
    expect(state.answerRoute?.review).toBe('/inbox/workflow-decision:df-1:sig-1')
  })

  it('renders real latency pills and Answer in Inbox jump action on WorkflowNode', async () => {
    const onOpenAnswerRoute = vi.fn()
    const wrapper = mount(WorkflowNode, {
      props: {
        id: 'review',
        data: {
          id: 'review',
          kind: 'block',
          kindLabel: 'Block',
          title: 'Approve Discount',
          ref: 'kickside.inbox:block.review',
          icon: 'tabler:inbox',
          hueVar: '--wf-amber',
          runStatus: 'awaiting',
          awaitingLabel: 'Waiting for review',
          answerRoute: '/inbox/workflow-decision:df-1:sig-1',
          outPorts: [{ id: 'approve', label: 'Approve' }],
          failedPort: false,
          failedWired: false,
          pinned: false,
        },
      },
      global: {
        provide: {
          [CANVAS_PORT_INTERACTION_KEY as symbol]: {
            activePortKey: ref(null),
            hoveredNodeId: ref(null),
            hoveredEdgeId: ref(null),
            readOnly: ref(true),
            onPortClick: vi.fn(),
            onNodeHover: vi.fn(),
            onEdgeHover: vi.fn(),
            onEdgeInsert: vi.fn(),
            onOpenAnswerRoute,
          },
        },
      },
    })

    const btn = wrapper.get('button.wfn-await-action')
    expect(btn.text()).toContain('Answer in Inbox')
    await btn.trigger('click')
    expect(onOpenAnswerRoute).toHaveBeenCalledWith('/inbox/workflow-decision:df-1:sig-1')
    wrapper.unmount()

    const completed = mount(WorkflowNode, {
      props: {
        id: 'a',
        data: {
          id: 'a',
          kind: 'block',
          kindLabel: 'Block',
          title: 'Step A',
          ref: 'test:a',
          icon: 'tabler:bolt',
          hueVar: '--wf-blue',
          runStatus: 'completed',
          runDurationLabel: '142ms',
          outPorts: [{ id: '', label: 'Result' }],
          failedPort: false,
          failedWired: false,
          pinned: false,
        },
      },
    })
    expect(completed.text()).toContain('✓ 142ms')
    completed.unmount()
  })

  it('binds latestRunInput and latestRunOutput in WorkflowCanvasView and uses honest pin copy', () => {
    const viewSrc = read('./WorkflowCanvasView.vue')
    expect(viewSrc).toContain(':latest-run-input="model.selectedNodeLatestInput"')
    expect(viewSrc).toContain(':latest-run-output="model.selectedNodeLatestOutput"')
    expect(viewSrc).toContain(':answer-route="model.selectedRunAnswerRoute"')

    const nodePanelSrc = read('../panels/NodeConfigPanel.vue')
    expect(nodePanelSrc).not.toContain('without re-calling this step')
    expect(nodePanelSrc).toContain('Test runs still execute every step.')

    const runOutputSrc = read('../runs/RunNodeOutput.vue')
    expect(runOutputSrc).not.toContain('without re-running')
    expect(runOutputSrc).toContain('Answer in Inbox')
  })
})

describe('P0-3 Core Graph Ergonomics', () => {
  it('maps Copy, Paste, Duplicate, Select All, Run shortcuts and Space+drag pan', () => {
    expect(resolveAction({ key: 'c', metaKey: true })).toBe('copy')
    expect(resolveAction({ key: 'v', ctrlKey: true })).toBe('paste')
    expect(resolveAction({ key: 'd', metaKey: true })).toBe('duplicate')
    expect(resolveAction({ key: 'a', metaKey: true })).toBe('select-all')
    expect(resolveAction({ key: 'Enter', metaKey: true })).toBe('run')
    expect(resolveAction({ key: 'd', metaKey: true, target: { tagName: 'INPUT' } })).toBeNull()

    const copySelection = vi.fn()
    const pasteSelection = vi.fn()
    const duplicateSelection = vi.fn()
    const selectAll = vi.fn()
    const runWorkflow = vi.fn()
    const kb = useCanvasKeyboard({
      deleteSelection: vi.fn(),
      runHistory: vi.fn(),
      paletteOpen: ref(false),
      hasSelection: computed(() => false),
      clearSelection: vi.fn(),
      copySelection,
      pasteSelection,
      duplicateSelection,
      selectAll,
      runWorkflow,
    })

    const mkEvt = (key: string, extra: Record<string, unknown> = {}) => ({
      key,
      code: key === ' ' ? 'Space' : undefined,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      altKey: false,
      target: null,
      composedPath: () => [],
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      ...extra,
    } as unknown as KeyboardEvent)

    kb.onKeyDown(mkEvt(' '))
    expect(kb.spacePanning.value).toBe(true)
    kb.onKeyUp(mkEvt(' '))
    expect(kb.spacePanning.value).toBe(false)

    kb.onKeyDown(mkEvt('c', { metaKey: true }))
    kb.onKeyDown(mkEvt('v', { metaKey: true }))
    kb.onKeyDown(mkEvt('d', { metaKey: true }))
    kb.onKeyDown(mkEvt('a', { metaKey: true }))
    kb.onKeyDown(mkEvt('Enter', { metaKey: true }))
    expect(copySelection).toHaveBeenCalledOnce()
    expect(pasteSelection).toHaveBeenCalledOnce()
    expect(duplicateSelection).toHaveBeenCalledOnce()
    expect(selectAll).toHaveBeenCalledOnce()
    expect(runWorkflow).toHaveBeenCalledOnce()
  })

  it('batch-deletes ALL multi-selected non-boundary nodes and notes in one atomic apply', () => {
    const doc = makeDoc()
    const apply = vi.fn()
    const confirmBatch = vi.fn()
    const authoring = useCanvasAuthoring({
      doc: () => doc,
      revision: ref(0),
      readOnly: () => false,
      apply,
      openInspector: vi.fn(),
      reportError: vi.fn(),
      confirmNodeRemoval: vi.fn(),
      confirmBatchNodeRemoval: confirmBatch,
      getMultiSelectedIds: () => ['start', 'a', 'b', 'n1'],
    })

    authoring.deleteSelection()
    expect(confirmBatch).toHaveBeenCalledOnce()
    const [nodesToDelete, accept] = confirmBatch.mock.calls[0]
    expect(nodesToDelete.map((n: WfNode) => n.id)).toEqual(['a', 'b'])

    accept()
    expect(apply).toHaveBeenCalledWith([
      { type: 'node.remove', body: { id: 'a' } },
      { type: 'node.remove', body: { id: 'b' } },
      { type: 'note.remove', body: { id: 'n1' } },
    ])
  })

  it('opens node context menu on wfNode right-click and splices steps from edge insert picker', () => {
    const placeItem = vi.fn(() => 'new-step')
    const onSelectNode = vi.fn()
    const menu = useCanvasCreateMenu({
      viewingRun: ref(null),
      catalog: ref([]),
      paletteOpen: ref(false),
      screenToFlowCoordinate: (pt) => pt,
      placeItem,
      placeNote: vi.fn(),
      placeFrame: vi.fn(),
      focusPaletteSearch: vi.fn(),
      onConnect: vi.fn(),
      settleConnectHint: vi.fn(),
      onSelectNode,
    })

    const evt = new MouseEvent('contextmenu', { clientX: 220, clientY: 140 })
    menu.onNodeContextMenu({ event: evt, node: { id: 'a', type: 'wfNode' } })
    expect(menu.nodeMenu.value).toEqual({ x: 220, y: 140, nodeId: 'a' })
    expect(onSelectNode).toHaveBeenCalledWith('a')

    menu.openEdgeInsertPicker('e1', { x: 300, y: 200 })
    const item: CatalogItem = { paletteId: 'branch', kind: 'branch', title: 'Condition', subtitle: '', icon: 'tabler:git-branch', category: 'Logic' }
    menu.dropPickerPick(item)
    expect(placeItem).toHaveBeenCalledWith(item, { x: 300, y: 200 }, { edge: 'e1' })
  })

  it('reconnects an edge endpoint atomically while rejecting self-loops and no-ops', () => {
    const doc = makeDoc()
    // No-op reconnect (same source/target) returns null.
    expect(planEdgeReconnect(doc, 'e1', { source: 'a', target: 'b', sourceHandle: 'out-bottom', targetHandle: 'in-top' } as Connection, 'TB')).toBeNull()
    // Self-loop returns null.
    expect(planEdgeReconnect(doc, 'e1', { source: 'a', target: 'a', sourceHandle: 'out-bottom', targetHandle: 'in-top' } as Connection, 'TB')).toBeNull()
    // Valid reconnect from a->b to a->c removes e1 and adds edge to c.
    const plan = planEdgeReconnect(doc, 'e1', { source: 'a', target: 'c', sourceHandle: 'out-bottom', targetHandle: 'in-top' } as Connection, 'TB')
    expect(plan).not.toBeNull()
    expect(plan!.cmds[0]).toEqual({ type: 'edge.remove', body: { id: 'e1' } })
    expect(plan!.cmds[1]).toMatchObject({ type: 'edge.add', body: { source_id: 'a', target_id: 'c' } })
  })

  it('searches full catalog and targets individual edges on fan-out ports in PortConnectionPopover', async () => {
    const manySteps: CatalogItem[] = Array.from({ length: 10 }, (_, i) => ({
      paletteId: `step-${i}`,
      kind: 'block',
      ref: `test:step_${i}`,
      title: i === 9 ? 'Zeta Unique Step' : `Step ${i}`,
      subtitle: 'Action',
      icon: 'tabler:bolt',
      category: 'Blocks',
    }))

    // 1. Searchable full catalog (item #10 beyond old 6-item cap!).
    const unwired = mount(PortConnectionPopover, {
      props: {
        nodeId: 'a',
        portId: '',
        portLabel: 'Result',
        tone: 'ok',
        connections: [],
        routeTargets: [],
        quickSteps: manySteps,
        left: 100,
        top: 100,
        caretSide: 'left',
      },
    })
    const search = unwired.get('.wf-pp-search input')
    await search.setValue('Zeta')
    expect(unwired.text()).toContain('Zeta Unique Step')
    expect(unwired.text()).not.toContain('Step 0')
    unwired.unmount()

    // 2. Fan-out port: clicking actions on the SECOND connection acts on edge e2, NOT e1!
    const fanout = mount(PortConnectionPopover, {
      props: {
        nodeId: 'a',
        portId: '',
        portLabel: 'Result',
        tone: 'ok',
        connections: [
          { edgeId: 'e1', targetId: 'b', targetTitle: 'Step B', mappingSummary: 'Pass-through' },
          { edgeId: 'e2', targetId: 'c', targetTitle: 'Step C', mappingSummary: 'Pass-through' },
        ],
        routeTargets: [],
        quickSteps: manySteps,
        left: 100,
        top: 100,
        caretSide: 'left',
      },
    })
    const secondCard = fanout.get('[data-edge-id="e2"]')
    await secondCard.get('button[aria-label="Edit mapping to Step C"]').trigger('click')
    expect(fanout.emitted('edit-edge')).toEqual([['e2']])
    await secondCard.get('button[aria-label="Disconnect Step C"]').trigger('click')
    expect(fanout.emitted('disconnect-edge')).toEqual([['e2']])
    await secondCard.get('button[aria-label="Insert step before Step C"]').trigger('click')
    await fanout.get('.wf-pp-search input').setValue('Zeta')
    await fanout.get('button.wf-pp-action').trigger('click')
    expect(fanout.emitted('insert-step')?.[0]).toEqual([manySteps[9], 'e2'])
    fanout.unmount()
  })
})

describe('P0-4 Accessibility & Timeline Focus', () => {
  it('supports ArrowRight/ArrowLeft/Home/End roving focus on NodeConfigPanel tablist', async () => {
    const node: WfNode = { id: 'a', kind: 'block', title: 'Step A', ref: 'test:a', config: {} }
    const wrapper = mount(NodeConfigPanel, {
      props: { workflowId: 'wf-1', node, edge: null, note: null, catalog: [] },
      global: { stubs: { SchemaEditor: true, FlowPicker: true, ConfigAssist: true } },
    })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs[0].attributes('tabindex')).toBe('0')
    expect(tabs[1].attributes('tabindex')).toBe('-1')

    await tabs[0].trigger('keydown', { key: 'ArrowRight' })
    expect(tabs[1].attributes('aria-selected')).toBe('true')
    expect(tabs[1].attributes('tabindex')).toBe('0')

    await tabs[1].trigger('keydown', { key: 'End' })
    expect(tabs[3].attributes('aria-selected')).toBe('true')

    await tabs[3].trigger('keydown', { key: 'ArrowLeft' })
    expect(tabs[2].attributes('aria-selected')).toBe('true')

    await tabs[2].trigger('keydown', { key: 'Home' })
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })

  it('emits select-node when clicking a step-linked row in RunTimeline', async () => {
    apiGetMock.mockResolvedValueOnce({
      data: {
        timeline: {
          events: [
            { seq: 1, source: 'flow_run', type: 'flow.started', occurred_at: '2026-12-01T10:00:00Z' },
            { seq: 2, source: 'engine', type: 'node.updated', engine_node_id: 'eng-a', occurred_at: '2026-12-01T10:00:01Z', raw: { status: 'completed' } },
          ],
          count: 2,
          limit: 100,
          offset: 0,
          next_offset: null,
        },
      },
    })
    const wrapper = mount(RunTimeline, {
      props: {
        workflowId: 'wf-1',
        runId: 'run-1',
        nodeHeaders: [{ engine_node_id: 'eng-a', def_node_id: 'a', type: 'block', status: 'completed', title: 'Step A' }],
      },
    })
    await flushPromises()
    const btn = wrapper.get('button.wf-timeline-btn')
    expect(btn.text()).toContain('Step A')
    await btn.trigger('click')
    expect(wrapper.emitted('select-node')).toEqual([['a']])
    wrapper.unmount()
  })
})
