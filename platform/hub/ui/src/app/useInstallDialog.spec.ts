// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { KeeperHubError, type HubInstallPlan, type HubParameter, type HubPlanRequirement } from '../keeper-hub.ts'
import { useInstallDialog } from './useInstallDialog.ts'

const hub = vi.hoisted(() => ({
  listVersions: vi.fn(), getReadme: vi.fn(), listDependencies: vi.fn(), planInstall: vi.fn(), install: vi.fn(),
}))
vi.mock('@wippy-fe/proxy', () => ({ api: {}, host: {}, on: () => () => {} }))
vi.mock('../keeper-hub.ts', async importOriginal => ({
  ...await importOriginal<typeof import('../keeper-hub.ts')>(), keeperHub: () => hub,
}))

const ROOT = 'example/dashboards'
const TITLE = 'example.dashboards:title'
const SERVER = 'example.charts:server'

type Supplied = { parameters?: HubParameter[]; requirement_bindings?: HubParameter[] }

// Mirrors the Keeper planner: the transitive `server` requirement is bound only
// when the request supplies it by full id, or when the package configures it.
function planner(configured?: { value: string; source: 'default' | 'existing' }) {
  return (args: Supplied): HubInstallPlan => {
    const supplied = [...args.parameters || [], ...args.requirement_bindings || []]
    const title = supplied.find(p => p.name === TITLE)
    const server = supplied.find(p => p.name === SERVER)
    const serverValue = server?.value ?? configured?.value ?? ''
    const requirements: HubPlanRequirement[] = [
      { name: 'title', short_name: 'title', parameter_name: TITLE, full_id: TITLE, module: ROOT, depth: 0,
        transitive: false, required: false, missing: false,
        value: title?.value ?? '', value_source: title ? 'provided' : 'empty' },
      { name: 'server', short_name: 'server', parameter_name: SERVER, full_id: SERVER, module: 'example/charts', depth: 1,
        transitive: true, required: true, missing: serverValue === '',
        value: serverValue, value_source: server ? 'provided' : configured?.source ?? 'empty' },
    ]
    return { success: true, applicable: serverValue !== '', requirements, graph: [
      { module: ROOT, version: '0.0.1', depth: 0, direct: true },
      { module: 'example/charts', version: '0.3.0', depth: 1 },
    ] }
  }
}

function openDialog(plan: (args: Supplied) => HubInstallPlan, installedParameters: HubParameter[] = []) {
  hub.listVersions.mockResolvedValue({ items: [] })
  hub.getReadme.mockResolvedValue({ content: '' })
  hub.listDependencies.mockResolvedValue({ dependencies: [{ id: 'app.deps:views', parameters: installedParameters }] })
  hub.planInstall.mockImplementation(async (args: Supplied) => plan(args))
  hub.install.mockImplementation(async (args: Supplied) => {
    if (!plan(args).applicable) throw new KeeperHubError('REQUIREMENTS_MISSING', `Configure required bindings: ${SERVER} (literal)`)
    return { success: true }
  })
  let dialog!: ReturnType<typeof useInstallDialog>
  const wrapper = mount(defineComponent({
    setup() {
      dialog = useInstallDialog({ open: true, mode: 'install', component: ROOT, version: '' }, () => {})
      return () => null
    },
  }))
  return { dialog, wrapper, row: (key: string) => dialog.requirements.value.find(r => r.full_id === key)! }
}

async function install(dialog: ReturnType<typeof useInstallDialog>) {
  dialog.skipScan()
  dialog.primaryAction()
  await vi.waitFor(() => expect(dialog.running.value).toBe(false))
  expect(hub.install).toHaveBeenCalledTimes(1)
  return hub.install.mock.calls[0][0] as Supplied
}

afterEach(() => { vi.clearAllMocks() })

describe('install dialog requirement bindings', () => {
  it('keeps a prefilled transitive binding in the install payload after a re-plan', async () => {
    const { dialog, wrapper, row } = openDialog(planner(), [{ name: 'example.views:server', value: 'app:gateway' }])

    // First plan: the transitive requirement has no value, so the dialog prefills it from an installed hint.
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(row(SERVER).missing).toBe(true)
    expect(dialog.parameterValues.value[SERVER]).toBe('app:gateway')

    // Any edit re-plans. The planner now reports the prefilled value as provided by the dialog.
    dialog.setParameter(row(TITLE), 'Sales')
    await vi.waitFor(() => expect(hub.planInstall).toHaveBeenCalledTimes(2), { timeout: 2000 })
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(hub.planInstall.mock.calls[1][0].requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(row(SERVER)).toMatchObject({ missing: false, value_source: 'provided' })

    const payload = await install(dialog)
    expect(payload.requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(dialog.resultError.value).toBeNull()
    expect(dialog.result.value).toEqual({ success: true })
    wrapper.unmount()
  })

  it.each(['default', 'existing'] as const)('keeps a transitive binding from the %s source locked and unsent', async source => {
    const { dialog, wrapper, row } = openDialog(planner({ value: 'app:gateway', source }))

    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(dialog.requirementReadOnly(row(SERVER))).toBe(true)

    const payload = await install(dialog)
    expect(payload.requirement_bindings).toBeUndefined()
    expect(dialog.result.value).toEqual({ success: true })
    wrapper.unmount()
  })
})
