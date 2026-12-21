// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { config, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import { EVENT, type ApplyResult, type WfEvent } from '../types'

config.global.plugins.push(ConfirmationService, ToastService)

const host = vi.hoisted(() => ({
  refresh: null as null | (() => Promise<unknown> | unknown),
  message: null as null | ((message: unknown) => void),
}))
const api = vi.hoisted(() => ({
  getState: vi.fn(),
  applyCommands: vi.fn(),
  undo: vi.fn(),
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh: (refresh: () => Promise<unknown> | unknown) => {
    host.refresh = refresh
    void refresh()
  },
}))
vi.mock('../api/api', () => ({
  getState: api.getState,
  applyCommands: api.applyCommands,
  undo: api.undo,
  redo: vi.fn(),
  humanError: (error: unknown) => String(error),
  listWorkflowVersions: vi.fn(async () => []),
  publishWorkflow: vi.fn(),
  exportWorkflow: vi.fn(),
  setWorkflowLabels: vi.fn(),
  PublishError: class PublishError extends Error {},
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))
vi.mock('../share', () => ({ mountWorkflowShare: vi.fn() }))
vi.mock('../catalog/catalog', async (importOriginal) => ({
  ...await importOriginal<typeof import('../catalog/catalog')>(),
  loadCatalog: vi.fn(async () => ({ items: [{ paletteId: 'code', kind: 'block', title: 'Run Code', category: 'Logic', ref: 'code' }], errors: [] })),
}))
vi.mock('@wippy-fe/proxy', () => ({
  on: vi.fn((topic: string, handler: (message: unknown) => void) => {
    if (topic.startsWith('workflow.')) host.message = handler
    return () => {}
  }),
  api: { get: vi.fn(async () => ({ data: { success: true, user: { id: 'editor' } } })) },
}))
vi.mock('@vue-flow/core', () => ({
  VueFlow: { template: '<div><slot /></div>' },
  useVueFlow: () => ({
    fitView: vi.fn(), screenToFlowCoordinate: () => ({ x: 0, y: 0 }), getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
    onNodesInitialized: vi.fn(), findNode: () => null, getSelectedNodes: { value: [] },
  }),
}))

const WorkflowCanvas = (await import('./WorkflowCanvas.vue')).default

const START = { id: 'start', kind: 'start', title: 'Start' }
const FINISH = { id: 'finish', kind: 'finish', title: 'Finish' }
const seeded = () => ({ nodes: [START, FINISH], head_seq: 4, definition_edit_seq: 4, can_undo: true, can_redo: false })
const ITEM = { paletteId: 'code', kind: 'block', title: 'Run Code', category: 'Logic', ref: 'code' }

interface Model {
  countLabel: string
  canUndo: boolean
  canRedo: boolean
  loading: boolean
  documentReady: boolean
  placeItem: (item: typeof ITEM) => string
  runHistory: (action: 'undo' | 'redo') => Promise<void>
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => { resolve = done })
  return { promise, resolve }
}
function hold() {
  const read = deferred<unknown>()
  api.getState.mockReturnValueOnce(read.promise)
  return read
}
function added(id: string, seq = 5): WfEvent[] {
  return [{ seq, type: EVENT.NODE_ADDED, body: { id, kind: 'block', title: 'Run Code', ref: 'code' } }]
}
const confirmed = (events: WfEvent[], head: number, undo = true, redo = false): ApplyResult =>
  ({ events, head_seq: head, can_undo: undo, can_redo: redo })

// Each canvas has its own workflow so one test never waits on another's writer.
let workflow = 0
let unmount: (() => void) | null = null
async function open(): Promise<Model> {
  const wrapper = mount(WorkflowCanvas, {
    props: { workflowId: `wf-${++workflow}` },
    shallow: true,
    global: { stubs: { WorkflowCanvasView: { name: 'WorkflowCanvasView', props: ['model'], template: '<div />' } } },
  })
  unmount = () => wrapper.unmount()
  await flushPromises()
  return wrapper.findComponent({ name: 'WorkflowCanvasView' }).props('model') as Model
}
// A save whose POST answer is delivered by the test.
function holdSave() {
  const answer = deferred<ApplyResult>()
  let id = ''
  api.applyCommands.mockImplementationOnce((_id: string, commands: Array<{ body: { id: string } }>) => {
    id = commands[0].body.id
    return answer.promise
  })
  return { answer, id: () => id }
}

beforeEach(() => {
  localStorage.clear()
  host.refresh = null
  host.message = null
  api.getState.mockReset().mockResolvedValue(seeded())
  api.applyCommands.mockReset()
  api.undo.mockReset()
})
afterEach(() => { unmount?.(); unmount = null })

describe('a state answer read before an edit', () => {
  it('keeps a step confirmed by the save answer', async () => {
    const model = await open()
    const save = holdSave()
    model.placeItem(ITEM)
    await flushPromises()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    save.answer.resolve(confirmed(added(save.id()), 5))
    await flushPromises()
    read.resolve(seeded())
    await flushPromises()
    expect(model.countLabel).toContain('3 steps')
    expect(model.canUndo).toBe(true)
    expect(model.canRedo).toBe(false)
  })

  it('keeps a step confirmed by the live message', async () => {
    const model = await open()
    const save = holdSave()
    model.placeItem(ITEM)
    await flushPromises()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    host.message!({ data: { workflow_id: `wf-${workflow}`, events: added(save.id()) } })
    read.resolve(seeded())
    await flushPromises()
    save.answer.resolve(confirmed(added(save.id()), 5))
    await flushPromises()
    expect(model.countLabel).toContain('3 steps')
  })

  it('keeps a step that is still being saved', async () => {
    const model = await open()
    const save = holdSave()
    model.placeItem(ITEM)
    await flushPromises()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    expect(api.applyCommands).toHaveBeenCalledTimes(1)
    read.resolve(seeded())
    await flushPromises()
    expect(model.countLabel).toContain('3 steps')
  })
})

describe('a reload asked for while one is under way', () => {
  it('reads again after undo and shows the undone document', async () => {
    api.getState.mockResolvedValue({ ...seeded(), nodes: [START, FINISH, { id: 'n', kind: 'block', title: 'Run Code' }], head_seq: 5 })
    const model = await open()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    api.undo.mockResolvedValueOnce(confirmed([{ seq: 6, type: EVENT.NODE_REMOVED, body: { id: 'n' } }], 6, true, true))
    api.getState.mockResolvedValue({ ...seeded(), head_seq: 6, can_redo: true })
    void model.runHistory('undo')
    await flushPromises()
    read.resolve({ ...seeded(), nodes: [START, FINISH, { id: 'n', kind: 'block', title: 'Run Code' }], head_seq: 5 })
    await flushPromises()
    expect(api.getState).toHaveBeenCalledTimes(3)
    expect(model.countLabel).toContain('2 steps')
    expect(model.canUndo).toBe(true)
    expect(model.canRedo).toBe(true)
  })

  it('reads again after an event it cannot apply', async () => {
    const model = await open()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    api.getState.mockResolvedValue({ ...seeded(), nodes: [START, FINISH, { id: 'n', kind: 'block', title: 'Imported' }], head_seq: 5 })
    host.message!({ data: { workflow_id: `wf-${workflow}`, events: [{ seq: 5, type: 'workflow.unheard-of', body: {} }] } })
    read.resolve(seeded())
    await flushPromises()
    expect(api.getState).toHaveBeenCalledTimes(3)
    expect(model.countLabel).toContain('3 steps')
  })
})

describe('editing and loading', () => {
  it('offers no steps before the first document is read', async () => {
    const read = hold()
    const wrapper = mount(WorkflowCanvas, {
      props: { workflowId: `wf-${++workflow}` },
      shallow: true,
      global: { stubs: { WorkflowCanvasView: false, Palette: false } },
    })
    unmount = () => wrapper.unmount()
    await flushPromises()
    const offered = () => wrapper.findAll('.wf-palette-item')
    expect(offered()).toHaveLength(0)
    read.resolve(seeded())
    await flushPromises()
    expect(offered().length).toBeGreaterThan(0)
  })

  it('is not ready for edits until the first document is read', async () => {
    const read = hold()
    const model = await open()
    expect(model.documentReady).toBe(false)
    read.resolve(seeded())
    await flushPromises()
    expect(model.documentReady).toBe(true)
  })

  it('saves an edit made while a reload is under way', async () => {
    const model = await open()
    const read = hold()
    void host.refresh!()
    await flushPromises()
    const save = holdSave()
    model.placeItem(ITEM)
    await flushPromises()
    expect(api.applyCommands).toHaveBeenCalledTimes(1)
    save.answer.resolve(confirmed(added(save.id()), 5))
    read.resolve(seeded())
    await flushPromises()
    expect(model.countLabel).toContain('3 steps')
  })
})
