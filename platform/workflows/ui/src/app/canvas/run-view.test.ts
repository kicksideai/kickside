// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { config, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import { getRun } from '../api/api'
import RunNodeOutput from '../runs/RunNodeOutput.vue'
import WorkflowCanvasView from './WorkflowCanvasView.vue'

config.global.plugins.push(PrimeVue, ConfirmationService, ToastService)

const RUN = { run_id: 'run-1', status: 'completed', started_at: '2026-12-01T09:58:00Z' }

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
}))
vi.mock('../api/api', async (importOriginal) => ({
  ...await importOriginal<typeof import('../api/api')>(),
  getState: vi.fn(async () => ({
    nodes: [{ id: 'start', kind: 'start', title: 'Start' }, { id: 'finish', kind: 'finish', title: 'Finish' }],
    head_seq: 4, definition_edit_seq: 4, can_undo: false, can_redo: false,
  })),
  listWorkflowVersions: vi.fn(async () => []),
  listRuns: vi.fn(async () => [RUN]),
  getRun: vi.fn(),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))
vi.mock('../share', () => ({ mountWorkflowShare: vi.fn() }))
vi.mock('../catalog/catalog', async (importOriginal) => ({
  ...await importOriginal<typeof import('../catalog/catalog')>(),
  loadCatalog: vi.fn(async () => ({ items: [], errors: [] })),
}))
vi.mock('@wippy-fe/proxy', () => ({
  on: vi.fn(() => () => {}),
  api: { get: vi.fn(async () => ({ data: { success: true, user: { id: 'editor' } } })) },
}))
vi.mock('@vue-flow/core', async (importOriginal) => ({
  ...await importOriginal<typeof import('@vue-flow/core')>(),
  VueFlow: { template: '<div />' },
  useVueFlow: () => ({
    fitView: vi.fn(), screenToFlowCoordinate: () => ({ x: 0, y: 0 }), getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
    onNodesInitialized: vi.fn(), findNode: () => null, getSelectedNodes: { value: [] },
  }),
}))

const WorkflowCanvas = (await import('./WorkflowCanvas.vue')).default

interface Model {
  viewRun: (row: typeof RUN) => Promise<void>
  select: (kind: 'node', id: string) => void
  viewingRun: typeof RUN | null
}

let wrapper: VueWrapper
let workflow = 0

async function openCanvas(width: number, runId = ''): Promise<Model> {
  vi.stubGlobal('ResizeObserver', class {
    constructor(private callback: ResizeObserverCallback) {}
    observe() { this.callback([{ contentRect: { width } } as ResizeObserverEntry], this as unknown as ResizeObserver) }
    disconnect() {}
    unobserve() {}
  })
  wrapper = mount(WorkflowCanvas, {
    props: { workflowId: `wf-view-${++workflow}`, runId },
    attachTo: document.body,
    shallow: true,
    global: { stubs: { WorkflowCanvasView: false, Drawer: false, Portal: false, RunGone: false, teleport: false, transition: false } },
  })
  await flushPromises()
  return wrapper.findComponent(WorkflowCanvasView).props('model') as Model
}
async function viewRun(width: number): Promise<Model> {
  const model = await openCanvas(width)
  await model.viewRun(RUN)
  await flushPromises()
  return model
}

const panel = () => wrapper.findComponent(RunNodeOutput)
const shownStep = () => (panel().props('node') as { id: string } | null)?.id
async function closeButton() {
  panel().vm.$emit('close')
  await flushPromises()
}
async function escape(target: EventTarget) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, composed: true }))
  await flushPromises()
}

const answer = (id: string) => ({ run: { ...RUN, run_id: id }, nodes: [] }) as unknown as Awaited<ReturnType<typeof getRun>>

beforeEach(() => {
  localStorage.clear()
  vi.mocked(getRun).mockReset().mockImplementation(async (_workflow, id) => answer(id))
})
afterEach(() => { wrapper.unmount(); vi.unstubAllGlobals() })

describe.each([
  { screen: 'desktop', width: 1440, escapeTarget: () => wrapper.get('.wf-canvas-root').element },
  { screen: 'phone', width: 390, escapeTarget: () => document },
])('the run panel on a $screen', ({ width, escapeTarget }) => {
  const ways = [
    { way: 'its close button', leave: closeButton },
    { way: 'Escape', leave: () => escape(escapeTarget()) },
  ]

  it.each(ways)('$way closes the run overview and keeps the run open', async ({ leave }) => {
    const model = await viewRun(width)
    expect(panel().exists()).toBe(true)
    await leave()
    expect(panel().exists()).toBe(false)
    expect(model.viewingRun).toBeTruthy()
  })

  it.each(ways)('$way leaves a selected step for the run overview, then closes', async ({ leave }) => {
    const model = await viewRun(width)
    model.select('node', 'start')
    await flushPromises()
    expect(shownStep()).toBe('start')
    await leave()
    expect(panel().exists()).toBe(true)
    expect(shownStep()).toBeUndefined()
    await leave()
    expect(panel().exists()).toBe(false)
  })
})

it('Escape on a selected step leaves the keyboard with the canvas', async () => {
  const model = await viewRun(1440)
  const root = wrapper.get<HTMLElement>('.wf-canvas-root').element
  const step = root.appendChild(document.createElement('button'))
  model.select('node', 'start')
  step.focus()
  await escape(step)
  expect(document.activeElement).toBe(root)
  await escape(document.activeElement!)
  expect(panel().exists()).toBe(false)
})

it('a press beside the panel on a phone closes it with a step selected', async () => {
  const model = await viewRun(390)
  model.select('node', 'start')
  await flushPromises()
  document.querySelector('.p-drawer')!.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
  await flushPromises()
  expect(panel().exists()).toBe(true)
  document.querySelector('.p-drawer-mask')!.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
  await flushPromises()
  expect(panel().exists()).toBe(false)
})

describe('a run named by the route', () => {
  it('is read once and shown', async () => {
    const model = await openCanvas(1440, 'run-9')
    expect(model.viewingRun?.run_id).toBe('run-9')
    expect(getRun).toHaveBeenCalledOnce()
  })

  it('does not replace a run picked before it answers', async () => {
    let late!: () => void
    vi.mocked(getRun).mockImplementationOnce(() => new Promise((resolve) => { late = () => resolve(answer('run-9')) }))
    const model = await openCanvas(1440, 'run-9')
    void model.viewRun(RUN)
    late()
    await flushPromises()
    expect(model.viewingRun?.run_id).toBe('run-1')
  })
})

it('closing the notice of a run that is not found keeps the selected step', async () => {
  vi.mocked(getRun).mockRejectedValue({ response: { status: 404 } })
  const model = await openCanvas(1440, 'run-9') as Model & { selectedNode: { id: string } | null; runGone: boolean }
  expect(model.runGone).toBe(true)
  model.select('node', 'start')
  await flushPromises()
  await wrapper.get('.wf-run-gone button').trigger('click')
  await flushPromises()
  expect(wrapper.find('.wf-run-gone').exists()).toBe(false)
  expect(model.selectedNode?.id).toBe('start')
  expect(getRun).toHaveBeenCalledOnce()
})
