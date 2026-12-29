// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { computed, defineComponent, ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import type { Connection } from '@vue-flow/core'
import { resolveAction } from './keymap'
import { useCanvasKeyboard } from './canvas-keyboard'
import { useCanvasAuthoring } from './use-canvas-authoring'
import {
  clampMenuPosition,
  DROP_PICKER_ESTIMATED_HEIGHT,
  DROP_PICKER_ESTIMATED_WIDTH,
  MENU_VIEWPORT_PAD,
  NODE_MENU_ESTIMATED_HEIGHT,
  NODE_MENU_ESTIMATED_WIDTH,
  useCanvasCreateMenu,
} from './useCanvasCreateMenu'
import { applyPastedResult, buildPasteCommands, copySelectionSnapshot } from './canvas-clipboard'
import { buildDragSnapCache, findSnapGuides } from './canvas-drag-snap'
import { planEdgeReconnect } from './canvas-connect'
import { CANVAS_PORT_INTERACTION_KEY } from './port-interaction'
import { runStateFromHeaders } from '../runs/run-overlay'
import { registerBlocks } from '../domain/node-policy'
import type { WfDoc, WfNode } from '../types'
import type { CatalogItem } from '../catalog/catalog'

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
const RunNodeOutput = (await import('../runs/RunNodeOutput.vue')).default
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
    positions: {
      a: { x: 100, y: 100 },
      b: { x: 100, y: 300 },
      c: { x: 420, y: 300 },
    },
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

  it('builds a drag snap cache excluding dragged nodes and aligns to cached neighbor edges', () => {
    const doc = makeDoc()
    const cache = buildDragSnapCache(doc, 'TB', new Set(['b']))
    expect(cache.some((box) => box.id === 'b')).toBe(false)
    expect(cache.some((box) => box.id === 'a')).toBe(true)

    const snap = findSnapGuides('b', { x: 103, y: 298 }, { width: 268, height: 84 }, { x: 0, y: 0, zoom: 1 }, cache, 10)
    expect(snap.x).toBe(cache.find((box) => box.id === 'a')!.cx)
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

  it('renders latestRunInput/latestRunOutput and honest pin copy in mounted NodeConfigPanel', async () => {
    const node: WfNode = { id: 'a', kind: 'block', title: 'Step A', ref: 'test:a', config: {} }
    const wrapper = mount(NodeConfigPanel, {
      props: {
        workflowId: 'wf-1',
        node,
        edge: null,
        note: null,
        catalog: [],
        hasPinnedOutput: true,
        pinnedOutput: { approved: true },
        latestRunInput: { invoiceId: 'INV-42' },
        latestRunOutput: { approved: true },
      },
      global: { stubs: { SchemaEditor: true, FlowPicker: true, ConfigAssist: true } },
    })

    const tabs = wrapper.findAll('[role="tab"]')
    await tabs[1].trigger('click')
    expect(wrapper.text()).toContain('INV-42')

    await tabs[2].trigger('click')
    expect(wrapper.text()).toContain('approved')
    expect(wrapper.text()).toContain('Test runs still execute every step.')
    expect(wrapper.text()).not.toContain('without re-calling this step')
    wrapper.unmount()
  })

  it('renders Answer in Inbox navigation and honest pin copy in mounted RunNodeOutput', async () => {
    navigateMock.mockReset()
    apiGetMock.mockResolvedValue({
      data: {
        data: [
          { type: 'node.output', content: { decision: 'approved' } },
        ],
      },
    })
    const wrapper = mount(RunNodeOutput, {
      props: {
        workflowId: 'wf-1',
        run: {
          run_id: 'run-12345678',
          status: 'running',
          started_at: '2026-12-01T10:00:00Z',
          flow_ref: { kind: 'flow', id: 'wf-1', version: 1 },
        },
        node: { id: 'review', kind: 'block', title: 'Human Review', ref: 'test:block.review' },
        nodeStatus: 'awaiting',
        nodeHeaders: [
          { engine_node_id: 'eng-rev', def_node_id: 'review', type: 'block', status: 'waiting', title: 'Human Review' },
        ],
        answerRoute: '/inbox/workflow-decision:df-1:sig-1',
      },
      global: {
        stubs: {
          Button: { template: '<button type="button" v-bind="$attrs" @click="$emit(\'click\', $event)"><slot /></button>' },
          Message: { template: '<div><slot /></div>' },
          Tag: { props: ['value'], template: '<span>{{ value }}</span>' },
          ProgressSpinner: true,
          Tabs: { template: '<div><slot /></div>' },
          TabList: { template: '<div><slot /></div>' },
          Tab: { template: '<button type="button"><slot /></button>' },
          RunPayload: true,
          RunTimeline: true,
        },
      },
    })
    await flushPromises()
    expect(wrapper.text()).toContain('Answer in Inbox')
    expect(wrapper.text()).not.toContain('without re-running')
    const answerBtn = wrapper.findAll('button').find((b) => b.text().includes('Answer in Inbox'))
    expect(answerBtn).toBeTruthy()
    await answerBtn!.trigger('click')
    expect(navigateMock).toHaveBeenCalledWith('/inbox/workflow-decision:df-1:sig-1')
    wrapper.unmount()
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

  it('does not hijack Space into canvas panning when focus is on PrimeVue or interactive controls', () => {
    const Host = defineComponent({
      setup() {
        const kb = useCanvasKeyboard({
          deleteSelection: vi.fn(),
          runHistory: vi.fn(),
          paletteOpen: ref(false),
          hasSelection: computed(() => false),
          clearSelection: vi.fn(),
        })
        return kb
      },
      template: `
        <div ref="rootEl" class="wf-canvas-root" tabindex="0" @keydown="onKeyDown">
          <div class="vue-flow__pane" data-test="pane"></div>
          <div class="vue-flow__node" tabindex="0" data-test="vf-node">
            <button type="button" data-test="vf-node-btn">Answer</button>
          </div>
          <div class="vue-flow__edge" tabindex="0" data-test="vf-edge"></div>
          <div role="combobox" tabindex="0" data-test="combobox"><span data-test="combobox-label">Pick</span></div>
          <div role="switch" tabindex="0" data-test="switch"></div>
          <div role="checkbox" tabindex="0" data-test="checkbox"></div>
          <button type="button" role="tab" data-test="tab">Tab</button>
          <button type="button" role="menuitem" data-test="menuitem">Copy</button>
          <div role="option" tabindex="0" data-test="option">Option</div>
          <a href="#x" data-test="link">Link</a>
          <details><summary data-test="summary">More</summary></details>
          <div contenteditable="true" data-test="editable">Edit</div>
          <div contenteditable="" data-test="editable-empty">Edit empty</div>
          <div contenteditable="plaintext-only" data-test="editable-plain">Edit plain</div>
          <div tabindex="0" data-test="focusable">Focusable</div>
          <div data-test="shadow-host"></div>
        </div>
      `,
    })

    const wrapper = mount(Host, { attachTo: document.body })
    const interactiveTests = [
      'vf-node-btn',
      'combobox',
      'combobox-label',
      'switch',
      'checkbox',
      'tab',
      'menuitem',
      'option',
      'link',
      'summary',
      'editable',
      'editable-empty',
      'editable-plain',
      'focusable',
    ]

    for (const name of interactiveTests) {
      const el = wrapper.get(`[data-test="${name}"]`).element as HTMLElement
      const evt = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true })
      el.dispatchEvent(evt)
      expect(wrapper.vm.spacePanning, `Space on ${name} must not start spacePanning`).toBe(false)
      expect(evt.defaultPrevented, `Space on ${name} must not call preventDefault`).toBe(false)
    }

    // Nested Shadow DOM interactive button: composedPath()[0] is the inner shadow button.
    const shadowHost = wrapper.get('[data-test="shadow-host"]').element as HTMLElement
    const shadowRoot = shadowHost.attachShadow({ mode: 'open' })
    const shadowBtn = document.createElement('button')
    shadowBtn.textContent = 'Inner'
    shadowRoot.appendChild(shadowBtn)
    const shadowEvt = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, composed: true, cancelable: true })
    shadowBtn.dispatchEvent(shadowEvt)
    expect(wrapper.vm.spacePanning, 'Space on nested shadow button must not start spacePanning').toBe(false)
    expect(shadowEvt.defaultPrevented).toBe(false)

    // Space on VueFlow focused node/edge or non-interactive canvas pane DOES activate space-pan.
    for (const canvasTarget of ['pane', 'vf-node', 'vf-edge']) {
      const targetEvt = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true })
      wrapper.get(`[data-test="${canvasTarget}"]`).element.dispatchEvent(targetEvt)
      expect(wrapper.vm.spacePanning, `Space on ${canvasTarget} must activate spacePanning`).toBe(true)
      expect(targetEvt.defaultPrevented).toBe(true)
      window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space' }))
      expect(wrapper.vm.spacePanning).toBe(false)
    }
    wrapper.unmount()
  })

  it('closes open nodeMenu and paneMenu on Escape before clearing selection', () => {
    const clearSelection = vi.fn()
    const menu = useCanvasCreateMenu({
      viewingRun: ref(null),
      catalog: ref([]),
      paletteOpen: ref(false),
      screenToFlowCoordinate: (pt) => pt,
      placeItem: vi.fn(() => 'n'),
      placeNote: vi.fn(),
      placeFrame: vi.fn(),
      focusPaletteSearch: vi.fn(),
      onConnect: vi.fn(),
      settleConnectHint: vi.fn(),
    })

    const kb = useCanvasKeyboard({
      deleteSelection: vi.fn(),
      runHistory: vi.fn(),
      paletteOpen: ref(false),
      hasSelection: computed(() => true),
      clearSelection,
      dismissOpenMenu: () => {
        if (menu.nodeMenu.value) { menu.closeNodeMenu(); return true }
        if (menu.paneMenu.value) { menu.closePaneMenu(); return true }
        return false
      },
    })

    menu.onNodeContextMenu({
      event: { clientX: 220, clientY: 140, preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as MouseEvent,
      node: { id: 'a', type: 'wfNode' },
    })
    expect(menu.nodeMenu.value).not.toBeNull()

    const esc = () => ({
      key: 'Escape',
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      altKey: false,
      target: null,
      composedPath: () => [],
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
    } as unknown as KeyboardEvent)

    // First Escape closes nodeMenu WITHOUT clearing selection.
    kb.onKeyDown(esc())
    expect(menu.nodeMenu.value).toBeNull()
    expect(clearSelection).not.toHaveBeenCalled()

    // Second Escape clears selection.
    kb.onKeyDown(esc())
    expect(clearSelection).toHaveBeenCalledOnce()
  })

  it('opens nodeMenu from cross-realm events, rejects TouchEvent, clamps to viewport, and supports arrow navigation', async () => {
    const prevW = window.innerWidth
    const prevH = window.innerHeight
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 800 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })

    try {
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

      // TouchEvent-shaped payload must be ignored.
      menu.onNodeContextMenu({
        event: { touches: [{}], clientX: 120, clientY: 120, preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as TouchEvent,
        node: { id: 'a', type: 'wfNode' },
      })
      expect(menu.nodeMenu.value).toBeNull()

      // NaN / Infinity coordinates clamp safely to viewport padding.
      expect(clampMenuPosition(Number.NaN, Number.POSITIVE_INFINITY, 196, 148)).toEqual({
        x: MENU_VIEWPORT_PAD,
        y: MENU_VIEWPORT_PAD,
      })

      // Mount menu container bound to nodeMenuEl BEFORE triggering context menu,
      // verifying automatic focus of the first enabled menuitem without manual focus().
      const MenuHost = defineComponent({
        setup() {
          const { nodeMenuEl } = menu
          return { menu, nodeMenuEl }
        },
        template: `
          <div v-if="menu.nodeMenu.value" ref="nodeMenuEl" class="wf-ctx" role="menu" tabindex="-1" @keydown="menu.onMenuKeyDown">
            <button type="button" role="menuitem" data-test="m1">Copy</button>
            <button type="button" role="menuitem" data-test="m2">Duplicate</button>
            <button type="button" role="menuitem" data-test="m3">Delete</button>
          </div>
        `,
      })
      const wrapper = mount(MenuHost, { attachTo: document.body })

      // Cross-realm synthetic MouseEvent-like object (plain object, NOT instanceof MouseEvent)
      // with off-screen coordinates MUST open nodeMenu clamped to viewport bounds.
      const preventDefault = vi.fn()
      const stopPropagation = vi.fn()
      const crossRealmEvent = { clientX: 9999, clientY: 9999, preventDefault, stopPropagation } as unknown as MouseEvent
      expect(crossRealmEvent instanceof MouseEvent).toBe(false)

      menu.onNodeContextMenu({ event: crossRealmEvent, node: { id: 'a', type: 'wfNode' } })
      await flushPromises()
      expect(preventDefault).toHaveBeenCalledOnce()
      expect(stopPropagation).toHaveBeenCalledOnce()
      expect(onSelectNode).toHaveBeenCalledWith('a')
      expect(menu.nodeMenu.value).toEqual({
        x: 800 - NODE_MENU_ESTIMATED_WIDTH - MENU_VIEWPORT_PAD,
        y: 600 - NODE_MENU_ESTIMATED_HEIGHT - MENU_VIEWPORT_PAD,
        nodeId: 'a',
      })

      // Focus landed automatically on m1; ArrowDown / ArrowUp / Home / End / Escape work immediately.
      const m1 = wrapper.get('[data-test="m1"]').element as HTMLButtonElement
      const m2 = wrapper.get('[data-test="m2"]').element as HTMLButtonElement
      const m3 = wrapper.get('[data-test="m3"]').element as HTMLButtonElement
      expect(document.activeElement).toBe(m1)
      await wrapper.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
      expect(document.activeElement).toBe(m2)
      await wrapper.get('[role="menu"]').trigger('keydown', { key: 'End' })
      expect(document.activeElement).toBe(m3)
      await wrapper.get('[role="menu"]').trigger('keydown', { key: 'ArrowUp' })
      expect(document.activeElement).toBe(m2)
      await wrapper.get('[role="menu"]').trigger('keydown', { key: 'Home' })
      expect(document.activeElement).toBe(m1)
      await wrapper.get('[role="menu"]').trigger('keydown', { key: 'Escape' })
      expect(menu.nodeMenu.value).toBeNull()
      wrapper.unmount()

      // Overlay mutual exclusion: opening paneMenu or nodeMenu clears dropPicker, and vice versa.
      menu.openEdgeInsertPicker('e1', { x: 200, y: 200 })
      expect(menu.dropPicker.value).not.toBeNull()
      menu.openPaneMenu({ clientX: 120, clientY: 140, preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as MouseEvent)
      expect(menu.paneMenu.value).not.toBeNull()
      expect(menu.dropPicker.value).toBeNull()

      menu.openEdgeInsertPicker('e1', { x: 200, y: 200 })
      expect(menu.dropPicker.value).not.toBeNull()
      expect(menu.paneMenu.value).toBeNull()
      menu.onNodeContextMenu({
        event: { clientX: 150, clientY: 150, preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as MouseEvent,
        node: { id: 'a', type: 'wfNode' },
      })
      expect(menu.nodeMenu.value).not.toBeNull()
      expect(menu.dropPicker.value).toBeNull()

      // Releasing a connection drag on the canvas pane (onConnectEnd) must also close open context menus.
      const paneEl = document.createElement('div')
      paneEl.className = 'vue-flow__pane'
      menu.onConnectStart({ nodeId: 'a', handleId: 'out-bottom', handleType: 'source' })
      menu.onConnectEnd({ clientX: 220, clientY: 220, target: paneEl } as unknown as MouseEvent)
      expect(menu.dropPicker.value).not.toBeNull()
      expect(menu.nodeMenu.value).toBeNull()
      expect(menu.paneMenu.value).toBeNull()
      menu.closeDropPicker()

      // Edge insert picker clamps off-screen display coordinates while placing at the original click point.
      expect(DROP_PICKER_ESTIMATED_WIDTH).toBe(264)
      expect(DROP_PICKER_ESTIMATED_HEIGHT).toBe(344)
      menu.openEdgeInsertPicker('e1', { x: 950, y: 750 })
      expect(menu.dropPicker.value).toEqual({
        x: 800 - DROP_PICKER_ESTIMATED_WIDTH - MENU_VIEWPORT_PAD,
        y: 600 - DROP_PICKER_ESTIMATED_HEIGHT - MENU_VIEWPORT_PAD,
        edgeId: 'e1',
      })
      const item: CatalogItem = { paletteId: 'branch', kind: 'branch', title: 'Condition', subtitle: '', icon: 'tabler:git-branch', category: 'Logic' }
      menu.dropPickerPick(item)
      expect(placeItem).toHaveBeenCalledWith(item, { x: 950, y: 750 }, { edge: 'e1' })
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: prevW })
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: prevH })
    }
  })

  it('awaits apply() before selecting pasted nodes and skips selection when apply() fails', async () => {
    const doc = makeDoc()
    const snap = copySelectionSnapshot(doc, 'TB', ['a'], [])
    expect(snap).not.toBeNull()
    const paste = buildPasteCommands(snap!, 1)
    expect(paste.newNodeIds.length).toBe(1)

    // 1. Must await apply() before selecting.
    let resolveApply!: (ok: boolean) => void
    const deferredApply = vi.fn(() => new Promise<boolean>((resolve) => { resolveApply = resolve }))
    const select = vi.fn()

    const pending = applyPastedResult(paste, deferredApply, select)
    expect(select).not.toHaveBeenCalled()
    resolveApply(true)
    expect(await pending).toBe(true)
    expect(select).toHaveBeenCalledWith('node', paste.newNodeIds[0])

    // 2. When apply() returns false, select() must NOT be called.
    const selectOnFalse = vi.fn()
    expect(await applyPastedResult(paste, async () => false, selectOnFalse)).toBe(false)
    expect(selectOnFalse).not.toHaveBeenCalled()

    // 3. When apply() rejects without onError, rejection propagates (never silently swallowed) and select() is NOT called.
    const selectOnReject = vi.fn()
    await expect(applyPastedResult(paste, async () => { throw new Error('server rejected') }, selectOnReject))
      .rejects.toThrow('server rejected')
    expect(selectOnReject).not.toHaveBeenCalled()

    // 4. When apply() rejects with onError, error is surfaced via onError, returns false, and select() is NOT called.
    const selectOnHandled = vi.fn()
    const onError = vi.fn()
    expect(await applyPastedResult(paste, async () => { throw new Error('save conflict') }, selectOnHandled, onError)).toBe(false)
    expect(selectOnHandled).not.toHaveBeenCalled()
    expect(onError).toHaveBeenCalledOnce()
    expect(onError.mock.calls[0][0]).toBeInstanceOf(Error)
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

  it('reconnects an edge endpoint atomically while rejecting self-loops and no-ops', () => {
    const doc = makeDoc()
    expect(planEdgeReconnect(doc, 'e1', { source: 'a', target: 'b', sourceHandle: 'out-bottom', targetHandle: 'in-top' } as Connection, 'TB')).toBeNull()
    expect(planEdgeReconnect(doc, 'e1', { source: 'a', target: 'a', sourceHandle: 'out-bottom', targetHandle: 'in-top' } as Connection, 'TB')).toBeNull()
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
