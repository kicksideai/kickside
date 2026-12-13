// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import type { HubInstalledRequiredSetup, HubRequiredSetupStatus } from '../keeper-hub.ts'
import { useInstalledRequiredSetups } from './useInstalledRequiredSetups.ts'

const message = (cause: unknown, fallback: string) => cause instanceof Error ? cause.message : fallback

function status(descriptor: string, ready: boolean): HubRequiredSetupStatus {
  return { success: true, descriptor, contract: 'example:v1', ready, status: ready ? 'ready' : 'pending' }
}

function client(rows: HubInstalledRequiredSetup[]) {
  const ready = new Set(rows.filter(row => row.ready && row.descriptor).map(row => row.descriptor!))
  return {
    installedRequiredSetups: vi.fn(async () => rows.map(row => ({ ...row, ready: !!row.descriptor && ready.has(row.descriptor) }))),
    requiredSetupStatus: vi.fn(async (descriptor: string) => status(descriptor, ready.has(descriptor))),
    applyRequiredSetup: vi.fn(async (descriptor: string) => { ready.add(descriptor); return status(descriptor, true) }),
  }
}

describe('installed required setup', () => {
  it('shows only the setups the Hub reports as not ready, including unusable bindings', async () => {
    const hub = client([
      { requirement: 'acme.crm:required_setup', module: 'acme.crm', descriptor: 'acme.crm:setup', title: 'Connect the CRM', ready: false, status: 'pending' },
      { requirement: 'beta.mail:required_setup', module: 'beta.mail', descriptor: 'beta.mail:setup', title: 'Connect mail', ready: true, status: 'ready' },
      { requirement: 'gamma.docs:required_setup', module: 'gamma.docs', title: 'gamma.docs:required_setup', ready: false, status: 'invalid', code: 'INVALID_SETUP_DESCRIPTOR' },
    ])
    const setups = useInstalledRequiredSetups(hub, message)
    await setups.refreshSetups()
    expect(setups.pending.value.map(row => row.requirement)).toEqual(['acme.crm:required_setup', 'gamma.docs:required_setup'])
    expect(setups.runnable.value).toEqual(['acme.crm:setup'])
  })

  it('runs the pending setups and keeps what the Hub still reports', async () => {
    const hub = client([
      { requirement: 'acme.crm:required_setup', module: 'acme.crm', descriptor: 'acme.crm:setup', title: 'Connect the CRM', ready: false, status: 'pending' },
    ])
    const setups = useInstalledRequiredSetups(hub, message)
    await setups.refreshSetups()
    await setups.finishSetups()
    expect(hub.applyRequiredSetup).toHaveBeenCalledWith('acme.crm:setup')
    expect(setups.pending.value).toEqual([])
    expect(setups.setupError.value).toBe('')
  })

  it('reports a failed read instead of an empty list', async () => {
    const hub = client([])
    hub.installedRequiredSetups.mockRejectedValueOnce(new Error('Hub is unavailable.'))
    const setups = useInstalledRequiredSetups(hub, message)
    await setups.refreshSetups()
    expect(setups.setupError.value).toBe('Hub is unavailable.')
  })
})
