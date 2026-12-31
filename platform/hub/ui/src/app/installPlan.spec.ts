// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { KeeperHubError, type HubInstallPlan } from '../keeper-hub.ts'
import { installPlanned } from './installPlan.ts'

const plan = { success: true, applicable: true, install_payload: { component: 'example/module' } } as unknown as HubInstallPlan
const message = 'The update is installed, but these services are not running: example:worker. Restart the application to complete it.'

describe('installPlanned', () => {
  it('answers an install that is in force and needs a restart as successful with the restart message', async () => {
    const install = vi.fn().mockRejectedValue(new KeeperHubError('SERVICES_STOPPED', message, 500, { installed: true }))
    await expect(installPlanned({ install }, plan)).resolves.toEqual({ success: true, restart: message })
  })

  it('rejects an install error that does not report the versions as installed', async () => {
    const error = new KeeperHubError('INTERNAL', 'publish failed', 500)
    await expect(installPlanned({ install: vi.fn().mockRejectedValue(error) }, plan)).rejects.toBe(error)
  })
})
