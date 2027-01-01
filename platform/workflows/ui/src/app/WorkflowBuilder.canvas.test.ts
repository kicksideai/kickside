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
import { applyCommands, getState, listWorkflowVersions, publishWorkflow, restoreWorkflowVersion, simulateWorkflow } from './api/api'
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

describe.each([
  { action: 'Publish', act: () => press('Publish'), request: publishWorkflow },
  { action: 'Run', act: async () => { await press('Run'); await press('Run') }, request: simulateWorkflow },
  { action: 'Restore as new draft', act: restore, request: restoreWorkflowVersion },
])('$action with edits still being saved', ({ act, request }) => {
  it('waits until the server has every edit', async () => {
    const acknowledge: (() => void)[] = []
    vi.mocked(applyCommands).mockImplementation(() => new Promise((resolve) => { acknowledge.push(() => resolve(saved)) }))
    await edit()
    await edit()
    await act()
    for (const save of [0, 1]) {
      expect(applyCommands).toHaveBeenCalledTimes(save + 1)
      expect(request).not.toHaveBeenCalled()
      acknowledge[save]()
      await flushPromises()
    }
    expect(applyCommands).toHaveBeenCalledTimes(2)
    expect(request).toHaveBeenCalledOnce()
  })

  it('stops and says why when an edit cannot be saved', async () => {
    vi.mocked(applyCommands).mockRejectedValue(new Error('The workflow is read-only.'))
    await edit()
    await act()
    expect(request).not.toHaveBeenCalled()
    expect(wrapper.findAllComponents(Message).map((message) => message.text())).toContain('The workflow is read-only.')
  })
})

it('restores the version a person confirmed, whatever version they look at while edits are being saved', async () => {
  const versions = [{ version: 2, def_seq: 3 }, { version: 1, def_seq: 2 }] as Awaited<ReturnType<typeof listWorkflowVersions>>
  vi.mocked(listWorkflowVersions).mockResolvedValueOnce(versions)
  let acknowledge!: () => void
  vi.mocked(applyCommands).mockReturnValueOnce(new Promise((resolve) => { acknowledge = () => resolve(saved) }))
  await edit()
  await press('Versions')
  const look = (version: number) => wrapper.findAllComponents(Button)
    .filter((button) => button.classes('wf-vers-row'))[versions.findIndex((row) => row.version === version)].trigger('click')
  await look(1)
  await flushPromises()
  await press('Restore as new draft')
  await press('Create new draft')
  await look(2)
  acknowledge()
  await flushPromises()
  expect(vi.mocked(restoreWorkflowVersion).mock.calls).toEqual([['original', 1]])
})
