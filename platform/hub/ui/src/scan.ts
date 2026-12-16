// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { HubScanModule } from './keeper-hub.ts'

export type ScanSeverity = 'info' | 'warning' | 'critical'

// One thing the scan flagged in a specific module's code.
export interface ScanFinding {
  id: string
  module: string
  version?: string
  severity: ScanSeverity
  title: string
  detail?: string
  // Where in the module it was found (entry id / kind), for triage.
  location?: string
}

// idle      — not started (plan not ready yet)
// scanning  — in flight
// clean     — finished, nothing flagged
// warnings  — finished, at least one warning finding (soft-block, acknowledged)
// critical  — finished, at least one critical finding (hard-block)
// error     — the scan itself failed after the backend accepted the request
// timed_out — the reviewer reached its deadline
// unavailable — endpoint/service is not available yet; install flow is non-blocking
// skipped   — operator explicitly chose not to spend reviewer/LLM tokens
export type ScanStatus = 'idle' | 'scanning' | 'clean' | 'warnings' | 'critical' | 'error' | 'timed_out' | 'unavailable' | 'skipped'

export interface ModuleScanResult {
  module: string
  version?: string
  status: ScanStatus
  outcomeCode?: HubScanModule['outcome_code']
  summary?: string
  findings: ScanFinding[]
}

export interface ScanResult {
  status: ScanStatus            // overall verdict
  summary?: string             // overall headline
  modules: ModuleScanResult[]  // per-module results
  findings: ScanFinding[]      // flattened across modules (for counts / gating)
  scanned: number
  total: number
  error?: string
  timeoutReason?: string
}

export function emptyScan(): ScanResult {
  return { status: 'idle', modules: [], findings: [], scanned: 0, total: 0 }
}

export function statusFromFindings(findings: ScanFinding[]): ScanStatus {
  if (findings.some(f => f.severity === 'critical')) return 'critical'
  if (findings.some(f => f.severity === 'warning')) return 'warnings'
  return 'clean'
}

// A verdict of warnings backed only by informational notes is clean.
function settleStatus(status: ScanStatus, findings: ScanFinding[]): ScanStatus {
  return status === 'warnings' && findings.length > 0 && findings.every(f => f.severity === 'info') ? 'clean' : status
}

export const SEVERITY_META: Record<ScanSeverity, { label: string; icon: string; tone: string }> = {
  info: { label: 'Info', icon: 'tabler:info-circle', tone: 'info' },
  warning: { label: 'Warning', icon: 'tabler:alert-triangle', tone: 'warn' },
  critical: { label: 'Critical', icon: 'tabler:shield-x', tone: 'danger' },
}

// Only warnings are acknowledged before install proceeds.
// `critical` is hard-blocked by the dialog; `info` notes need no action.
export function isSoftFinding(f: ScanFinding): boolean {
  return f.severity === 'warning'
}

export function isNote(f: ScanFinding): boolean {
  return f.severity === 'info'
}

const VALID_STATUS: ScanStatus[] = ['clean', 'warnings', 'critical', 'error', 'unavailable', 'skipped']

function normStatus(s: unknown): ScanStatus {
  return VALID_STATUS.includes(s as ScanStatus) ? (s as ScanStatus) : 'clean'
}
function normSeverity(s: unknown): ScanSeverity {
  return s === 'critical' ? 'critical' : s === 'warning' ? 'warning' : 'info'
}

interface RawFinding { severity?: string; title?: string; detail?: string; location?: string }
interface RawModule {
  module?: string
  version?: string
  status?: string
  outcome_code?: HubScanModule['outcome_code']
  summary?: string
  findings?: RawFinding[]
}
interface RawScan { overall_status?: string; overall_summary?: string; modules?: RawModule[]; scanned?: number; total?: number }

export function parseScanResponse(data: unknown): ScanResult {
  const raw = (data && typeof data === 'object' ? data : {}) as RawScan
  const modules: ModuleScanResult[] = []
  const flat: ScanFinding[] = []
  let timeoutReason: string | undefined
  for (const m of raw.modules || []) {
    const mod = String(m.module || '')
    const version = m.version ? String(m.version) : undefined
    const timedOut = m.outcome_code === 'TIMEOUT'
    if (timedOut) timeoutReason ??= m.findings?.[0]?.detail || 'The reviewer reached the scan deadline.'
    const findings: ScanFinding[] = (timedOut ? [] : m.findings || []).map((f, i) => ({
      id: `${mod}#${i}`,
      module: mod,
      version,
      severity: normSeverity(f.severity),
      title: String(f.title || 'Issue'),
      detail: f.detail ? String(f.detail) : undefined,
      location: f.location ? String(f.location) : undefined,
    }))
    for (const f of findings) flat.push(f)
    modules.push({
      module: mod,
      version,
      status: settleStatus(normStatus(m.status), findings),
      outcomeCode: m.outcome_code,
      summary: m.summary ? String(m.summary) : undefined,
      findings,
    })
  }
  const total = typeof raw.total === 'number' ? raw.total : modules.length
  const scanned = typeof raw.scanned === 'number' ? raw.scanned : modules.length
  const status = raw.overall_status ? settleStatus(normStatus(raw.overall_status), flat) : statusFromFindings(flat)
  return {
    status: timeoutReason && status !== 'critical' ? 'timed_out' : status,
    summary: raw.overall_summary ? String(raw.overall_summary) : undefined,
    timeoutReason,
    modules,
    findings: flat,
    scanned,
    total,
  }
}
