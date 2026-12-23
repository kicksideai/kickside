// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure presentation helpers for the Automations surface: category classification,
// status filtering, declarative [Source -> Target] flow extraction, honest run-health
// sparklines, and section grouping. Every derivation reads server-projected state
// without mounting module Web Components on list rows.

import type { Automation, AutomationType } from './automation-types'
import type { StatusKind, StatusPill } from './row-status'
import { driveRunTimes } from './drive-status'

export type AutomationCategory = 'scheduled' | 'event' | 'sync' | 'channel' | 'other'
export type CategoryFilter = 'all' | 'scheduled' | 'event' | 'sync' | 'channel'
export type StatusFilter = 'all' | 'active' | 'failing' | 'paused'
export type CategoryTone = 'primary' | 'info' | 'success' | 'help' | 'muted'
export type SparkState = 'ok' | 'err' | 'warn' | 'live' | 'idle'

export interface FlowSummary {
  source: string
  target: string
  targetPath?: string
}

export interface RunHealthSummary {
  dots: SparkState[]
  label: string
}

export interface AutomationGroup {
  key: string
  label: string
  showKindChip: boolean
  items: Automation[]
}

export const CATEGORY_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'event', label: 'Event' },
  { id: 'sync', label: 'Syncs' },
  { id: 'channel', label: 'Channels' },
]

export const STATUS_FILTERS: Array<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'All statuses' },
  { id: 'active', label: 'Active' },
  { id: 'failing', label: 'Failing' },
  { id: 'paused', label: 'Paused' },
]

const GROUP_DEFS: Array<{ key: string; label: string; showKindChip: boolean }> = [
  { key: 'failing', label: 'Needs Attention', showKindChip: true },
  { key: 'scheduled', label: 'Scheduled', showKindChip: false },
  { key: 'event', label: 'Event-Driven & Webhooks', showKindChip: false },
  { key: 'sync', label: 'Data Syncs', showKindChip: false },
  { key: 'channel', label: 'Channel Bots', showKindChip: false },
  { key: 'other', label: 'Automations', showKindChip: false },
]

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function safeInternalPath(value: unknown): string | undefined {
  const raw = asString(value)
  if (!raw) return undefined
  if (/^(?:javascript|data|vbscript):/i.test(raw)) return undefined
  if (raw.startsWith('/') || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(raw)) return raw
  return undefined
}

export function categoryOf(automation: Automation, type?: AutomationType): AutomationCategory {
  const cat = asString(type?.category).toLowerCase()
  if (cat === 'data' || cat === 'sync' || cat === 'syncs') return 'sync'
  if (cat === 'connections' || cat === 'channel' || cat === 'channels') return 'channel'
  if (cat === 'scheduled' || cat === 'recurring' || cat === 'schedule') return 'scheduled'
  if (cat === 'event' || cat === 'events' || cat === 'webhook' || cat === 'webhooks') return 'event'

  const identity = `${asString(type?.id)} ${asString(type?.title)} ${asString(automation.type)}`
  if (/\bsync\b|data[\s_-]?sync/i.test(identity)) return 'sync'
  if (/channel|responder/i.test(identity)) return 'channel'
  if (/recurring|schedule|cron/i.test(identity)) return 'scheduled'
  if (/webhook|event[\s_-]?trigger/i.test(identity)) return 'event'

  const drives = automation.drive_status?.drives || []
  if (drives.some(d => d.source_kind === 'collection')) return 'sync'
  if (drives.some(d => d.source_kind === 'event')) return 'event'
  if (drives.some(d => d.source_kind === 'timer')) return 'scheduled'

  const state = isRecord(automation.public_state) ? automation.public_state : undefined
  const scheduleType = asString(state?.schedule_type).toLowerCase()
  if (scheduleType === 'trigger') return 'event'
  if (scheduleType === 'cron' || scheduleType === 'interval' || scheduleType === 'ticker' || state?.next_run_at) {
    return 'scheduled'
  }
  return 'other'
}

export function statusBucketOf(kind: StatusKind): Exclude<StatusFilter, 'all'> {
  if (kind === 'warn') return 'failing'
  if (kind === 'off') return 'paused'
  return 'active'
}

export function toneOf(category: AutomationCategory, statusKind: StatusKind): CategoryTone {
  if (statusKind === 'off') return 'muted'
  switch (category) {
    case 'sync': return 'info'
    case 'event': return 'success'
    case 'channel': return 'help'
    case 'scheduled':
    case 'other':
    default:
      return 'primary'
  }
}

export function flowSummaryOf(
  automation: Automation,
  subtitle: string,
): FlowSummary | null {
  const state = isRecord(automation.public_state) ? automation.public_state : undefined
  if (!state) return null

  const declared = isRecord(state.flow_summary) ? state.flow_summary : undefined
  if (declared) {
    const source = asString(declared.source_label || declared.source)
    const target = asString(declared.target_label || declared.target)
    if (source && target) {
      return {
        source,
        target,
        targetPath: safeInternalPath(declared.target_path || declared.target_url),
      }
    }
  }

  const source = asString(state.source_label)
    || asString(state.source_name)
    || asString(state.channel)
    || subtitle.trim()
  const agent = asString(state.agent)
  const target = asString(state.target_label)
    || asString(state.target_name)
    || asString(state.destination)
    || asString(state.sink_label)
    || (agent ? `Agent: ${agent}` : '')

  if (!source || !target) return null
  return {
    source,
    target,
    targetPath: safeInternalPath(state.target_path || state.target_url),
  }
}

function normalizeSparkState(entry: unknown): SparkState | null {
  const raw = isRecord(entry) ? asString(entry.status || entry.state) : asString(entry)
  const lower = raw.toLowerCase()
  if (lower === 'ok' || lower === 'success' || lower === 'succeeded' || lower === 'completed' || lower === 'resolved') return 'ok'
  if (lower === 'err' || lower === 'error' || lower === 'failed' || lower === 'dead') return 'err'
  if (lower === 'warn' || lower === 'warning' || lower === 'skipped' || lower === 'retrying') return 'warn'
  if (lower === 'live' || lower === 'running' || lower === 'syncing') return 'live'
  if (lower === 'idle' || lower === 'paused' || lower === 'none') return 'idle'
  return null
}

export function runHealthOf(automation: Automation, pill: StatusPill): RunHealthSummary | null {
  const state = isRecord(automation.public_state) ? automation.public_state : undefined
  const rawRuns = state?.recent_runs
  if (Array.isArray(rawRuns) && rawRuns.length > 0) {
    const dots = rawRuns
      .slice(-5)
      .map(normalizeSparkState)
      .filter((s): s is SparkState => s !== null)
    if (dots.length > 0) {
      const okCount = dots.filter(d => d === 'ok').length
      const hasLive = dots.includes('live')
      const rateLabel = asString(state?.recent_runs_label)
        || (hasLive ? pill.label : pill.kind === 'off' ? 'Paused' : `${okCount}/${dots.length} ok`)
      return { dots, label: rateLabel }
    }
  }

  const runTimes = driveRunTimes(automation.drive_status)
  const hasLastRun = Boolean(runTimes.last || state?.last_run_at)
  const hasFailure = pill.kind === 'warn' || (automation.drive_status?.delivery_failures?.count || 0) > 0

  if (pill.kind === 'live') {
    return { dots: ['ok', 'ok', 'ok', 'ok', 'live'], label: pill.label }
  }
  if (hasFailure) {
    return {
      dots: hasLastRun ? ['ok', 'ok', 'ok', 'ok', 'err'] : ['idle', 'idle', 'idle', 'idle', 'err'],
      label: pill.label,
    }
  }
  if (pill.kind === 'off') {
    return {
      dots: hasLastRun ? ['ok', 'ok', 'ok', 'idle', 'idle'] : ['idle', 'idle', 'idle', 'idle', 'idle'],
      label: 'Paused',
    }
  }
  if (pill.kind === 'done') {
    return { dots: ['ok', 'ok', 'ok', 'ok', 'ok'], label: 'Completed' }
  }
  if (pill.kind === 'on' && hasLastRun) {
    return { dots: ['ok', 'ok', 'ok', 'ok', 'ok'], label: 'Healthy' }
  }
  return null
}

export function moduleSourceLabel(type?: AutomationType): string {
  const cat = asString(type?.category).toLowerCase()
  if (cat === 'data') return 'Data Sync module'
  if (cat === 'connections') return 'Channels module'
  const title = asString(type?.title)
  return title ? `${title} module` : 'Automation module'
}

export function groupAutomations(
  items: Automation[],
  statusOf: (a: Automation) => StatusPill,
  categoryFor: (a: Automation) => AutomationCategory,
): AutomationGroup[] {
  const buckets = new Map<string, Automation[]>()
  for (const def of GROUP_DEFS) buckets.set(def.key, [])

  for (const item of items) {
    const pill = statusOf(item)
    const key = pill.kind === 'warn' ? 'failing' : categoryFor(item)
    const list = buckets.get(key) || buckets.get('other')!
    list.push(item)
  }

  return GROUP_DEFS
    .map(def => ({ ...def, items: buckets.get(def.key) || [] }))
    .filter(group => group.items.length > 0)
}
