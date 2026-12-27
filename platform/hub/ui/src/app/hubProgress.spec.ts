// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { KeeperHubError } from '../keeper-hub.ts'
import {
  HubProgressCorrelator,
  isOperationInProgressError,
  isPlanOutdatedError,
  parseHubProgressEvent,
  reassuranceMessage,
  scanProgressPercent,
} from './hubProgress.ts'

describe('hubProgress', () => {
  it('parses ordered hub.install.step events with monotonic determinate progress', () => {
    const events = [
      { event: 'hub.install.step', data: { step: 'pre_apply_validate', index: 1, total: 5, status: 'running' } },
      { event: 'hub.install.step', data: { step: 'pre_apply_validate', index: 1, total: 5, status: 'ok' } },
      { event: 'hub.install.step', data: { step: 'governance_apply', index: 2, total: 5, status: 'running' } },
      { event: 'hub.install.step', data: { step: 'governance_apply', index: 2, total: 5, status: 'ok' } },
      { event: 'hub.install.step', data: { step: 'migrations_up', index: 3, total: 5, status: 'running' } },
      { event: 'hub.install.step', data: { step: 'bootloaders_run', index: 4, total: 5, status: 'running' } },
      { event: 'hub.install.step', data: { step: 'services_check', index: 5, total: 5, status: 'ok' } },
    ]
    const parsed = events.map(e => parseHubProgressEvent(e)!)
    expect(parsed.map(p => p.label)).toEqual([
      'Validating plan…',
      'Validating plan…',
      'Applying changeset…',
      'Applying changeset…',
      'Running migrations…',
      'Running bootloaders…',
      'Checking services…',
    ])
    expect(parsed[2].stepCounter).toEqual({ index: 2, total: 5 })
    const percents = parsed.map(p => p.percent as number)
    for (let i = 1; i < percents.length; i++) {
      expect(percents[i]).toBeGreaterThan(percents[i - 1])
    }
    expect(percents[0]).toBeGreaterThanOrEqual(8)
    expect(percents[percents.length - 1]).toBeLessThanOrEqual(96)
  })

  it('parses registry rollback step events with indeterminate progress', () => {
    expect(parseHubProgressEvent({
      payload: { event: 'hub.install.step', data: { phase: 'rollback', scope: 'registry', step: 'restore_registry_version', status: 'running' } },
    })).toMatchObject({ label: 'Restoring previous registry…', percent: null, stepCounter: null })
    expect(parseHubProgressEvent({
      detail: { event: 'hub.install.step', data: { phase: 'rollback', step: 'restore_registry_version', status: 'ok' } },
    })).toMatchObject({ label: 'Registry restored', percent: null })
    expect(parseHubProgressEvent({
      data: { event: 'hub.install.step', data: { phase: 'rollback', step: 'restore_registry_version', status: 'failed' } },
    })).toMatchObject({ label: 'Registry rollback failed', percent: null })
  })

  it('correlates active operations, rejects unrelated tabs/uninstalls, and retires prior phase operation IDs', () => {
    const correlator = new HubProgressCorrelator()
    // Inactive correlator ignores everything (e.g. during scan/plan).
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-other', step: 'governance_apply', index: 2, total: 5 } })).toBeNull()

    correlator.beginPhase(['keeper/keeper'])
    // Unrelated module, uninstall, standalone migration, and component-less events cannot bind the phase.
    expect(correlator.accept({ event: 'hub.uninstall.started', data: { operation_id: 'op-u1', dependency: { component: 'keeper/keeper' } } })).toBeNull()
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-other', step: 'governance_apply', dependency: { component: 'example/other' } } })).toBeNull()
    expect(correlator.accept({ event: 'hub.migrations.started', data: { operation_id: 'op-mig-other' } })).toBeNull()
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-anon', step: 'governance_apply' } })).toBeNull()

    // Matching prerequisite still binds cleanly after those rejections.
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-keeper', step: 'governance_apply', index: 2, total: 5, dependency: { component: 'keeper/keeper' } } }))
      .toMatchObject({ operationId: 'op-keeper', label: 'Applying changeset…' })
    // Competing operation ID is rejected while op-keeper is bound.
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-tab2', step: 'migrations_up', index: 3, total: 5, dependency: { component: 'keeper/keeper' } } })).toBeNull()

    // Transitioning to main phase retires op-keeper so delayed prerequisite events cannot overwrite main progress.
    correlator.beginPhase(['kickside/kickside'])
    expect(correlator.accept({ event: 'hub.install.finished', data: { operation_id: 'op-keeper', dependency: { component: 'keeper/keeper' } } })).toBeNull()
    expect(correlator.accept({ event: 'hub.install.step', data: { operation_id: 'op-app', step: 'migrations_up', index: 3, total: 5, dependency: { component: 'kickside/kickside' } } }))
      .toMatchObject({ operationId: 'op-app', label: 'Running migrations…' })
  })

  it('keeps backward compatibility with legacy keeper.hub events across envelopes', () => {
    expect(parseHubProgressEvent({ event: 'hub.install.started', data: { total_steps: 4 } }))
      .toMatchObject({ label: 'Applying changeset…', stepCounter: { index: 1, total: 4 }, percent: 6 })
    expect(parseHubProgressEvent({ data: { event: 'hub.migrations.started' } }))
      .toMatchObject({ label: 'Running migrations…' })
    expect(parseHubProgressEvent({ payload: { event: 'hub.migrations.finished' } }))
      .toMatchObject({ label: 'Migrations applied' })
    expect(parseHubProgressEvent({ detail: { event: 'hub.install.finished' } }))
      .toMatchObject({ label: 'Finalizing changeset…', percent: 98 })
    expect(parseHubProgressEvent({ event: 'unrelated.topic' })).toBeNull()
    expect(parseHubProgressEvent(null)).toBeNull()
  })

  it('matches only explicit lock-conflict errors and does not swallow unrelated conflicts', () => {
    expect(isOperationInProgressError(new KeeperHubError('CONFLICT', 'another Hub install is still running', 409))).toBe(true)
    expect(isOperationInProgressError(new Error('Operation already in progress: apply_changes'))).toBe(true)
    expect(isOperationInProgressError(new KeeperHubError('CONFLICT', 'Retained dependency configuration conflicts', 409))).toBe(false)
    expect(isOperationInProgressError(new KeeperHubError('CONFLICT', 'module acme/installer version conflict', 409))).toBe(false)
    expect(isPlanOutdatedError(new KeeperHubError('PLAN_OUTDATED', 'changed', 409))).toBe(true)
    expect(isPlanOutdatedError(new KeeperHubError('CONFLICT', 'changed', 409))).toBe(false)
  })

  it('computes scan percentage and calm reassurance thresholds', () => {
    expect(scanProgressPercent(0, 10)).toBe(0)
    expect(scanProgressPercent(5, 10)).toBe(50)
    expect(scanProgressPercent(10, 10)).toBe(100)
    expect(scanProgressPercent(0, 0)).toBe(100)

    expect(reassuranceMessage(0, 'install')).toBe('')
    expect(reassuranceMessage(11, 'install')).toBe('')
    expect(reassuranceMessage(12, 'scan')).toContain('Wippy Hub')
    expect(reassuranceMessage(12, 'plan')).toContain('dependencies')
    expect(reassuranceMessage(12, 'install')).toContain('Keep this page open')
    expect(reassuranceMessage(45, 'install')).toContain('Large workspace updates')
  })
})
