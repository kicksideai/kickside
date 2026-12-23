// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure list-row & grouping models for the workflow list — no API calls, no Vue.

import type { ComponentDeletionState } from '@kickside/ui-kit/useComponentDeletion'
import type { WorkflowGroup, WorkflowGroupColor, WorkflowPreview, WorkflowSummary } from '../types'
import { normalizeLabels } from '../domain/workflow-labels'
import { relativeTime, runFailureCause, runStatusLabel, runStatusTone, type RunTone } from '../runs/run-history'

export type GroupByMode = 'folder' | 'label' | 'status' | 'flat'
export type ListViewMode = 'list' | 'cards'
export type StatusFilter = 'published' | 'edits' | 'draft' | null

export const UNGROUPED_KEY = '__ungrouped__'

export interface WorkflowRowStatus {
  published: boolean
  publishedVersion: number
  version: string | null
  hasDraft: boolean
  label: string
  tone: 'published' | 'draft'
  filterKey?: 'published' | 'edits' | 'draft'
}

export interface WorkflowRowLastRun {
  present: boolean
  tone: RunTone
  icon: string
  label: string
  duration?: string
  status: string
  cause: string
  title: string
}

export interface WorkflowRowLocation {
  present: boolean
  label: string
  title: string
}

export interface WorkflowRow extends ComponentDeletionState {
  id: string
  title: string
  description?: string
  steps: number
  runs: number
  labels: string[]
  groupId?: string | null
  groupName?: string
  groupColor?: WorkflowGroupColor
  preview?: WorkflowPreview | null
  location: WorkflowRowLocation
  subline: string
  status: WorkflowRowStatus
  lastRun: WorkflowRowLastRun
  updated: string
}

const LAST_RUN_ICON: Record<RunTone, string> = {
  ok: 'tabler:circle-check',
  error: 'tabler:alert-triangle',
  pending: 'tabler:loader-2',
}

export function rowSubline(steps: number, runs: number): string {
  const parts: string[] = []
  if (steps > 0) parts.push(`${steps} step${steps === 1 ? '' : 's'}`)
  if (runs > 0) parts.push(`${runs} run${runs === 1 ? '' : 's'}`)
  return parts.join(' · ')
}

export function rowStatus(wf: WorkflowSummary): WorkflowRowStatus {
  const v = Number(wf.published_version) || 0
  if (v > 0) {
    const hasDraft = wf.has_draft_changes === true
    return {
      published: true,
      publishedVersion: v,
      version: `v${v}`,
      hasDraft,
      label: hasDraft ? `v${v} · draft` : `v${v}`,
      tone: hasDraft ? 'draft' : 'published',
      filterKey: hasDraft ? 'edits' : 'published',
    }
  }
  return {
    published: false,
    publishedVersion: 0,
    version: null,
    hasDraft: true,
    label: 'Draft',
    tone: 'draft',
    filterKey: 'draft',
  }
}

export function rowLocation(wf: WorkflowSummary): WorkflowRowLocation {
  const name = (wf.breadcrumb || wf.parent_name || '').trim()
  if (!name) return { present: false, label: '', title: '' }
  return { present: true, label: name, title: `In ${name}` }
}

export function formatRunDuration(startedAt?: string | null, finishedAt?: string | null): string {
  if (!startedAt || !finishedAt) return ''
  const s = Date.parse(startedAt)
  const f = Date.parse(finishedAt)
  if (!Number.isFinite(s) || !Number.isFinite(f) || f < s) return ''
  const ms = f - s
  if (ms < 1000) return `${ms}ms`
  const sec = ms / 1000
  if (sec < 60) return `${sec.toFixed(1)}s`
  const min = Math.floor(sec / 60)
  const rem = Math.round(sec % 60)
  return rem > 0 ? `${min}m ${rem}s` : `${min}m`
}

export function rowLastRun(wf: WorkflowSummary, now: number = Date.now()): WorkflowRowLastRun {
  const run = wf.last_run
  if (!run || !run.status) {
    return { present: false, tone: 'pending', icon: 'tabler:minus', label: 'No runs', duration: '', status: '', cause: '', title: 'No runs yet' }
  }
  const tone = runStatusTone(run.status)
  const when = run.started_at || run.finished_at || null
  const rel = relativeTime(when, now)
  const statusText = runStatusLabel(run.status)
  const cause = runFailureCause(run)
  const duration = formatRunDuration(run.started_at, run.finished_at)
  return {
    present: true,
    tone,
    icon: LAST_RUN_ICON[tone],
    label: when ? rel : statusText,
    duration,
    status: run.status,
    cause,
    title: [statusText, when ? rel : '', duration, cause].filter(Boolean).join(' · '),
  }
}

export function toWorkflowRow(wf: WorkflowSummary, now: number = Date.now()): WorkflowRow {
  const steps = Number(wf.node_count) || (wf.preview?.n ?? 0)
  const runs = Number(wf.run_count) || 0
  return {
    id: wf.id,
    deleting_at: wf.deleting_at,
    deletion_job_id: wf.deletion_job_id,
    deletion_job: wf.deletion_job,
    title: wf.title,
    description: (wf.description ?? '').trim(),
    steps,
    runs,
    labels: normalizeLabels(wf.labels),
    groupId: wf.group_id ?? null,
    groupName: (wf.group_name ?? '').trim(),
    groupColor: wf.group_color ?? 'slate',
    preview: wf.preview ?? null,
    location: rowLocation(wf),
    subline: rowSubline(steps, runs),
    status: rowStatus(wf),
    lastRun: rowLastRun(wf, now),
    updated: wf.updated_at ? relativeTime(wf.updated_at, now) : 'No edits',
  }
}

export function mapWorkflowRows(list: WorkflowSummary[], now: number = Date.now()): WorkflowRow[] {
  return list.map((wf) => toWorkflowRow(wf, now))
}

export interface WorkflowSection {
  key: string
  folderId: string | null | undefined
  header: string
  color: WorkflowGroupColor
  empty: boolean
  editable: boolean
  rows: WorkflowRow[]
}

export function groupByFolder(
  rows: WorkflowRow[],
  folders: WorkflowGroup[],
  showEmptyFolders: boolean,
): WorkflowSection[] {
  const sections: WorkflowSection[] = []
  const byFolder = new Map<string, WorkflowRow[]>()
  const ungrouped: WorkflowRow[] = []

  const knownIds = new Set(folders.map((f) => f.id))
  for (const row of rows) {
    if (row.groupId && knownIds.has(row.groupId)) {
      const list = byFolder.get(row.groupId) ?? []
      list.push(row)
      byFolder.set(row.groupId, list)
    } else {
      ungrouped.push(row)
    }
  }

  for (const f of folders) {
    const members = byFolder.get(f.id) ?? []
    if (members.length > 0 || showEmptyFolders) {
      sections.push({
        key: `folder:${f.id}`,
        folderId: f.id,
        header: f.name,
        color: f.color,
        empty: false,
        editable: true,
        rows: members,
      })
    }
  }

  if (ungrouped.length > 0 || sections.length === 0) {
    sections.push({
      key: `folder:${UNGROUPED_KEY}`,
      folderId: null,
      header: 'Uncategorized',
      color: 'slate',
      empty: true,
      editable: false,
      rows: ungrouped,
    })
  }
  return sections
}

export function groupByStatus(rows: WorkflowRow[]): WorkflowSection[] {
  const defs: Array<{ key: 'published' | 'edits' | 'draft'; header: string; color: WorkflowGroupColor }> = [
    { key: 'published', header: 'Published', color: 'emerald' },
    { key: 'edits', header: 'Published with draft edits', color: 'amber' },
    { key: 'draft', header: 'Drafts', color: 'slate' },
  ]
  return defs
    .map((d) => ({
      key: `status:${d.key}`,
      folderId: undefined,
      header: d.header,
      color: d.color,
      empty: d.key === 'draft',
      editable: false,
      rows: rows.filter((r) => r.status.filterKey === d.key),
    }))
    .filter((s) => s.rows.length > 0)
}

export type ListItem =
  | {
      kind: 'header'
      key: string
      header: string
      empty: boolean
      count: number
      color?: WorkflowGroupColor
      folderId?: string | null
      editable?: boolean
      summary?: string
      collapsed?: boolean
    }
  | { kind: 'row'; key: string; row: WorkflowRow }
