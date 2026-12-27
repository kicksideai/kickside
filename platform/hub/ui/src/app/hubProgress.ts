// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { KeeperHubError } from '../keeper-hub.ts'
import { errorMessage } from '../lib.ts'

export type HubProgressMode = 'scan' | 'plan' | 'install'
export type HubStepStatus = 'running' | 'ok' | 'failed'
export type HubEventKind = 'install' | 'uninstall' | 'migrations'

export interface HubStepCounter {
  index: number
  total: number
}

export interface HubProgressUpdate {
  event: string
  kind: HubEventKind
  operationId?: string
  components: string[]
  label?: string
  step?: string
  status?: HubStepStatus
  stepCounter?: HubStepCounter | null
  percent?: number | null
}

const STEP_LABELS: Record<string, string> = {
  pre_apply_validate: 'Validating plan…',
  governance_apply: 'Applying changeset…',
  migrations_up: 'Running migrations…',
  bootloaders_run: 'Running bootloaders…',
  services_check: 'Checking services…',
  restore_registry_version: 'Restoring previous registry…',
  rollback: 'Restoring previous registry…',
}

const LEGACY_EVENT_LABELS: Record<string, string> = {
  'hub.install.started': 'Applying changeset…',
  'hub.install.finished': 'Finalizing changeset…',
  'hub.install.failed': 'Update failed',
  'hub.migrations.started': 'Running migrations…',
  'hub.migrations.finished': 'Migrations applied',
  'hub.uninstall.started': 'Removing entries…',
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null
}

function unwrapEvent(msg: unknown): { event: string; data: Record<string, unknown> } | null {
  const root = asRecord(msg)
  if (!root) return null
  const candidates = [root, asRecord(root.data), asRecord(root.payload), asRecord(root.detail)]
  for (const candidate of candidates) {
    if (candidate && typeof candidate.event === 'string' && candidate.event) {
      const data = asRecord(candidate.data) || candidate
      return { event: candidate.event, data }
    }
  }
  return null
}

function positiveInt(value: unknown): number | null {
  const num = Number(value)
  return Number.isInteger(num) && num > 0 ? num : null
}

function extractComponents(data: Record<string, unknown>): string[] {
  const out: string[] = []
  const dep = asRecord(data.dependency)
  if (dep && typeof dep.component === 'string' && dep.component.trim()) {
    out.push(dep.component.trim().toLowerCase())
  }
  if (Array.isArray(data.dependencies)) {
    for (const item of data.dependencies) {
      const rec = asRecord(item)
      if (rec && typeof rec.component === 'string' && rec.component.trim()) {
        out.push(rec.component.trim().toLowerCase())
      }
    }
  }
  return out
}

function eventKind(event: string): HubEventKind {
  if (event.startsWith('hub.uninstall.')) return 'uninstall'
  if (event.startsWith('hub.migrations.')) return 'migrations'
  return 'install'
}

function stepPercent(index: number, total: number, status: HubStepStatus): number {
  const clampedIndex = Math.min(index, total)
  if (status === 'running') {
    return Math.max(8, Math.min(94, Math.round(((clampedIndex - 0.5) / total) * 100)))
  }
  return Math.max(10, Math.min(96, Math.round((clampedIndex / total) * 100)))
}

function isRollbackStep(step: string, data: Record<string, unknown>): boolean {
  return step === 'restore_registry_version' || step === 'rollback' || data.phase === 'rollback'
}

function stepLabel(step: string, fallbackLabel: string, status: HubStepStatus, rollback: boolean): string {
  if (rollback) {
    if (status === 'ok') return 'Registry restored'
    if (status === 'failed') return 'Registry rollback failed'
    return STEP_LABELS.restore_registry_version
  }
  if (STEP_LABELS[step]) return STEP_LABELS[step]
  const clean = fallbackLabel.trim()
  return clean ? `${clean.charAt(0).toUpperCase()}${clean.slice(1)}…` : 'Applying changeset…'
}

export function parseHubProgressEvent(msg: unknown): HubProgressUpdate | null {
  const parsed = unwrapEvent(msg)
  if (!parsed) return null
  const { event, data } = parsed
  const operationId = typeof data.operation_id === 'string' && data.operation_id.trim()
    ? data.operation_id.trim()
    : undefined
  const components = extractComponents(data)
  const kind = eventKind(event)

  if (event === 'hub.install.step') {
    const step = typeof data.step === 'string' ? data.step : ''
    const fallback = typeof data.label === 'string' ? data.label : ''
    const rawStatus = data.status
    const status: HubStepStatus = rawStatus === 'ok' || rawStatus === 'failed' ? rawStatus : 'running'
    const rollback = isRollbackStep(step, data)
    const index = positiveInt(data.index)
    const total = positiveInt(data.total)
    const stepCounter = !rollback && index && total ? { index: Math.min(index, total), total } : null
    const percent = rollback
      ? null
      : (stepCounter ? stepPercent(stepCounter.index, stepCounter.total, status) : undefined)
    return {
      event,
      kind,
      operationId,
      components,
      step,
      status,
      label: stepLabel(step, fallback, status, rollback),
      stepCounter,
      percent,
    }
  }

  const label = LEGACY_EVENT_LABELS[event]
  if (!label) return null

  const totalSteps = positiveInt(data.total_steps)
  if (event === 'hub.install.started') {
    return {
      event,
      kind,
      operationId,
      components,
      label,
      stepCounter: totalSteps ? { index: 1, total: totalSteps } : undefined,
      percent: totalSteps ? 6 : undefined,
    }
  }
  if (event === 'hub.install.finished') {
    return { event, kind, operationId, components, label, percent: 98 }
  }
  return { event, kind, operationId, components, label }
}

// Correlates realtime keeper.hub events to one in-flight install/update phase,
// ignoring unrelated tabs, uninstall events, and delayed events from prior phases.
export class HubProgressCorrelator {
  private activeOperationId: string | null = null
  private retiredOperationIds = new Set<string>()
  private expectedComponents = new Set<string>()
  private active = false

  beginPhase(components: string[]) {
    if (this.activeOperationId) {
      this.retiredOperationIds.add(this.activeOperationId)
      this.activeOperationId = null
    }
    this.expectedComponents = new Set(components.map(c => c.trim().toLowerCase()).filter(Boolean))
    this.active = true
  }

  pause() {
    if (this.activeOperationId) {
      this.retiredOperationIds.add(this.activeOperationId)
      this.activeOperationId = null
    }
    this.expectedComponents.clear()
    this.active = false
  }

  reset() {
    this.activeOperationId = null
    this.retiredOperationIds.clear()
    this.expectedComponents.clear()
    this.active = false
  }

  accept(msg: unknown): HubProgressUpdate | null {
    if (!this.active) return null
    const update = parseHubProgressEvent(msg)
    if (!update) return null
    if (update.kind === 'uninstall') return null

    if (update.kind === 'migrations') {
      // Standalone migration operations carry their own operation_id and no
      // target component. Never let them claim or override a bound install phase.
      if (this.activeOperationId) return null
      if (update.operationId) return null
      return update
    }

    if (update.operationId) {
      if (this.retiredOperationIds.has(update.operationId)) return null
      if (this.activeOperationId && update.operationId !== this.activeOperationId) return null
      if (!this.activeOperationId) {
        if (this.expectedComponents.size > 0 && update.components.length === 0) return null
        if (!this.matchesExpectedComponents(update.components)) return null
        this.activeOperationId = update.operationId
      }
    } else if (!this.matchesExpectedComponents(update.components)) {
      return null
    }

    return update
  }

  private matchesExpectedComponents(components: string[]): boolean {
    if (this.expectedComponents.size === 0 || components.length === 0) return true
    return components.some(c => this.expectedComponents.has(c))
  }
}

export function scanProgressPercent(done: number, total: number): number {
  if (total <= 0) return 100
  return Math.max(0, Math.min(100, Math.round((done / total) * 100)))
}

export function reassuranceMessage(elapsedSec: number, mode: HubProgressMode): string {
  if (elapsedSec < 12) return ''
  if (mode === 'scan') {
    return 'Still checking module versions on Wippy Hub…'
  }
  if (mode === 'plan') {
    return 'Still resolving dependencies and checking compatibility…'
  }
  if (elapsedSec >= 45) {
    return 'Large workspace updates can take a minute while services reload. Keep this page open.'
  }
  return 'Still working — downloading packages, running migrations, and reloading services. Keep this page open.'
}

export function isOperationInProgressError(e: unknown): boolean {
  const msg = errorMessage(e, '')
  return /operation already in progress|another hub install is still running/i.test(msg)
}

export function isPlanOutdatedError(e: unknown): boolean {
  return e instanceof KeeperHubError && e.code === 'PLAN_OUTDATED'
}
