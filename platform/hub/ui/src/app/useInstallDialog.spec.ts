// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  KeeperHubError, type HubDependency, type HubInstallArgs, type HubInstallPlan, type HubParameter,
  type HubParameterValue, type HubPlanInstallArgs, type HubPlanRequirement,
} from '../keeper-hub.ts'
import { useInstallDialog, type InstallDialogProps } from './useInstallDialog.ts'
import InstallDialog from './InstallDialog.vue'

const hub = vi.hoisted(() => ({
  listVersions: vi.fn(), getReadme: vi.fn(), listDependencies: vi.fn(), planInstall: vi.fn(), install: vi.fn(), scan: vi.fn(),
}))
const proxyOn = vi.hoisted(() => vi.fn((_topic: string, _cb: (msg: unknown) => void) => () => {}))
const toast = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({ api: {}, host: { toast }, on: proxyOn, loadByTagName: async () => {} }))
vi.mock('../keeper-hub.ts', async importOriginal => ({
  ...await importOriginal<typeof import('../keeper-hub.ts')>(), keeperHub: () => hub,
}))

const ROOT = 'example/dashboards'
const TITLE = 'example.dashboards:title'
const LIMITS = 'example.dashboards:limits'
const SERVER = 'example.charts:server'

interface Declared {
  id: string
  module: string
  transitive: boolean
  required: boolean
  default?: HubParameterValue
  expected_type?: HubPlanRequirement['expected_type']
  expected_kind?: string
  suggestions?: HubPlanRequirement['suggestions']
  configured?: { value: string; source: 'default' | 'existing' }
}

const DECLARED: Declared[] = [
  { id: TITLE, module: ROOT, transitive: false, required: false, default: 'Dashboards' },
  { id: LIMITS, module: ROOT, transitive: false, required: false, expected_type: 'object' },
  { id: SERVER, module: 'example/charts', transitive: true, required: true, expected_kind: 'http.router', suggestions: [
    { value: 'app:other', source: 'registry', kind: 'http.router' },
    { value: 'app:gateway', source: 'existing_short', kind: 'http.router' },
  ] },
]

// Mirrors the Keeper planner: an explicit value wins, then the package
// configuration; defaults stay implicit in the install payload, which carries
// only supplied values and the target.
function keeperPlanner(declared: Declared[] = DECLARED) {
  return (request: HubPlanInstallArgs): HubInstallPlan => {
    const supplied = (row: Declared) => [...request.parameters || [], ...request.requirement_bindings || []]
      .find(p => p.name === row.id || (!row.transitive && p.name === row.id.split(':')[1]))
    const requirements: HubPlanRequirement[] = declared.map(row => {
      const given = supplied(row)
      const value = given?.value ?? row.configured?.value ?? row.default ?? ''
      const missing = row.required && value === ''
      return {
        name: row.id.split(':')[1], short_name: row.id.split(':')[1], parameter_name: row.id, full_id: row.id,
        module: row.module, depth: row.transitive ? 1 : 0, transitive: row.transitive, required: row.required,
        expected_type: row.expected_type, expected_kind: row.expected_kind, default: row.default, suggestions: row.suggestions,
        missing, value,
        value_source: given ? 'provided' : row.configured?.source ?? (row.default !== undefined ? 'default' : 'empty'),
      }
    })
    const missing = requirements.filter(row => row.missing).map(row => row.full_id!)
    return {
      success: true, applicable: missing.length === 0, requirements, missing_requirements: missing,
      graph: [{ module: ROOT, version: '0.0.1', depth: 0, direct: true }, { module: 'example/charts', version: '0.3.0', depth: 1 }],
      install_payload: {
        id: request.id || 'app.deps:dashboards', namespace: 'app.deps', component: request.component,
        version: request.version || '>=0.0.1', parameters: request.parameters || [],
        requirement_bindings: request.requirement_bindings || [], migration_policy: request.migration_policy || 'up',
      },
    }
  }
}

function mockHub(plan: ReturnType<typeof keeperPlanner>) {
  hub.listVersions.mockResolvedValue({ items: [] })
  hub.getReadme.mockResolvedValue({ content: '' })
  hub.listDependencies.mockResolvedValue({ dependencies: [{ id: 'app.deps:views', parameters: [{ name: 'example.views:server', value: 'app:gateway' }] }] })
  hub.planInstall.mockImplementation(async (request: HubPlanInstallArgs) => plan(request))
  hub.install.mockImplementation(async (payload: HubInstallArgs) => {
    if (!plan(payload).applicable) throw new KeeperHubError('REQUIREMENTS_MISSING', `Configure required bindings: ${SERVER} (literal)`)
    return { success: true }
  })
}

function openDialog(plan = keeperPlanner(), props: Partial<InstallDialogProps> = {}) {
  mockHub(plan)
  let dialog!: ReturnType<typeof useInstallDialog>
  const wrapper = mount(defineComponent({
    setup() {
      dialog = useInstallDialog({ open: true, mode: 'install', component: ROOT, version: '', ...props }, () => {})
      return () => null
    },
  }))
  return { dialog, wrapper, row: (key: string) => dialog.requirements.value.find(r => r.full_id === key)! }
}

function lastRequest(): HubPlanInstallArgs {
  return hub.planInstall.mock.calls.at(-1)![0]
}

async function replanned(dialog: ReturnType<typeof useInstallDialog>, calls: number) {
  await vi.waitFor(() => expect(hub.planInstall).toHaveBeenCalledTimes(calls), { timeout: 2000 })
  await vi.waitFor(() => expect(dialog.planLoading.value).toBe(false))
}

async function install(dialog: ReturnType<typeof useInstallDialog>) {
  dialog.skipScan()
  dialog.primaryAction()
  await vi.waitFor(() => expect(dialog.running.value).toBe(false))
  expect(hub.install).toHaveBeenCalledTimes(1)
  return hub.install.mock.calls[0][0] as HubInstallArgs
}

afterEach(() => { vi.clearAllMocks() })

describe('install dialog submits the plan Keeper made', () => {
  it.each(['module results', 'HTTP 504'] as const)('shows the timeout and recovery actions for %s', async (shape) => {
    mockHub(keeperPlanner([]))
    const reason = 'The scan reached the configured time budget before reviewing this module.'
    if (shape === 'module results') {
      hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'warnings', scanned: 0, total: 2,
        modules: [[ROOT, '0.0.1'], ['example/charts', '0.3.0']].map(([module, version]) => ({
          module, version, status: 'error', outcome_code: 'TIMEOUT',
          findings: [{ severity: 'warning', title: 'Security review timed out', detail: reason }],
        })),
      })
    } else {
      hub.scan.mockRejectedValueOnce(new KeeperHubError('NETWORK', 'Request failed with status code 504', 504))
    }
    const wrapper = mount(InstallDialog, {
      props: { open: true, mode: 'install', component: ROOT, version: '0.0.1' },
      global: { stubs: {
        NativeDialog: { template: '<div><slot /><slot name="footer" /></div>' },
        PickerSelect: true,
        Icon: true,
      } },
    })
    const button = (label: string) => wrapper.findAll('button').find(b => b.text().trim() === label)!
    await vi.waitFor(() => expect(button('Review scan choice').attributes('disabled')).toBeUndefined())
    await button('Review scan choice').trigger('click')
    await button('Run scan').trigger('click')
    await vi.waitFor(() => expect(wrapper.text()).toContain('The security review timed out.'))
    const explanation = shape === 'module results' ? reason : 'The reviewer did not respond before the deadline.'
    expect(wrapper.text().split(explanation)).toHaveLength(2)
    expect(wrapper.find('.km-finding').exists()).toBe(false)
    expect(button('Retry').attributes('disabled')).toBeUndefined()
    await button('Install anyway').trigger('click')
    await vi.waitFor(() => expect(hub.install).toHaveBeenCalledOnce())
    wrapper.unmount()
  })

  async function scanned(findings: { severity: string; title: string }[], overall: string) {
    mockHub(keeperPlanner([]))
    hub.scan.mockResolvedValueOnce({ success: true, overall_status: overall, scanned: 2, total: 2,
      modules: [
        { module: ROOT, version: '0.0.1', status: overall, findings },
        { module: 'example/charts', version: '0.3.0', status: 'clean', findings: [] },
      ],
    })
    const wrapper = mount(InstallDialog, {
      props: { open: true, mode: 'install', component: ROOT, version: '0.0.1' },
      global: { stubs: {
        NativeDialog: { template: '<div><slot /><slot name="footer" /></div>' },
        PickerSelect: true,
        Icon: true,
      } },
    })
    const button = (label: string) => wrapper.findAll('button').find(b => b.text().trim() === label)
    await vi.waitFor(() => expect(button('Review scan choice')!.attributes('disabled')).toBeUndefined())
    await button('Review scan choice')!.trigger('click')
    await button('Run scan')!.trigger('click')
    return { wrapper, button }
  }

  it('installs a clean module without acknowledgement and keeps notes collapsed', async () => {
    const { wrapper, button } = await scanned([
      { severity: 'info', title: 'Extensive dependencies' },
      { severity: 'info', title: 'Visual builder' },
    ], 'warnings')
    await vi.waitFor(() => expect(wrapper.text()).toContain('found no security risks'))

    expect(wrapper.text()).not.toContain('Security review needs operator attention')
    expect(wrapper.findAll('.km-ack')).toHaveLength(0)
    expect(button('Install anyway')).toBeUndefined()
    const notes = wrapper.find('details.km-adv')
    expect(notes.text()).toContain('Notes (2)')
    expect(notes.attributes('open')).toBeUndefined()
    await button('Install')!.trigger('click')
    await vi.waitFor(() => expect(hub.install).toHaveBeenCalledOnce())
    wrapper.unmount()
  })

  it('asks to acknowledge a warning and shows notes only as context', async () => {
    const { wrapper, button } = await scanned([
      { severity: 'info', title: 'Note' },
      { severity: 'warning', title: 'Open route' },
    ], 'warnings')
    await vi.waitFor(() => expect(wrapper.findAll('.km-ack')).toHaveLength(1))

    expect(wrapper.findAll('.km-finding').filter(f => f.text().includes('Note'))).toHaveLength(1)
    expect(button('Install anyway')).toBeDefined()
    wrapper.unmount()
  })

  it('keeps Skip scan visible in the footer while a scan is pending', async () => {
    mockHub(keeperPlanner([]))
    let completeScan!: (result: unknown) => void
    hub.scan.mockImplementationOnce(() => new Promise(resolve => { completeScan = resolve }))
    const wrapper = mount(InstallDialog, {
      props: { open: true, mode: 'install', component: ROOT, version: '0.0.1' },
      global: { stubs: {
        NativeDialog: { template: '<div><slot /><slot name="footer" /></div>' },
        PickerSelect: true,
        Icon: true,
      } },
    })
    const button = (text: string) => wrapper.findAll('button').find(b => b.text().trim() === text)!
    await vi.waitFor(() => expect(button('Review scan choice').attributes('disabled')).toBeUndefined())
    await button('Review scan choice').trigger('click')
    await button('Run scan').trigger('click')
    expect(button('Waiting for security scan…').attributes('disabled')).toBeDefined()

    await button('Skip scan').trigger('click')
    await button('Install').trigger('click')
    await vi.waitFor(() => expect(hub.install).toHaveBeenCalledOnce())
    completeScan({ success: true })
    wrapper.unmount()
  })

  it('explains why Install is waiting and lets the operator skip an active scan', async () => {
    let rejectScan!: (reason: Error) => void
    hub.scan.mockImplementationOnce(() => new Promise((_, reject) => { rejectScan = reject }))
    const { dialog, wrapper } = openDialog(keeperPlanner([]))
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    const pending = dialog.runScanNow()

    expect(dialog.primaryDisabled.value).toBe(true)
    expect(dialog.primaryLabel.value).toBe('Waiting for security scan…')
    dialog.skipScan()
    dialog.primaryAction()
    await vi.waitFor(() => expect(hub.install).toHaveBeenCalledOnce())

    rejectScan(new KeeperHubError('TIMEOUT', 'Security scan timed out after 120 seconds.', 504))
    await pending
    expect(dialog.scan.value.status).toBe('skipped')
    wrapper.unmount()
  })

  it('shows an unedited missing transitive row as missing and blocks Install until it is bound', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(dialog.requirementMissing(row(SERVER))).toBe(true)
    expect(dialog.requirementValue(row(SERVER))).toBe('')
    expect(lastRequest().requirement_bindings).toBeUndefined()

    dialog.skipScan()
    dialog.primaryAction()
    expect(dialog.blockingSection.value).toBe('requirements')
    expect(hub.install).not.toHaveBeenCalled()

    dialog.setParameter(row(SERVER), 'app:gateway')
    await replanned(dialog, 2)
    expect(lastRequest().requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(row(SERVER)).toMatchObject({ missing: false, value_source: 'provided' })
    const payload = await install(dialog)
    expect(payload).toBe(dialog.plan.value!.install_payload)
    expect(dialog.result.value).toEqual({ success: true })
    wrapper.unmount()
  })

  it('never sends a package default and sends an override as an edit', async () => {
    const { dialog, wrapper, row } = openDialog(keeperPlanner(DECLARED.map(d => d.id === SERVER
      ? { ...d, configured: { value: 'app:gateway', source: 'default' as const } } : d)))
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(dialog.requirementValue(row(TITLE))).toBe('Dashboards')
    expect(dialog.requirementReadOnly(row(TITLE))).toBe(false)
    expect(dialog.requirementReadOnly(row(SERVER))).toBe(true)
    expect(lastRequest().parameters).toBeUndefined()
    expect(dialog.plan.value!.install_payload).toMatchObject({ parameters: [], requirement_bindings: [] })

    dialog.setParameter(row(TITLE), 'Sales')
    await replanned(dialog, 2)
    expect(lastRequest().parameters).toEqual([{ name: TITLE, value: 'Sales' }])
    const payload = await install(dialog)
    expect(payload).toEqual({ id: 'app.deps:dashboards', namespace: 'app.deps', component: ROOT, version: '>=0.0.1',
      parameters: [{ name: TITLE, value: 'Sales' }], requirement_bindings: [], migration_policy: 'up' })
    wrapper.unmount()
  })

  it('previews the planned payload with dry_run only', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    dialog.setParameter(row(SERVER), 'app:gateway')
    await replanned(dialog, 2)
    dialog.preview()
    await vi.waitFor(() => expect(dialog.dryRunning.value).toBe(false))
    expect(hub.install.mock.calls[0][0]).toEqual({ ...dialog.plan.value!.install_payload, dry_run: true })
    wrapper.unmount()
  })

  it('auto-fits the unique short-name suggestion over other candidates and re-plans', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(dialog.canAutoFitRequirement(row(SERVER))).toBe(true)
    dialog.autoFitRequirements()
    await replanned(dialog, 2)
    expect(lastRequest().requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(dialog.planCurrent.value).toBe(true)
    wrapper.unmount()
  })

  it('re-plans an accepted AI suggestion and asks with the current plan request', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    dialog.setParameter(row(TITLE), 'Sales')
    await replanned(dialog, 2)
    const target = new EventTarget()
    let detail!: Record<string, unknown> & { accept: () => void; respond: (result: unknown) => void }
    target.addEventListener('instrumentRequirementResolution', event => {
      detail = (event as CustomEvent).detail
      detail.accept()
      detail.respond({ success: true, parameters: [{ name: SERVER, value: 'app:gateway', reason: 'the gateway router' }] })
    })
    await dialog.resolveRequirementsWithAI(target)
    expect(detail).toMatchObject({ component: ROOT, parameters: [{ name: TITLE, value: 'Sales' }], requirement_bindings: [] })
    expect(Object.keys(dialog.pendingSuggestions.value)).toEqual([SERVER])

    await dialog.acceptSuggestions([SERVER])
    expect(hub.planInstall).toHaveBeenCalledTimes(3)
    expect(lastRequest().requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(row(SERVER).missing).toBe(false)
    wrapper.unmount()
  })

  it('keeps the plan stale while a structured draft is malformed and sends {} as a value', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    dialog.setParameter(row(LIMITS), '{"rate":')
    await replanned(dialog, 2)
    expect(dialog.planCurrent.value).toBe(false)
    expect(dialog.requirementTypeInvalid(row(LIMITS))).toBe(true)
    expect(dialog.requirementValue(row(LIMITS))).toBe('{"rate":')
    expect(dialog.previewDisabled.value).toBe(true)

    dialog.setParameter(row(LIMITS), '{}')
    await replanned(dialog, 3)
    expect(lastRequest().parameters).toEqual([{ name: LIMITS, value: {} }])
    expect(dialog.planCurrent.value).toBe(true)
    expect(dialog.requirementValue(row(LIMITS))).toBe('{}')
    wrapper.unmount()
  })

  it('omits an invalid direct edit from later requests and keeps Install blocked', async () => {
    const { dialog, wrapper, row } = openDialog()
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    dialog.setParameter(row(LIMITS), '[1, 2]')
    await replanned(dialog, 2)
    dialog.setParameter(row(SERVER), 'app:gateway')
    await replanned(dialog, 3)
    expect(lastRequest().parameters).toBeUndefined()
    expect(lastRequest().requirement_bindings).toEqual([{ name: SERVER, value: 'app:gateway' }])
    expect(dialog.plan.value!.install_payload!.parameters).toEqual([])
    expect(dialog.planCurrent.value).toBe(false)
    dialog.skipScan()
    dialog.primaryAction()
    expect(hub.install).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('re-plans a migration policy flip made while the first plan loads', async () => {
    const plan = keeperPlanner(DECLARED.filter(d => d.id !== SERVER))
    const { dialog, wrapper } = openDialog(plan)
    let release!: () => void
    hub.planInstall.mockImplementationOnce((request: HubPlanInstallArgs) =>
      new Promise(resolve => { release = () => resolve(plan(request)) }))
    await vi.waitFor(() => expect(hub.planInstall).toHaveBeenCalledTimes(1))
    expect(lastRequest().migration_policy).toBe('up')
    dialog.migrationPolicy.value = 'none'
    release()
    await replanned(dialog, 2)
    expect(lastRequest().migration_policy).toBe('none')
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    const payload = await install(dialog)
    expect(payload.migration_policy).toBe('none')
    wrapper.unmount()
  })

  it('plans an update from the root and its recorded parameters, replacing an edited one', async () => {
    const installedDep = { id: 'app.deps:dash', component: ROOT, parameters: [
      { name: 'title', value: 'Recorded' }, { name: 'example.dashboards:theme', value: 'dark' },
    ] } as HubDependency
    const { dialog, wrapper, row } = openDialog(keeperPlanner(), { mode: 'update', currentId: 'app.deps:dash', installedDep })
    await replanned(dialog, 1)
    expect(lastRequest()).toMatchObject({ id: 'app.deps:dash', parameters: installedDep.parameters as HubParameter[] })
    expect(dialog.requirementValue(row(TITLE))).toBe('Recorded')

    dialog.setParameter(row(TITLE), 'Sales')
    await replanned(dialog, 2)
    expect(lastRequest().parameters).toEqual([
      { name: 'example.dashboards:theme', value: 'dark' }, { name: TITLE, value: 'Sales' },
    ])
    wrapper.unmount()
  })

  it.each(['default', 'existing'] as const)('shows a transitive binding from the %s source read-only and leaves it implicit', async source => {
    const { dialog, wrapper, row } = openDialog(keeperPlanner(DECLARED.map(d => d.id === SERVER
      ? { ...d, configured: { value: 'app:gateway', source } } : d)))
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    expect(dialog.requirementReadOnly(row(SERVER))).toBe(true)
    expect(dialog.requirementValue(row(SERVER))).toBe('app:gateway')

    const payload = await install(dialog)
    expect(payload.requirement_bindings).toEqual([])
    expect(dialog.result.value).toEqual({ success: true })
    wrapper.unmount()
  })

  it.each(['install', 'update'] as const)('shows the result of an %s that needs a restart with a warning until it is closed', async mode => {
    mockHub(keeperPlanner([]))
    const restart = 'The update is installed, but these services are not running: example:worker. Restart the application to complete it.'
    hub.install.mockRejectedValueOnce(new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true }))
    const onChanged = vi.fn()
    const wrapper = mount(InstallDialog, {
      props: { open: true, mode, component: ROOT, version: '0.0.1', onChanged },
      global: { stubs: {
        NativeDialog: { template: '<div><slot /><slot name="footer" /></div>' },
        PickerSelect: true,
        Icon: true,
      } },
    })
    const button = (label: string) => wrapper.findAll('button').find(b => b.text().trim() === label)
    await vi.waitFor(() => expect(button('Review scan choice')!.attributes('disabled')).toBeUndefined())
    await button('Review scan choice')!.trigger('click')
    await button('Skip scan')!.trigger('click')
    await button(mode === 'update' ? 'Update' : 'Install')!.trigger('click')
    await vi.waitFor(() => expect(wrapper.find('.km-msg-warn[role="alert"]').text()).toContain(restart))
    expect(wrapper.find('.km-panel-ok').text()).toContain('Changes applied successfully.')
    expect(wrapper.find('.km-msg-err').exists()).toBe(false)
    expect(toast).not.toHaveBeenCalled()
    expect(button(mode === 'update' ? 'Update' : 'Install')).toBeUndefined()
    expect(onChanged).not.toHaveBeenCalled()
    await button('Close')!.trigger('click')
    expect(onChanged).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('offers no other version or migration policy while it installs and once it is done', async () => {
    mockHub(keeperPlanner([]))
    hub.listVersions.mockResolvedValue({ items: [{ version: '0.0.2' }, { version: '0.0.1' }] })
    let refuse!: (error: unknown) => void
    hub.install.mockImplementationOnce(() => new Promise((_resolve, reject) => { refuse = reject }))
    const wrapper = mount(InstallDialog, {
      props: { open: true, mode: 'install', component: ROOT, version: '0.0.1' },
      global: { stubs: { NativeDialog: { template: '<div><slot /><slot name="footer" /></div>' }, Icon: true } },
    })
    const button = (label: string) => wrapper.findAll('button').find(b => b.text().trim() === label)!
    const choices = () => [wrapper.get('[role="combobox"][aria-label="Version"]'), button('Pin 0.0.1'), button('Track updates'),
      wrapper.get('[role="combobox"][aria-label="Migration policy"]')].map(control => control.attributes('disabled') === undefined)
    await vi.waitFor(() => expect(button('Review scan choice').attributes('disabled')).toBeUndefined())
    await button('Review scan choice').trigger('click')
    await button('Skip scan').trigger('click')
    expect(choices()).toEqual([true, true, true, true])
    await button('Install').trigger('click')
    await vi.waitFor(() => expect(hub.install).toHaveBeenCalledOnce())
    expect(choices()).toEqual([false, false, false, false])
    refuse(new KeeperHubError('SERVICES_STOPPED', 'Restart the application to complete it.', 500, { installed: true }))
    await vi.waitFor(() => expect(wrapper.text()).toContain('Changes applied successfully.'))
    expect(choices()).toEqual([false, false, false, false])
    wrapper.unmount()
  })

  it('tracks live step progress events and auto-refreshes plan on PLAN_OUTDATED during update', async () => {
    const hubHandlers: Array<(msg: unknown) => void> = []
    proxyOn.mockImplementationOnce((_topic: string, cb: (msg: unknown) => void) => {
      hubHandlers.push(cb)
      return () => {
        const idx = hubHandlers.indexOf(cb)
        if (idx >= 0) hubHandlers.splice(idx, 1)
      }
    })

    const { dialog, wrapper } = openDialog(keeperPlanner(DECLARED.filter(d => d.id !== SERVER)), { mode: 'update', currentId: 'app.deps:dash' })
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    dialog.skipScan()

    let rejectInstall!: (e: unknown) => void
    hub.install.mockImplementationOnce(() => new Promise((_res, rej) => { rejectInstall = rej }))

    dialog.primaryAction()
    await vi.waitFor(() => expect(dialog.running.value).toBe(true))

    for (const cb of hubHandlers) cb({ event: 'hub.install.step', data: { step: 'bootloaders_run', index: 4, total: 5, status: 'running' } })
    expect(dialog.progressPhase.value).toBe('Running bootloaders…')
    expect(dialog.progressStepCounter.value).toEqual({ index: 4, total: 5 })
    expect(dialog.progressPercent.value).toBe(70)

    rejectInstall(new KeeperHubError('PLAN_OUTDATED', 'registry changed', 409))
    await vi.waitFor(() => expect(dialog.running.value).toBe(false))
    expect(dialog.resultCode.value).toBe('PLAN_OUTDATED')
    expect(dialog.resultError.value).toContain('Refreshing the plan')
    // Auto-refreshes the plan for 1-click retry
    await vi.waitFor(() => expect(hub.planInstall).toHaveBeenCalledTimes(2))

    // Preview (dry_run=true) also auto-refreshes when PLAN_OUTDATED is returned
    await vi.waitFor(() => expect(dialog.planCurrent.value).toBe(true))
    hub.install.mockRejectedValueOnce(new KeeperHubError('PLAN_OUTDATED', 'preview drift', 409))
    dialog.preview()
    await vi.waitFor(() => expect(hub.planInstall).toHaveBeenCalledTimes(3))
    wrapper.unmount()
  })
})
