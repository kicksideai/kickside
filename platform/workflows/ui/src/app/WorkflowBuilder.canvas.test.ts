// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { config, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Button from 'primevue/button'
import Message from 'primevue/message'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import { ref } from 'vue'
import { applyCommands, getState, listWorkflows, publishWorkflow, restoreWorkflowVersion, simulateWorkflow } from './api/api'
import WorkflowCanvasView from './canvas/WorkflowCanvasView.vue'
import WorkflowList from './list/WorkflowList.vue'

config.global.plugins.push(PrimeVue, ConfirmationService, ToastService)

const host = vi.hoisted(() => ({ emit: vi.fn() }))
const props = ref({ route: '' })
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => props,
  useEvents: () => host.emit,
  useHostVisibilityRefresh: (refresh: () => unknown) => { void refresh() },
}))
vi.mock('./api/api', async (importOriginal) => ({
  ...await importOriginal<typeof import('./api/api')>(),
  applyCommands: vi.fn(),
  getState: vi.fn(async (id: string) => ({
    nodes: [{ id: `${id}-start`, kind: 'start', title: 'Start' }, { id: `${id}-finish`, kind: 'finish', title: 'Finish' }],
    head_seq: 2, definition_edit_seq: 2, can_undo: false, can_redo: false,
  })),
  getRun: vi.fn(async (_workflow: string, id: string) => ({ run: { run_id: id, status: 'completed' }, nodes: [] })),
  getWorkflowVersion: vi.fn(async (_workflow: string, version: number) => ({ version, def_seq: 2, interface: null })),
  listRuns: vi.fn(async () => []),
  listWorkflows: vi.fn(async () => [{ id: 'original', title: 'Dispatch' }]),
  listWorkflowVersions: vi.fn(async (id: string) => id === 'original' ? [{ version: 1, def_seq: 2 }] : []),
  publishWorkflow: vi.fn(async () => ({ version: 1 })),
  restoreWorkflowVersion: vi.fn(async () => ({ id: 'draft', title: 'Dispatch (restored v1)' })),
  simulateWorkflow: vi.fn(async () => 'run-1'),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))
vi.mock('./share', () => ({ mountWorkflowShare: vi.fn() }))
vi.mock('./catalog/catalog', async (importOriginal) => ({
  ...await importOriginal<typeof import('./catalog/catalog')>(),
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

const WorkflowBuilder = (await import('./WorkflowBuilder.vue')).default

let wrapper: VueWrapper

async function press(label: string) {
  const buttons = wrapper.findAllComponents(Button).filter((button) => button.text() === label || button.attributes('aria-label') === label)
  expect(buttons.length, `button "${label}"`).toBeGreaterThan(0)
  await buttons[buttons.length - 1].trigger('click')
  await flushPromises()
}

const saved = { events: [], head_seq: 3, can_undo: true, can_redo: false }

function edit() {
  wrapper.findComponent(WorkflowCanvasView).props('model').toggleDir()
  return flushPromises()
}

async function restore() {
  await press('Versions')
  await press('Restore as new draft')
  await press('Create new draft')
}

beforeEach(async () => {
  localStorage.clear()
  vi.clearAllMocks()
  vi.mocked(applyCommands).mockReset().mockResolvedValue(saved)
  props.value = { route: '' }
  host.emit.mockImplementation((_event: string, { route }: { route: string }) => { props.value = { route } })
  vi.stubGlobal('ResizeObserver', class {
    constructor(private callback: ResizeObserverCallback) {}
    observe() { this.callback([{ contentRect: { width: 1440 } } as ResizeObserverEntry], this as unknown as ResizeObserver) }
    disconnect() {}
    unobserve() {}
  })
  wrapper = mount(WorkflowBuilder, {
    attachTo: document.body,
    shallow: true,
    global: { stubs: {
      WorkflowCanvas: false, WorkflowCanvasView: false, CanvasToolbar: false, VersionHistoryPanel: false, RunWithInputDialog: false,
      Button: false, Message: false, Dialog: false, ConfirmDialog: false, Portal: false, teleport: false, transition: false,
    } },
  })
  wrapper.findComponent(WorkflowList).vm.$emit('open', 'original', 'Dispatch')
  await flushPromises()
})
afterEach(() => { wrapper.unmount(); vi.unstubAllGlobals() })

it('reads the title and location of the opened workflow alone', () => {
  expect(vi.mocked(listWorkflows).mock.calls).toEqual([[{ id: 'original', includeInterfaces: false }]])
})

describe('a version restored as a new draft', () => {
  beforeEach(restore)

  it('opens under its own address and title', () => {
    expect(restoreWorkflowVersion).toHaveBeenCalledWith('original', 1)
    expect(host.emit).toHaveBeenLastCalledWith('navigate', { route: 'draft' })
    expect(getState).toHaveBeenLastCalledWith('draft')
    expect(wrapper.get('.wf-top-title').text()).toBe('Dispatch (restored v1)')
  })

  it('leaves the original its own title when a person goes back', async () => {
    props.value = { route: 'original' }
    await flushPromises()
    expect(getState).toHaveBeenLastCalledWith('original')
    expect(wrapper.get('.wf-top-title').text()).toBe('Dispatch')
  })

  it('sends none of its recovered edits after a person leaves it while it loads', async () => {
    props.value = { route: 'original' }
    await flushPromises()
    localStorage.setItem('kickside.workflow-edits.v1:editor:draft', JSON.stringify([[{ type: 'node.update', body: { id: 'draft-start', title: 'Received' } }]]))
    let answer!: (state: Awaited<ReturnType<typeof getState>>) => void
    vi.mocked(getState).mockReturnValueOnce(new Promise((resolve) => { answer = resolve }))
    props.value = { route: 'draft' }
    await flushPromises()
    props.value = { route: 'original' }
    await flushPromises()
    answer(await getState('draft'))
    await flushPromises()
    expect(applyCommands).not.toHaveBeenCalled()
  })

  it('is what Run starts', async () => {
    await press('Run')
    await press('Run')
    expect(vi.mocked(simulateWorkflow).mock.calls.map(([id]) => id)).toEqual(['draft'])
  })

  it('is what Publish publishes', async () => {
    await press('Publish')
    expect(vi.mocked(publishWorkflow).mock.calls).toEqual([['draft']])
  })

  it('takes edits of its own steps', async () => {
    await edit()
    const calls = vi.mocked(applyCommands).mock.calls
    expect(new Set(calls.map(([id]) => id))).toEqual(new Set(['draft']))
    const steps = calls.flatMap(([, commands]) => commands.map((command) => command.body.node_id)).filter(Boolean)
    expect(new Set(steps)).toEqual(new Set(['draft-start', 'draft-finish']))
  })
})

describe('Publish while edits are being saved', () => {
  let answers: { save: () => void; refuse: (cause: Error) => void }[]
  const reasons = () => wrapper.findAllComponents(Message).map((message) => message.text())
  beforeEach(() => {
    answers = []
    vi.mocked(applyCommands).mockImplementation(() => new Promise((resolve, refuse) => { answers.push({ save: () => resolve(saved), refuse }) }))
  })

  it('waits for every edit made before it, and for none made after it', async () => {
    await edit()
    await edit()
    await press('Publish')
    await edit()
    for (const before of [0, 1]) {
      expect(publishWorkflow).not.toHaveBeenCalled()
      answers[before].save()
      await flushPromises()
    }
    expect(publishWorkflow).toHaveBeenCalledOnce()
    answers[2].save()
    await flushPromises()
    expect(applyCommands).toHaveBeenCalledTimes(3)
  })

  it.each(['before', 'after'])('publishes nothing and says why once when an edit is refused %s the click', async (moment) => {
    const refuse = async () => { answers[0].refuse(new Error('The workflow is read-only.')); await flushPromises() }
    await edit()
    if (moment === 'before') await refuse()
    await press('Publish')
    if (moment === 'after') await refuse()
    expect(publishWorkflow).not.toHaveBeenCalled()
    expect(reasons()).toEqual(['The workflow is read-only.'])
    wrapper.findComponent(Message).vm.$emit('close')
    await flushPromises()
    await press('Publish')
    expect(publishWorkflow).not.toHaveBeenCalled()
    expect(reasons()).toEqual(['Your last change couldn’t be saved, so nothing was published. Reload the page and try again.'])
  })
})
