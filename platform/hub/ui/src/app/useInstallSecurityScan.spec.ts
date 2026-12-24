// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useInstallSecurityScan } from './useInstallSecurityScan.ts'
import { KeeperHubError, type HubScanResponse, type keeperHub } from '../keeper-hub.ts'
import type { InstallDialogProps } from './useInstallDialog.ts'

function fixture(current = true) {
  const plan = ref({ graph: [{ module: 'example/alpha', version: '1.0.0' }],
    install_payload: { component: 'example/alpha', version: '1.0.0', migration_policy: 'up' as const } })
  const planCurrent = ref(current)
  const hub = { scan: vi.fn<ReturnType<typeof keeperHub>['scan']>().mockResolvedValue({ success: true, overall_status: 'clean', modules: [
    { module: 'example/alpha', version: '1.0.0', status: 'clean', findings: [] },
  ], scanned: 1, total: 1 }) }
  const props: InstallDialogProps = { open: true, mode: 'install', component: 'example/alpha', version: '1.0.0' }
  const securityScan = useInstallSecurityScan({ props, hub, plan, planCurrent })
  return { ...securityScan, hub, plan, planCurrent }
}

describe('install security scans', () => {
  it.each([
    ['UNAVAILABLE', 503, 'unavailable', 'No security scan model matches class:fast.'],
    ['TIMEOUT', 504, 'timed_out', 'Security scan timed out after 120 seconds.'],
    ['INTERNAL', 500, 'error', 'Could not read module source.'],
  ])('shows the scan outcome and reason for %s', async (code, httpStatus, status, message) => {
    const f = fixture()
    f.hub.scan.mockRejectedValueOnce(new KeeperHubError(code, message, httpStatus))

    await f.runScanNow()

    expect(f.scan.value).toMatchObject({ status, error: message })
  })

  it('starts only for the current install plan', async () => {
    const f = fixture(false)
    await f.runScanNow()
    expect(f.hub.scan).not.toHaveBeenCalled()

    f.planCurrent.value = true
    await f.runScanNow()
    expect(f.hub.scan).toHaveBeenCalledWith({ component: 'example/alpha', version: '1.0.0' })
  })

  it('skips only for the current install plan and records its artifact fingerprint', () => {
    const f = fixture(false)
    f.skipScan()
    expect(f.scan.value.status).toBe('idle')

    f.planCurrent.value = true
    f.skipScan()
    expect(f.scan.value.status).toBe('skipped')

    f.resetScanForPlan([{ module: 'example/alpha', version: '1.0.0' }])
    expect(f.scan.value.status).toBe('skipped')

    f.resetScanForPlan([{ module: 'example/alpha', version: '1.1.0' }])
    expect(f.scan.value.status).toBe('idle')
  })

  it('keeps critical findings from completed reviews when another module times out', async () => {
    const f = fixture()
    f.plan.value.graph.push({ module: 'example/beta', version: '2.0.0' })
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'critical', scanned: 1, total: 2, modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'critical', findings: [
        { severity: 'critical', title: 'Sensitive endpoint exposed' },
      ] },
      { module: 'example/beta', version: '2.0.0', status: 'error', outcome_code: 'TIMEOUT', findings: [
        { severity: 'warning', title: 'Review interrupted', detail: 'Time budget reached.' },
      ] },
    ] })

    await f.runScanNow()

    expect(f.scan.value).toMatchObject({ status: 'critical', timeoutReason: 'Time budget reached.' })
    expect(f.scan.value.findings.map(finding => finding.title)).toEqual(['Sensitive endpoint exposed'])
  })

  it('scans the target of the current plan payload', async () => {
    const f = fixture()
    f.plan.value.install_payload = { component: 'example/alpha', version: '>=1.0.0', migration_policy: 'up' }
    await f.runScanNow()
    expect(f.hub.scan).toHaveBeenCalledWith({ component: 'example/alpha', version: '>=1.0.0' })
  })

  it('treats informational notes as a clean review that needs no acknowledgement', async () => {
    const f = fixture()
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'warnings', modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'warnings', findings: [
        { severity: 'info', title: 'Extensive dependencies' },
        { severity: 'info', title: 'Visual builder' },
      ] },
    ], scanned: 1, total: 1 })

    await f.runScanNow()

    expect(f.scan.value.status).toBe('clean')
    expect(f.scan.value.modules[0].status).toBe('clean')
    expect(f.notes.value).toHaveLength(2)
    expect(f.softFindings.value).toHaveLength(0)
    expect(f.unacknowledgedSoft.value).toHaveLength(0)
  })

  it('requires acknowledging only warnings when notes accompany them', async () => {
    const f = fixture()
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'warnings', modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'warnings', findings: [
        { severity: 'info', title: 'Note' },
        { severity: 'warning', title: 'Open route' },
      ] },
    ], scanned: 1, total: 1 })

    await f.runScanNow()

    expect(f.scan.value.status).toBe('warnings')
    expect(f.unacknowledgedSoft.value.map(finding => finding.title)).toEqual(['Open route'])
    expect(f.notes.value).toHaveLength(1)
  })

  it('derives the verdict from warning and critical findings when the response has no overall status', async () => {
    const f = fixture()
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: '', modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'warnings', findings: [{ severity: 'info', title: 'Note' }] },
    ], scanned: 1, total: 1 })

    await f.runScanNow()

    expect(f.scan.value.status).toBe('clean')
  })

  it('retains a completed scan when the resolved plan artifacts are unchanged', async () => {
    const f = fixture()
    f.resetScanForPlan([{ module: 'example/alpha', version: '1.0.0' }])
    await f.runScanNow()
    expect(f.scan.value.status).toBe('clean')

    f.resetScanForPlan([{ module: 'example/alpha', version: '1.0.0' }])
    expect(f.scan.value.status).toBe('clean')

    f.resetScanForPlan([{ module: 'example/alpha', version: '1.1.0' }])
    expect(f.scan.value.status).toBe('idle')
  })

  it('retains acknowledgements when only plan order and constraints change', async () => {
    const f = fixture()
    f.plan.value.graph.push({ module: 'example/beta', version: '2.0.0' })
    f.resetScanForPlan(f.plan.value.graph)
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'warnings', modules: [
      { module: 'example/beta', version: '2.0.0', status: 'clean', findings: [] },
      { module: 'example/alpha', version: '1.0.0', status: 'warnings', findings: [
        { severity: 'warning', title: 'Review network access' },
      ] },
    ], scanned: 2, total: 2 })
    await f.runScanNow()
    f.acknowledgeAllSoft()
    f.criticalConfirmed.value = true

    f.resetScanForPlan([
      { module: 'example/beta', version: '2.0.0', constraint: '>=2.0.0' },
      { module: 'example/alpha', version: '1.0.0', constraint: '>=1.0.0' },
    ])
    expect(f.scan.value.status).toBe('warnings')
    expect(f.unacknowledgedSoft.value).toHaveLength(0)
    expect(f.criticalConfirmed.value).toBe(true)

    f.resetScanForPlan([{ module: 'example/alpha', version: '1.1.0' }])
    expect(f.acknowledged.value.size).toBe(0)
    expect(f.criticalConfirmed.value).toBe(false)
  })

  it('refuses a scan that resolves a newer root than the current plan', async () => {
    const f = fixture()
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'clean', modules: [
      { module: 'example/alpha', version: '1.1.0', status: 'clean', findings: [] },
    ], scanned: 1, total: 1 })

    await f.runScanNow()
    expect(f.scan.value.status).toBe('error')
    expect(f.scan.value.error).toContain('different module versions')
  })

  it('refuses a scan whose transitive dependency differs from the current plan', async () => {
    const f = fixture()
    f.plan.value.graph.push({ module: 'example/beta', version: '2.0.0' })
    f.hub.scan.mockResolvedValueOnce({ success: true, overall_status: 'clean', modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'clean', findings: [] },
      { module: 'example/beta', version: '2.1.0', status: 'clean', findings: [] },
    ], scanned: 2, total: 2 })

    await f.runScanNow()
    expect(f.scan.value.status).toBe('error')
  })

  it('ignores an in-flight result after the plan artifacts change', async () => {
    const f = fixture()
    let complete!: (result: HubScanResponse) => void
    f.hub.scan.mockImplementationOnce(() => new Promise(resolve => { complete = resolve }))
    f.resetScanForPlan(f.plan.value.graph)
    const pending = f.runScanNow()
    f.resetScanForPlan([{ module: 'example/alpha', version: '1.1.0' }])
    complete({ success: true, overall_status: 'clean', modules: [
      { module: 'example/alpha', version: '1.0.0', status: 'clean', findings: [] },
    ], scanned: 1, total: 1 })
    await pending
    expect(f.scan.value.status).toBe('idle')
  })
})
