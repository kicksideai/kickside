// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { HubInstallPlan, HubModuleListItem, keeperHub } from '@hub/keeper-hub.ts'
import { useInstallQueue } from '../../src/instruments/useInstallQueue.ts'

const COMPONENT = 'example/crm'
const DESCRIPTOR = 'example.crm:required_setup'

function fixture(plan: HubInstallPlan, options: { installed?: string[]; setups?: Record<string, string[]> } = {}) {
  const module: HubModuleListItem = { full_name: COMPONENT } as HubModuleListItem
  const hub = {
    securityProjectionStatus: vi.fn().mockResolvedValue({ current: true }),
    planInstall: vi.fn().mockResolvedValue(plan),
    install: vi.fn().mockResolvedValue({ success: true }),
    requiredSetupStatus: vi.fn().mockResolvedValue({ success: true, ready: false, status: 'pending' }),
    applyRequiredSetup: vi.fn().mockResolvedValue({ success: true, ready: true, status: 'ready' }),
  }
  hub.requiredSetupStatus
    .mockResolvedValueOnce({ success: true, ready: false, status: 'pending' })
    .mockResolvedValue({ success: true, ready: true, status: 'ready' })
  const progress = {
    setups: options.setups || {},
    recordRoots: vi.fn().mockResolvedValue(undefined),
    recordSetups: vi.fn().mockResolvedValue(undefined),
    clearSetups: vi.fn().mockResolvedValue(undefined),
  }
  const error = ref('')
  const queue = useInstallQueue({
    hub: hub as unknown as ReturnType<typeof keeperHub>,
    installed: ref(new Set<string>(options.installed || [])), installedCount: ref(0), error,
    selectableCandidates: () => [module], candidateKey: m => String(m.full_name).toLowerCase(),
    candidateById: id => id === COMPONENT ? module : null, queuedLabel: id => id,
    profileParameters: () => [{ name: 'example.crm:region', value: 'eu' }],
    loadInstalled: async () => {}, apiMessage: (cause, fallback) => cause instanceof Error ? cause.message : fallback,
    progress,
  })
  queue.toggleQueued(module)
  return { queue, hub, error, progress }
}

describe('install queue', () => {
  it('plans the profile intent and submits exactly the install payload Keeper planned', async () => {
    const payload = { id: 'app.deps:crm', component: COMPONENT, version: '>=1.0.0',
      parameters: [{ name: 'example.crm:region', value: 'eu' }], migration_policy: 'up' as const }
    const f = fixture({ success: true, applicable: true, requirements: [], install_payload: payload })
    await f.queue.startQueue()
    expect(f.hub.planInstall).toHaveBeenCalledWith({ component: COMPONENT, migration_policy: 'up',
      parameters: [{ name: 'example.crm:region', value: 'eu' }] })
    expect(f.hub.install).toHaveBeenCalledTimes(1)
    expect(f.hub.install.mock.calls[0][0]).toBe(payload)
    expect(f.progress.recordRoots).toHaveBeenCalledWith([COMPONENT])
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

  it('records required setup before installing and clears it once the setup is ready', async () => {
    const payload = { component: COMPONENT, version: '>=1.0.0' }
    const f = fixture({ success: true, applicable: true, install_payload: payload, requirements: [
      { name: 'required_setup', value: `registry:v1:${DESCRIPTOR}` },
    ] })
    await f.queue.startQueue()
    expect(f.progress.recordSetups).toHaveBeenCalledWith(COMPONENT, [DESCRIPTOR])
    expect(f.progress.recordSetups.mock.invocationCallOrder[0]).toBeLessThan(f.hub.install.mock.invocationCallOrder[0])
    expect(f.hub.applyRequiredSetup).toHaveBeenCalledWith(DESCRIPTOR)
    expect(f.progress.clearSetups).toHaveBeenCalledWith(COMPONENT)
    expect(f.queue.queueLedger.value[0].status).toBe('installed')
  })

  it('resumes required setup from the checkpoint without reinstalling the module', async () => {
    const f = fixture({ success: true, applicable: true, install_payload: { component: COMPONENT } }, {
      installed: [COMPONENT], setups: { [COMPONENT]: [DESCRIPTOR] },
    })
    expect(f.queue.pendingSetupComponents()).toEqual([COMPONENT])
    await f.queue.startQueue()
    expect(f.hub.planInstall).not.toHaveBeenCalled()
    expect(f.hub.install).not.toHaveBeenCalled()
    expect(f.hub.applyRequiredSetup).toHaveBeenCalledWith(DESCRIPTOR)
    expect(f.progress.clearSetups).toHaveBeenCalledWith(COMPONENT)
  })
})
