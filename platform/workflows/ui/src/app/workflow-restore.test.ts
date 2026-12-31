// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { config, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import Button from 'primevue/button'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import { ref } from 'vue'
import { applyCommands, getState, publishWorkflow, restoreWorkflowVersion, simulateWorkflow } from './api/api'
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
  applyCommands: vi.fn(async () => ({ events: [], head_seq: 3, can_undo: true, can_redo: false })),
  getState: vi.fn(async () => ({
    nodes: [{ id: 'start', kind: 'start', title: 'Start' }, { id: 'finish', kind: 'finish', title: 'Finish' }],
    head_seq: 2, definition_edit_seq: 2, can_undo: false, can_redo: false,
  })),
  getRun: vi.fn(async (_workflow: string, id: string) => ({ run: { run_id: id, status: 'completed' }, nodes: [] })),
  getWorkflowVersion: vi.fn(async (_workflow: string, version: number) => ({ version, def_seq: 2, interface: null })),
  listRuns: vi.fn(async () => []),
  listWorkflows: vi.fn(async () => [{ id: 'original', title: 'Dispatch' }, { id: 'draft', title: 'Dispatch (restored v1)' }]),
  listWorkflowVersions: vi.fn(async (id: string) => id === 'original' ? [{ version: 1, def_seq: 2 }] : []),
  publishWorkflow: vi.fn(async () => ({ version: 1 })),
  restoreWorkflowVersion: vi.fn(async () => 'draft'),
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

beforeEach(async () => {
  localStorage.clear()
  vi.clearAllMocks()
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
      Button: false, Dialog: false, ConfirmDialog: false, Portal: false, teleport: false, transition: false,
    } },
  })
  wrapper.findComponent(WorkflowList).vm.$emit('open', 'original', 'Dispatch')
  await flushPromises()
  await press('Versions')
  await press('Restore as new draft')
  await press('Create new draft')
})
afterEach(() => { wrapper.unmount(); vi.unstubAllGlobals() })

it('opens the restored draft under its own address and title', () => {
  expect(restoreWorkflowVersion).toHaveBeenCalledWith('original', 1)
  expect(host.emit).toHaveBeenLastCalledWith('navigate', { route: 'draft' })
  expect(getState).toHaveBeenLastCalledWith('draft')
  expect(wrapper.get('.wf-top-title').text()).toBe('Dispatch (restored v1)')
})

it('runs the restored draft', async () => {
  await press('Run')
  await press('Run')
  expect(vi.mocked(simulateWorkflow).mock.calls.map(([id]) => id)).toEqual(['draft'])
})

it('publishes the restored draft', async () => {
  await press('Publish')
  expect(vi.mocked(publishWorkflow).mock.calls).toEqual([['draft']])
})

it('saves an edit to the restored draft', async () => {
  wrapper.findComponent(WorkflowCanvasView).props('model').toggleDir()
  await flushPromises()
  expect(applyCommands).toHaveBeenCalled()
  expect(new Set(vi.mocked(applyCommands).mock.calls.map(([id]) => id))).toEqual(new Set(['draft']))
})
