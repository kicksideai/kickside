// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { CONFLICT_MESSAGE, PLAN_OUTDATED_MESSAGE, SCAN_CONCURRENCY, useModuleUpdates } from './useModuleUpdates.ts'
import { KeeperHubError, type keeperHub } from '../keeper-hub.ts'
import type { InstalledRow } from './modules-page.types.ts'

const hubEventListeners: Array<(msg: unknown) => void> = []
vi.mock('@wippy-fe/proxy', () => ({
  on: vi.fn((_topic: string, cb: (msg: unknown) => void) => {
    hubEventListeners.push(cb)
    return () => {
      const idx = hubEventListeners.indexOf(cb)
      if (idx >= 0) hubEventListeners.splice(idx, 1)
    }
  }),
}))

afterEach(() => {
  hubEventListeners.length = 0
  vi.useRealTimers()
})

function fixture(withCycle = false) {
  const rows: InstalledRow[] = [{ id: 'app.deps:independent', namespace: 'app.deps', name: 'independent',
    component: 'example/independent', version: '1.0.0', is_root: true, used_by: [] }]
  if (withCycle) {
    for (const [name, dependent] of [['alpha', 'beta'], ['beta', 'alpha']]) {
      rows.push({ id: `app.deps:${name}`, namespace: 'app.deps', name,
        component: `example/${name}`, version: '1.0.0', is_root: true, used_by: [`example/${dependent}`] })
    }
  }
  for (const row of rows) row.dependencyId = row.id
  const payload = { dependencies: rows.map(row => ({ id: row.id, component: row.component,
    version: '>=1.1.0', parameters: [{ name: 'storage', value: 'app:storage' }] })),
    migration_policy: 'up' as const }
  const plan = { success: true, applicable: true,
    plans: rows.map(row => ({ dependency: row, applicable: true })), install_payload: payload }
  const hub = { planBatchInstall: vi.fn().mockResolvedValue(plan),
    planInstall: vi.fn(),
    install: vi.fn().mockResolvedValue({ success: true }) }
  const refreshAll = vi.fn(async () => {})
  const refreshSelectedDetail = vi.fn(async () => {})
  const showToast = vi.fn()
  // The test supplies only the two Hub operations this update path invokes.
  const updates = useModuleUpdates({ hub: hub as unknown as ReturnType<typeof keeperHub>,
    installed: ref(rows), installedError: ref(null), installedCanUpdate: () => true,
    installedIsRoot: () => true, notifyModulesChanged: vi.fn(), showToast,
    refreshAll, refreshSelectedDetail })
  for (const row of rows) updates.updateScan.value[row.component] = {
    component: row.component, currentVersion: '1.0.0', latestVersion: '1.1.0', status: 'available',
  }
  return { updates, hub, plan, payload, refreshAll, refreshSelectedDetail, showToast }
}

describe('Update all status refresh', () => {
  it('plans the whole graph once and applies exactly the returned bindings', async () => {
    const f = fixture(true)
    await f.updates.updateAllAvailable()
    expect(f.hub.planBatchInstall).toHaveBeenCalledTimes(1)
    expect(f.hub.planBatchInstall).toHaveBeenCalledWith({ dependencies: f.payload.dependencies.map(
      ({ parameters: _parameters, ...dependency }) => dependency), migration_policy: 'up' })
    expect(f.hub.planInstall).not.toHaveBeenCalled()
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.hub.install.mock.calls[0][0]).toBe(f.payload)
    expect(f.updates.updateScan.value['example/alpha'].status).toBe('updated')
    expect(f.refreshAll).toHaveBeenCalledTimes(1)
    expect(f.refreshSelectedDetail).toHaveBeenCalledTimes(1)
    expect(f.updates.updateAllRunning.value).toBe(false)
  })

  it('changes nothing when any root needs settings and names the blocked module', async () => {
    const f = fixture(true)
    f.hub.planBatchInstall.mockResolvedValueOnce({ ...f.plan, applicable: false,
      plans: f.plan.plans.map((plan, index) => index === 1 ? { ...plan, applicable: false,
        missing_requirements: ['example.alpha:storage'] } : plan) })
    await f.updates.updateAllAvailable()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.updates.updateScan.value['example/alpha'].status).toBe('blocked')
    expect(f.updates.updateScan.value['example/independent'].status).toBe('skipped')
    expect(f.showToast).toHaveBeenCalledWith('error', expect.stringContaining('example/alpha: Missing required settings: example.alpha:storage'))
  })

  it('does not apply a plan that refuses without missing settings', async () => {
    const f = fixture()
    f.hub.planBatchInstall.mockResolvedValueOnce({ ...f.plan, applicable: false })
    await f.updates.updateAllAvailable()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.showToast).toHaveBeenCalledWith('error', expect.stringContaining('No modules were changed'))
  })

  it('blocks invalid settings even if the plan incorrectly reports applicability', async () => {
    const f = fixture()
    f.hub.planBatchInstall.mockResolvedValueOnce({ ...f.plan, plans: [{ ...f.plan.plans[0],
      requirements: [{ id: 'example:storage', invalid: true, invalid_reason: 'wrong resource kind' }] }] })
    await f.updates.updateAllAvailable()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.showToast).toHaveBeenCalledWith('error', expect.stringContaining('example:storage: wrong resource kind'))
  })

  it('does not reconstruct an absent install payload', async () => {
    const f = fixture()
    f.hub.planBatchInstall.mockResolvedValueOnce({ ...f.plan, install_payload: undefined })
    await f.updates.updateAllAvailable()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.showToast).toHaveBeenCalledWith('error', 'Update plan returned no install payload')
  })

  it('waits for the batch plan and ignores a second click while it is pending', async () => {
    const f = fixture(true)
    let complete!: (plan: typeof f.plan) => void
    f.hub.planBatchInstall.mockImplementationOnce(() => new Promise(resolve => { complete = resolve }))
    const running = f.updates.updateAllAvailable()
    await f.updates.updateAllAvailable()
    expect(f.hub.planBatchInstall).toHaveBeenCalledTimes(1)
    expect(f.hub.install).not.toHaveBeenCalled()
    complete(f.plan)
    await running
    expect(f.hub.install).toHaveBeenCalledTimes(1)
  })

  it('leaves destination resolution to Keeper for a row without a dependency entry', async () => {
    const f = fixture()
    f.plan.plans[0].dependency.dependencyId = undefined
    f.plan.plans[0].dependency.id = 'example/independent'
    await f.updates.updateAllAvailable()
    expect(f.hub.planBatchInstall.mock.calls[0][0].dependencies[0].id).toBeUndefined()
  })

  it('does not install when planning fails', async () => {
    const f = fixture()
    f.hub.planBatchInstall.mockRejectedValueOnce(new Error('dependency conflict'))
    await f.updates.updateAllAvailable()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.showToast).toHaveBeenCalledWith('error', 'dependency conflict')
    expect(f.updates.updateAllRunning.value).toBe(false)
  })

  it('refreshes after an apply timeout without automatically retrying', async () => {
    const f = fixture()
    f.hub.install.mockRejectedValueOnce(new Error('gateway timeout'))
    await f.updates.updateAllAvailable()
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.refreshAll).toHaveBeenCalledTimes(1)
    expect(f.updates.updateScan.value['example/independent'].status).toBe('failed')
  })

  it('shows modules as updated with a warning when the install is in force and a service is stopped', async () => {
    const f = fixture(true)
    const message = 'The update is installed, but these services are not running: example:worker. Restart the application to complete it.'
    f.hub.install.mockRejectedValueOnce(new KeeperHubError('INTERNAL', message, 500, { installed: true }))
    await f.updates.updateAllAvailable()
    for (const row of f.plan.plans) {
      expect(f.updates.updateScan.value[row.dependency.component].status).toBe('updated')
    }
    expect(f.updates.updateAllError.value).toEqual({ kind: 'warn', message })
    expect(f.showToast).not.toHaveBeenCalledWith('error', expect.anything())
    expect(f.refreshAll).toHaveBeenCalledTimes(1)
  })

  it('reports a refresh failure without replaying or reclassifying committed installs', async () => {
    const f = fixture()
    f.refreshAll.mockRejectedValueOnce(new Error('list unavailable'))
    await f.updates.updateAllAvailable()
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.updates.updateScan.value['example/independent'].status).toBe('updated')
    expect(f.showToast).toHaveBeenLastCalledWith('error', expect.stringContaining('status could not be refreshed'))
    expect(f.updates.updateAllRunning.value).toBe(false)
  })
})

describe('single module update', () => {
  it('plans the root by id and installs exactly the planned payload', async () => {
    const f = fixture()
    const payload = { id: 'app.deps:independent', component: 'example/independent', version: '>=1.1.0',
      parameters: [{ name: 'example.independent:storage', value: 'app:storage' }], migration_policy: 'up' as const }
    f.hub.planInstall.mockResolvedValueOnce({ success: true, applicable: true, requirements: [], install_payload: payload })
    expect(await f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])).toBe(true)
    expect(f.hub.planInstall).toHaveBeenCalledWith({ id: 'app.deps:independent', component: 'example/independent',
      version: '>=1.1.0', migration_policy: 'up' })
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.hub.install.mock.calls[0][0]).toBe(payload)
  })

  it('shows the module as updated with a warning when the install is in force and a service is stopped', async () => {
    const f = fixture()
    const message = 'The update is installed, but these services are not running: example:worker. Restart the application to complete it.'
    f.hub.planInstall.mockResolvedValueOnce({ success: true, applicable: true, requirements: [],
      install_payload: { component: 'example/independent' } })
    f.hub.install.mockRejectedValueOnce(new KeeperHubError('INTERNAL', message, 500, { installed: true }))
    expect(await f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])).toBe(true)
    expect(f.updates.updateScan.value['example/independent'].status).toBe('updated')
    expect(f.updates.updateAllError.value).toEqual({ kind: 'warn', message })
    expect(f.showToast).not.toHaveBeenCalledWith('error', expect.anything())
    expect(f.refreshAll).toHaveBeenCalledTimes(1)
  })

  it.each([
    ['a non-applicable plan', { applicable: false }],
    ['an invalid row', { applicable: true, requirements: [{ id: 'example:storage', invalid: true }] }],
    ['a missing row', { applicable: true, requirements: [{ full_id: 'example:storage', missing: true }] }],
  ])('blocks %s', async (_case, verdict) => {
    const f = fixture()
    f.hub.planInstall.mockResolvedValueOnce({ success: true, install_payload: { component: 'example/independent' }, ...verdict })
    expect(await f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])).toBe(false)
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.updates.updateScan.value['example/independent'].status).toBe('blocked')
  })
})

function appFixture(version: string, offerKeeper = false) {
  const app = { id: 'app.deps:kickside', namespace: 'app.deps', name: 'kickside',
    component: 'kickside/kickside', version: '0.2.46', dependencyId: 'app.deps:kickside', is_root: true, used_by: [] }
  const keeper = { id: 'app.deps:keeper', namespace: 'app.deps', name: 'keeper', component: 'keeper/keeper',
    version, dependencyId: 'app.deps:keeper', is_root: true, used_by: [],
    parameters: [{ name: 'keeper.hub:api_router', value: 'app:api' }] }
  const state = {
    success: true, dependencies: [keeper, app],
    modules: [{ name: keeper.component, version }, { name: app.component, version: app.version }],
  }
  const payload = { dependencies: [{ id: keeper.id, component: keeper.component,
    version: '>=0.5.116', parameters: keeper.parameters }], migration_policy: 'up' as const }
  const appPayload = { component: app.component, version: '>=0.2.47', parameters: [{ name: 'title', value: 'Local title' }] }
  const appPlan = { success: true, applicable: true, dependency: app, install_payload: appPayload }
  const events: string[] = []
  const hub = {
    listDependencies: vi.fn(async () => state),
    securityProjectionStatus: vi.fn(async () => ({ current: true })),
    planInstall: vi.fn(async () => {
      events.push('plan-app')
      return appPlan
    }),
    planBatchInstall: vi.fn(async (body: { dependencies: { component: string }[] }) => {
      events.push('plan-' + body.dependencies.map(row => row.component).join(','))
      if (body.dependencies.length === 1 && body.dependencies[0].component === keeper.component) {
        return { success: true, applicable: true, install_payload: payload,
          plans: [{ success: true, applicable: true, dependency: keeper, graph: [{ module: keeper.component, version: '0.5.116' }] }] }
      }
      return { success: true, applicable: true, install_payload: body, plans: [appPlan] }
    }),
    install: vi.fn(async (body: { component?: string, dependencies?: { component: string }[] }) => {
      if (body.dependencies?.length === 1 && body.dependencies[0].component === keeper.component) {
        events.push('apply-keeper')
        state.modules[0].version = '0.5.116'
      } else {
        events.push('apply-app')
      }
      return { success: true }
    }),
  }
  const showToast = vi.fn()
  const updates = useModuleUpdates({ hub: hub as unknown as ReturnType<typeof keeperHub>,
    installed: ref([app, keeper]), installedError: ref(null), installedCanUpdate: () => true,
    installedIsRoot: () => true, notifyModulesChanged: vi.fn(), showToast,
    refreshAll: async () => {}, refreshSelectedDetail: async () => {} })
  updates.updateScan.value[app.component] = { component: app.component, currentVersion: app.version,
    latestVersion: '0.2.47', status: 'available' }
  if (offerKeeper) updates.updateScan.value[keeper.component] = { component: keeper.component, currentVersion: version,
    latestVersion: '0.5.116', status: 'available' }
  return { app, keeper, state, payload, appPlan, appPayload, events, hub, updates, showToast }
}

describe('KickSide updates across the Keeper safety floor', () => {
  it('stages and verifies Keeper before replanning a single App update, even with only App offered', async () => {
    const f = appFixture('0.5.115')
    expect(f.updates.availableUpdates.value.map(row => row.component)).toEqual(['kickside/kickside'])
    expect(await f.updates.updateInstalledDependency(f.app)).toBe(true)
    expect(f.events).toEqual(['plan-app', 'plan-keeper/keeper', 'apply-keeper', 'plan-app', 'apply-app'])
    expect(f.hub.install.mock.calls[0][0]).toBe(f.payload)
    expect(f.hub.install.mock.calls[1][0]).toBe(f.appPayload)
    expect(f.hub.listDependencies).toHaveBeenCalledTimes(2)
    expect(f.hub.securityProjectionStatus).toHaveBeenCalledTimes(1)
  })

  it.each(['one module', 'all modules'] as const)('goes on after a Keeper step that needs a restart and says so, updating %s', async (which) => {
    const f = appFixture('0.5.115', which === 'all modules')
    const restart = 'The update is installed, but these services are not running: keeper.logger:service. Restart the application to complete it.'
    f.hub.install.mockImplementationOnce(async () => {
      f.events.push('apply-keeper')
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true })
    })
    if (which === 'one module') await f.updates.updateInstalledDependency(f.app)
    else await f.updates.updateAllAvailable()
    expect(f.events.at(-1)).toBe('apply-app')
    expect(f.updates.updateScan.value['kickside/kickside'].status).toBe('updated')
    expect(f.updates.updateScan.value['keeper/keeper'].status).toBe('updated')
    expect(f.updates.updateAllError.value).toEqual({ kind: 'warn', message: restart })
    expect(f.showToast).not.toHaveBeenCalledWith('error', expect.anything())
  })

  it('names the restart when the App update fails after a Keeper step that needs one', async () => {
    const f = appFixture('0.5.115')
    const restart = 'The update is installed, but these services are not running: keeper.logger:service. Restart the application to complete it.'
    f.hub.install.mockImplementationOnce(async () => {
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true })
    }).mockRejectedValueOnce(new Error('publish failed'))
    await f.updates.updateInstalledDependency(f.app)
    expect(f.updates.updateScan.value['kickside/kickside']).toMatchObject({
      status: 'failed', message: `Keeper was updated. ${restart} publish failed`,
    })
  })

  it.each([
    ['one module', 'PLAN_OUTDATED', PLAN_OUTDATED_MESSAGE],
    ['one module', 'CONFLICT', CONFLICT_MESSAGE],
    ['all modules', 'PLAN_OUTDATED', PLAN_OUTDATED_MESSAGE],
    ['all modules', 'CONFLICT', CONFLICT_MESSAGE],
  ] as const)('keeps the restart notice of the Keeper step when the App install is refused, updating %s: %s', async (which, code, retry) => {
    const f = appFixture('0.5.115', which === 'all modules')
    const restart = 'The update is installed, but these services are not running: keeper.logger:service. Restart the application to complete it.'
    f.hub.install.mockImplementationOnce(async () => {
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true })
    }).mockRejectedValueOnce(new KeeperHubError(code, code === 'CONFLICT' ? 'Operation already in progress' : 'registry changed', 409))
    if (which === 'one module') await f.updates.updateInstalledDependency(f.app)
    else await f.updates.updateAllAvailable()
    const message = `Keeper was updated. ${restart} ${retry}`
    expect(f.updates.updateAllError.value).toEqual({ kind: 'warn', code, message })
    expect(f.showToast).toHaveBeenCalledWith('error', message)
    expect(f.updates.updateScan.value['kickside/kickside'].status).toBe('available')
  })

  it.each(['one module', 'all modules'] as const)('shows the restart messages of both the Keeper and the App step, updating %s', async (which) => {
    const f = appFixture('0.5.115', which === 'all modules')
    const stopped = (service: string) => `The update is installed, but these services are not running: ${service}. Restart the application to complete it.`
    f.hub.install.mockImplementationOnce(async () => {
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', stopped('keeper.logger:service'), 500, { installed: true })
    }).mockRejectedValueOnce(new KeeperHubError('SERVICES_STOPPED', stopped('example:worker'), 500, { installed: true }))
    if (which === 'one module') await f.updates.updateInstalledDependency(f.app)
    else await f.updates.updateAllAvailable()
    expect(f.updates.updateAllError.value).toEqual({
      kind: 'warn', message: `${stopped('keeper.logger:service')} ${stopped('example:worker')}`,
    })
  })

  it.each(['one module', 'all modules'] as const)('keeps the restart message on the Keeper row through a new attempt, updating %s', async (which) => {
    const f = appFixture('0.5.115', which === 'all modules')
    const restart = 'The update is installed, but these services are not running: keeper.logger:service. Restart the application to complete it.'
    f.hub.install.mockImplementationOnce(async () => {
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true })
    }).mockRejectedValueOnce(new KeeperHubError('PLAN_OUTDATED', 'registry changed', 409))
    const update = () => which === 'one module' ? f.updates.updateInstalledDependency(f.app) : f.updates.updateAllAvailable()
    await update()
    await update()
    expect(f.updates.updateScan.value['kickside/kickside'].status).toBe('updated')
    expect(f.updates.updateScan.value['keeper/keeper']).toMatchObject({ status: 'updated', message: restart })
  })

  it('shows a restart message once when the Keeper and the App step report the same one', async () => {
    const f = appFixture('0.5.115')
    const restart = 'The update is installed, but these services are not running: example:worker. Restart the application to complete it.'
    f.hub.install.mockImplementationOnce(async () => {
      f.state.modules[0].version = '0.5.116'
      throw new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true })
    }).mockRejectedValueOnce(new KeeperHubError('SERVICES_STOPPED', restart, 500, { installed: true }))
    await f.updates.updateInstalledDependency(f.app)
    expect(f.updates.updateAllError.value).toEqual({ kind: 'warn', message: restart })
  })

  it('preflights all roots and discards the old batch after staging Keeper', async () => {
    const f = appFixture('0.5.114', true)
    await f.updates.updateAllAvailable()
    expect(f.events).toEqual(['plan-kickside/kickside,keeper/keeper', 'plan-keeper/keeper',
      'apply-keeper', 'plan-kickside/kickside', 'apply-app'])
    expect(f.hub.install.mock.calls[0][0]).toBe(f.payload)
    expect(f.hub.install.mock.calls[1][0].dependencies?.map(row => row.component)).toEqual(['kickside/kickside'])
    expect(f.showToast).toHaveBeenCalledWith('ok', 'Updated 2 modules')
  })

  it('blocks known missing App settings before staging Keeper', async () => {
    const f = appFixture('0.5.114')
    f.hub.planInstall.mockResolvedValueOnce({ ...f.appPlan, applicable: false,
      missing_requirements: ['app:storage'] } as typeof f.appPlan)
    expect(await f.updates.updateInstalledDependency(f.app)).toBe(false)
    expect(f.hub.planBatchInstall).not.toHaveBeenCalled()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.updates.updateScan.value[f.app.component].message).toContain('app:storage')
  })

  it('leaves a completed Keeper prerequisite in place if the new App plan is blocked', async () => {
    const f = appFixture('0.5.115')
    f.hub.planInstall.mockResolvedValueOnce(f.appPlan).mockResolvedValueOnce({ ...f.appPlan, applicable: false })
    expect(await f.updates.updateInstalledDependency(f.app)).toBe(false)
    expect(f.events).toEqual(['plan-keeper/keeper', 'apply-keeper'])
    expect(f.updates.updateScan.value[f.keeper.component].status).toBe('updated')
    expect(f.updates.updateScan.value[f.app.component].message).toContain('Keeper was updated')
  })

  it('uses the ordinary batch path once the actual Keeper is safe', async () => {
    const f = appFixture('0.5.116')
    f.state.dependencies[0].version = '>=0.5.114'
    await f.updates.updateAllAvailable()
    expect(f.events).toEqual(['plan-kickside/kickside', 'apply-app'])
    expect(f.hub.securityProjectionStatus).not.toHaveBeenCalled()
  })
})

describe('KS-58 update scan concurrency, live stage progress, and conflict handling', () => {
  it('scans installed roots with bounded concurrency and tracks progress counts', async () => {
    const total = 10
    const rows: InstalledRow[] = Array.from({ length: total }, (_, i) => ({
      id: `app.deps:m${i}`, namespace: 'app.deps', name: `m${i}`,
      component: `example/m${i}`, version: '1.0.0', dependencyId: `app.deps:m${i}`,
      is_root: true, used_by: [],
    }))
    let active = 0
    let peak = 0
    const resolvers: Array<() => void> = []
    const hub = {
      listVersions: vi.fn((component: string) => {
        active++
        peak = Math.max(peak, active)
        return new Promise<{ items: { version: string; is_latest?: boolean }[] }>(resolve => {
          resolvers.push(() => {
            active--
            const isOutdated = component === 'example/m0' || component === 'example/m9'
            resolve({ items: [{ version: isOutdated ? '1.2.0' : '1.0.0', is_latest: true }] })
          })
        })
      }),
    }
    const showToast = vi.fn()
    const updates = useModuleUpdates({
      hub: hub as unknown as ReturnType<typeof keeperHub>,
      installed: ref(rows), installedError: ref(null), installedCanUpdate: () => true,
      installedIsRoot: () => true, notifyModulesChanged: vi.fn(), showToast,
      refreshAll: async () => {}, refreshSelectedDetail: async () => {},
    })

    const scanPromise = updates.scanInstalledUpdates()
    expect(updates.updateScanLoading.value).toBe(true)
    expect(updates.scanProgress.value).toEqual({ done: 0, total })
    expect(updates.updateProgressLabel.value).toBe(`Scanning 0 / ${total}…`)
    expect(peak).toBe(SCAN_CONCURRENCY)

    // Drain waves until every request resolves.
    while (resolvers.length > 0) {
      const next = resolvers.shift()!
      next()
      await Promise.resolve()
      await Promise.resolve()
    }
    await scanPromise

    expect(peak).toBeLessThanOrEqual(SCAN_CONCURRENCY)
    expect(updates.updateScanLoading.value).toBe(false)
    expect(updates.scanProgress.value).toBeNull()
    expect(updates.availableUpdates.value.map(r => r.component).sort()).toEqual(['example/m0', 'example/m9'])
    expect(showToast).toHaveBeenCalledWith('ok', 'Found 2 updates')
  })

  it('tracks live stage labels, elapsed seconds, and keeper.hub realtime events during batch updates', async () => {
    vi.useFakeTimers()
    const f = fixture(true)
    let resolveInstall!: (v: { success: boolean }) => void
    f.hub.install.mockImplementationOnce(() => new Promise(resolve => { resolveInstall = resolve }))

    const running = f.updates.updateAllAvailable()
    await Promise.resolve()
    await Promise.resolve()
    expect(f.updates.updateStage.value).toBe('Applying changeset…')
    expect(hubEventListeners.length).toBe(1)

    vi.advanceTimersByTime(3200)
    expect(f.updates.updateElapsedSec.value).toBe(3)

    hubEventListeners[0]({ event: 'hub.migrations.started' })
    expect(f.updates.updateStage.value).toBe('Running migrations…')
    hubEventListeners[0]({ data: { event: 'hub.migrations.finished' } })
    expect(f.updates.updateStage.value).toBe('Migrations applied')

    resolveInstall({ success: true })
    await running

    expect(f.updates.updateStage.value).toBe('')
    expect(f.updates.updateElapsedSec.value).toBe(0)
    expect(hubEventListeners.length).toBe(0)
  })

  it('handles CONFLICT / operation already in progress without marking rows failed', async () => {
    const f = fixture(true)
    f.hub.install.mockRejectedValueOnce(
      new KeeperHubError('CONFLICT', 'registry publish failed: Operation already in progress: apply_changes Additional Info: Please try again later', 409),
    )

    await f.updates.updateAllAvailable()

    for (const row of ['example/independent', 'example/alpha', 'example/beta']) {
      expect(f.updates.updateScan.value[row].status).toBe('available')
      expect(f.updates.updateScan.value[row].message).toBeUndefined()
    }
    expect(f.updates.updateAllError.value).toEqual({
      kind: 'warn',
      code: 'CONFLICT',
      message: CONFLICT_MESSAGE,
    })
    expect(f.showToast).toHaveBeenCalledWith('error', CONFLICT_MESSAGE)
  })

  it('treats plain "Operation already in progress" errors as non-destructive conflicts on single updates too', async () => {
    const f = fixture()
    f.hub.planInstall.mockRejectedValueOnce(new Error('Operation already in progress: apply_changes'))
    expect(await f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])).toBe(false)
    expect(f.updates.updateScan.value['example/independent'].status).toBe('available')
    expect(f.updates.updateAllError.value?.kind).toBe('warn')
    expect(f.updates.updateAllError.value?.message).toBe(CONFLICT_MESSAGE)
  })

  it('tracks live step progress, determinate percent, reassurance, and refreshes after Update one', async () => {
    vi.useFakeTimers()
    const f = fixture()
    const payload = { id: 'app.deps:independent', component: 'example/independent', version: '>=1.1.0',
      migration_policy: 'up' as const, plan_id: 'abc123' }
    f.hub.planInstall.mockResolvedValueOnce({ success: true, applicable: true, requirements: [], install_payload: payload })
    let resolveInstall!: (v: { success: boolean }) => void
    f.hub.install.mockImplementationOnce(() => new Promise(resolve => { resolveInstall = resolve }))

    const running = f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])
    await Promise.resolve()
    await Promise.resolve()

    expect(f.updates.updatingComponent.value).toBe('example/independent')
    expect(f.updates.updateBusy.value).toBe(true)
    expect(f.updates.updateOperationTitle.value).toBe('Updating example/independent → 1.1.0')
    expect(f.updates.updateStage.value).toBe('Applying changeset…')
    expect(hubEventListeners.length).toBe(1)

    hubEventListeners[0]({ event: 'hub.install.step', data: { step: 'governance_apply', index: 2, total: 5, status: 'running' } })
    expect(f.updates.updateStage.value).toBe('Applying changeset…')
    expect(f.updates.updateStepCounter.value).toEqual({ index: 2, total: 5 })
    expect(f.updates.updateProgressPercent.value).toBe(30)

    hubEventListeners[0]({ event: 'hub.install.step', data: { step: 'migrations_up', index: 3, total: 5, status: 'running' } })
    expect(f.updates.updateStage.value).toBe('Running migrations…')
    expect(f.updates.updateStepCounter.value).toEqual({ index: 3, total: 5 })
    expect(f.updates.updateProgressPercent.value).toBe(50)

    vi.advanceTimersByTime(13_000)
    expect(f.updates.updateElapsedSec.value).toBe(13)
    expect(f.updates.updateReassurance.value).toContain('Keep this page open')

    hubEventListeners[0]({ event: 'hub.install.step', data: { step: 'bootloaders_run', index: 4, total: 5, status: 'running' } })
    expect(f.updates.updateStage.value).toBe('Running bootloaders…')
    hubEventListeners[0]({ event: 'hub.install.step', data: { step: 'services_check', index: 5, total: 5, status: 'ok' } })
    expect(f.updates.updateStage.value).toBe('Checking services…')
    expect(f.updates.updateProgressPercent.value).toBe(96)

    resolveInstall({ success: true })
    expect(await running).toBe(true)

    expect(f.updates.updatingComponent.value).toBeNull()
    expect(f.updates.updateBusy.value).toBe(false)
    expect(f.updates.updateStage.value).toBe('')
    expect(f.updates.updateStepCounter.value).toBeNull()
    expect(f.updates.updateProgressPercent.value).toBeNull()
    expect(f.refreshAll).toHaveBeenCalledTimes(1)
    expect(f.refreshSelectedDetail).toHaveBeenCalledTimes(1)
    expect(f.showToast).toHaveBeenCalledWith('ok', 'Updated example/independent to 1.1.0')
  })

  it('handles Keeper install lock message "another Hub install is still running" and PLAN_OUTDATED cleanly', async () => {
    const f1 = fixture(true)
    f1.hub.install.mockRejectedValueOnce(new KeeperHubError('CONFLICT', 'another Hub install is still running', 409))
    await f1.updates.updateAllAvailable()
    expect(f1.updates.updateScan.value['example/alpha'].status).toBe('available')
    expect(f1.updates.updateAllError.value).toEqual({ kind: 'warn', code: 'CONFLICT', message: CONFLICT_MESSAGE })

    const f2 = fixture()
    const payload = { id: 'app.deps:independent', component: 'example/independent', version: '>=1.1.0', migration_policy: 'up' as const }
    f2.hub.planInstall.mockResolvedValueOnce({ success: true, applicable: true, requirements: [], install_payload: payload })
    f2.hub.install.mockRejectedValueOnce(new KeeperHubError('PLAN_OUTDATED', 'registry moved', 409))
    expect(await f2.updates.updateInstalledDependency(f2.updates.availableUpdates.value[0])).toBe(false)
    expect(f2.updates.updateScan.value['example/independent'].status).toBe('available')
    expect(f2.updates.updateAllError.value?.kind).toBe('warn')
    expect(f2.updates.updateAllError.value?.code).toBe('PLAN_OUTDATED')

    // Planning-time PLAN_OUTDATED on Update one is also treated uniformly as retryable drift.
    const f3 = fixture()
    f3.hub.planInstall.mockRejectedValueOnce(new KeeperHubError('PLAN_OUTDATED', 'registry moved during plan', 409))
    expect(await f3.updates.updateInstalledDependency(f3.updates.availableUpdates.value[0])).toBe(false)
    expect(f3.updates.updateScan.value['example/independent'].status).toBe('available')
    expect(f3.updates.updateAllError.value?.kind).toBe('warn')
    expect(f3.updates.updateAllError.value?.code).toBe('PLAN_OUTDATED')
  })

  it('prevents Update one from starting mid-scan and uses resolved plan version in success toast', async () => {
    const f = fixture()
    const versionResolvers: Array<() => void> = []
    ;(f.hub as any).listVersions = vi.fn(() => new Promise(resolve => {
      versionResolvers.push(() => resolve({ items: [{ version: '1.1.0', is_latest: true }] }))
    }))

    const scanPromise = f.updates.scanInstalledUpdates()
    expect(f.updates.updateScanLoading.value).toBe(true)
    // Mutual exclusion: Update one cannot start while a scan is in flight.
    expect(await f.updates.updateInstalledDependency({
      id: 'app.deps:independent', namespace: 'app.deps', name: 'independent',
      component: 'example/independent', version: '1.0.0', dependencyId: 'app.deps:independent',
      is_root: true, used_by: [],
    })).toBe(false)
    expect(f.hub.planInstall).not.toHaveBeenCalled()

    versionResolvers.forEach(r => r())
    await scanPromise

    // When a newer version resolves during planning (1.2.0 > scanned 1.1.0), toast & row report 1.2.0.
    const payload = { id: 'app.deps:independent', component: 'example/independent', version: '>=1.1.0', migration_policy: 'up' as const }
    f.hub.planInstall.mockResolvedValueOnce({
      success: true, applicable: true, requirements: [],
      graph: [{ module: 'example/independent', version: '1.2.0', direct: true }],
      install_payload: payload,
    })
    expect(await f.updates.updateInstalledDependency(f.updates.availableUpdates.value[0])).toBe(true)
    expect(f.updates.updateScan.value['example/independent'].currentVersion).toBe('1.2.0')
    expect(f.showToast).toHaveBeenCalledWith('ok', 'Updated example/independent to 1.2.0')
  })

  it('uses indeterminate refresh progress and clears stepCounter after failed batch install', async () => {
    const f = fixture(true)
    let releaseRefresh!: () => void
    f.refreshAll.mockImplementationOnce(() => new Promise<void>(resolve => { releaseRefresh = resolve }))
    let rejectInstall!: (e: unknown) => void
    f.hub.install.mockImplementationOnce(() => new Promise((_res, rej) => { rejectInstall = rej }))

    const running = f.updates.updateAllAvailable()
    await Promise.resolve()
    await Promise.resolve()
    hubEventListeners[0]({ event: 'hub.install.step', data: { operation_id: 'op-b1', step: 'migrations_up', index: 3, total: 5, status: 'running', dependencies: [{ component: 'example/alpha' }] } })
    expect(f.updates.updateStepCounter.value).toEqual({ index: 3, total: 5 })

    rejectInstall(new Error('migration failed'))
    await Promise.resolve()
    await Promise.resolve()
    // Refresh after failure must NOT show 98% or stale Step 3/5!
    expect(f.updates.updateStage.value).toBe('Refreshing module status…')
    expect(f.updates.updateProgressPercent.value).toBeNull()
    expect(f.updates.updateStepCounter.value).toBeNull()

    releaseRefresh()
    await running
  })
})
