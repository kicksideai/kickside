// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { HubInstallPlan, HubModuleListItem, keeperHub } from '../keeper-hub.ts'
import { useOnboardingInstallQueue } from './useOnboardingInstallQueue.ts'

const COMPONENT = 'example/crm'

function fixture(plan: HubInstallPlan) {
  const module: HubModuleListItem = { full_name: COMPONENT } as HubModuleListItem
  const hub = {
    securityProjectionStatus: vi.fn().mockResolvedValue({ current: true }),
    planInstall: vi.fn().mockResolvedValue(plan),
    install: vi.fn().mockResolvedValue({ success: true }),
  }
  const error = ref('')
  const queue = useOnboardingInstallQueue({
    hub: hub as unknown as ReturnType<typeof keeperHub>,
    installed: ref(new Set<string>()), installedCount: ref(0), error,
    selectableCandidates: () => [module], candidateKey: m => String(m.full_name).toLowerCase(),
    candidateById: id => id === COMPONENT ? module : null, queuedLabel: id => id,
    profileParameters: () => [{ name: 'example.crm:region', value: 'eu' }],
    loadInstalled: async () => {}, apiMessage: (cause, fallback) => cause instanceof Error ? cause.message : fallback,
  })
  queue.toggleQueued(module)
  return { queue, hub, error }
}

describe('onboarding install queue', () => {
  it('plans the profile intent and installs exactly the planned payload', async () => {
    const payload = { id: 'app.deps:crm', component: COMPONENT, version: '>=1.0.0',
      parameters: [{ name: 'example.crm:region', value: 'eu' }], migration_policy: 'up' as const }
    const f = fixture({ success: true, applicable: true, requirements: [], install_payload: payload })
    await f.queue.startQueue()
    expect(f.hub.planInstall).toHaveBeenCalledWith({ component: COMPONENT, migration_policy: 'up',
      parameters: [{ name: 'example.crm:region', value: 'eu' }] })
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.hub.install.mock.calls[0][0]).toBe(payload)
    expect(f.queue.queueLedger.value[0].status).toBe('installed')
  })

  it('does not install a plan Keeper reports as not applicable', async () => {
    const f = fixture({ success: true, applicable: false, requirements: [
      { full_id: 'example.crm:target_db', missing: true },
    ], install_payload: { component: COMPONENT } })
    await f.queue.startQueue()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.queue.queueLedger.value[0]).toMatchObject({ status: 'failed' })
    expect(f.queue.queueLedger.value[0].message).toContain('example.crm:target_db')
  })
})

describe('onboarding install queue from the reviewed plan', () => {
  it('installs an offer and its switched-on add-on with their declared bindings', async () => {
    const { normalizeOnboardingProfiles, ONBOARDING_PROFILE_TYPE } = await import('../onboardingProfiles.ts')
    const { initialSelection, plannedPackages, toggleAddon } = await import('../onboardingSelection.ts')
    const profiles = normalizeOnboardingProfiles([{
      id: 'docs', meta: { type: ONBOARDING_PROFILE_TYPE }, profile: 'docs', title: 'Read documents', selected: true,
      packages: [{ component: 'example/library', title: 'Library', parameters: [{ name: 'example.library:db', value: 'app:db' }] }],
      addons: [{ component: 'example/extract', title: 'Extract', parameters: [{ name: 'example.extract:limit', value: 5 }] }],
    }])
    const planned = plannedPackages(profiles, toggleAddon(initialSelection(profiles), 'docs', 'example/extract'),
      { known: true, keys: new Set() }, {})
    const modules = planned.map(row => ({ full_name: row.component }) as HubModuleListItem)
    const parameters = new Map(planned.map(row => [row.component, row.parameters]))
    const hub = {
      securityProjectionStatus: vi.fn().mockResolvedValue({ current: true }),
      planInstall: vi.fn().mockImplementation(async args => ({ success: true, applicable: true, requirements: [], install_payload: args })),
      install: vi.fn().mockResolvedValue({ success: true }),
    }
    const queue = useOnboardingInstallQueue({
      hub: hub as unknown as ReturnType<typeof keeperHub>,
      installed: ref(new Set<string>()), installedCount: ref(0), error: ref(''),
      selectableCandidates: () => modules, candidateKey: m => String(m.full_name).toLowerCase(),
      candidateById: id => modules.find(m => m.full_name === id) || null, queuedLabel: id => id,
      profileParameters: id => parameters.get(id), loadInstalled: async () => {},
      apiMessage: (cause, fallback) => cause instanceof Error ? cause.message : fallback,
    })
    queue.queue.value = planned.map(row => row.component)

    await queue.startQueue()

    expect(hub.planInstall.mock.calls.map(call => call[0])).toEqual([
      { component: 'example/library', migration_policy: 'up', parameters: [{ name: 'example.library:db', value: 'app:db' }] },
      { component: 'example/extract', migration_policy: 'up', parameters: [{ name: 'example.extract:limit', value: 5 }] },
    ])
    expect(queue.queueLedger.value.map(item => item.status)).toEqual(['installed', 'installed'])
  })
})
