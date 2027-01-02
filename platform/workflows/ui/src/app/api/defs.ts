// Workflow definition lifecycle: list, create, delete, state read, command apply, and the
// undo/redo edit stream — plus the tool argument-schema read a tool node's config form uses.

import { api } from '@wippy-fe/proxy'
import type { ApplyResult, WorkflowPreview, WorkflowPreviewEdge, WorkflowPreviewKind, WorkflowPreviewNode, WorkflowSummary } from '../types'
import type { Command } from './commands'
import { normalizeLabels } from '../domain/workflow-labels'
import { normalizeGroupColor } from './groups'
import { asInterface, asRecord, get, post, payloadErrorMessage } from './http'

const PREVIEW_KINDS = new Set<WorkflowPreviewKind>([
  'trigger', 'agent', 'condition', 'tool', 'review', 'action', 'subflow', 'end',
])

function asPreview(raw: unknown): WorkflowPreview | null {
  const rec = asRecord(raw)
  if (!Array.isArray(rec.nodes)) return null
  const nodes: WorkflowPreviewNode[] = []
  for (const item of rec.nodes.slice(0, 12)) {
    const n = asRecord(item)
    const k = String(n.k ?? 'action') as WorkflowPreviewKind
    nodes.push({
      id: String(n.id ?? `n${nodes.length + 1}`),
      k: PREVIEW_KINDS.has(k) ? k : 'action',
      l: String(n.l ?? '').slice(0, 40),
      x: Math.max(0, Math.min(100, Math.round(Number(n.x ?? 50) || 0))),
      y: Math.max(0, Math.min(100, Math.round(Number(n.y ?? 50) || 0))),
    })
  }
  const edges: WorkflowPreviewEdge[] = []
  if (Array.isArray(rec.edges)) {
    for (const item of rec.edges.slice(0, 24)) {
      if (!Array.isArray(item) || item.length < 2) continue
      const from = Number(item[0])
      const to = Number(item[1])
      if (!Number.isInteger(from) || !Number.isInteger(to)) continue
      if (from < 0 || from >= nodes.length || to < 0 || to >= nodes.length) continue
      const branch = item[2]
      if (branch === 'true' || branch === 'false' || branch === 'error') {
        edges.push([from, to, branch])
      } else {
        edges.push([from, to])
      }
    }
  }
  return {
    n: Number(rec.n ?? nodes.length) || nodes.length,
    e: Number(rec.e ?? edges.length) || edges.length,
    nodes,
    edges,
  }
}

export interface ListWorkflowsOptions {
  id?: string
  filter?: 'published'
  groupId?: string
  limit?: number
  offset?: number
  includeInterfaces?: boolean
  includePreviews?: boolean
  singlePage?: boolean
}

export async function listWorkflowsPage(options: ListWorkflowsOptions = {}): Promise<{ workflows: WorkflowSummary[]; nextOffset: number | null }> {
  const params = new URLSearchParams()
  if (options.id) params.set('id', options.id)
  if (options.filter === 'published') params.set('published', 'true')
  if (options.groupId) params.set('group_id', options.groupId)
  const fields = ['labels', 'head_seq']
  if (options.includeInterfaces !== false) {
    fields.push('interface', 'published_interface')
  }
  fields.push(
    'published_def_seq', 'has_draft_changes',
    'parent_id', 'parent_name', 'breadcrumb', 'last_run', 'node_count', 'run_count',
  )
  if (options.includePreviews) {
    fields.push('group_id', 'group_name', 'group_color', 'description', 'preview')
  }
  params.set('fields', fields.join(','))
  params.set('limit', String(options.limit ?? 100))
  params.set('offset', String(options.offset ?? 0))
  const data = await get(`/api/v1/workflows?${params}`)
  if (!Array.isArray(data.workflows)) throw new Error('The server returns no workflow page.')
  const rows = (data.workflows as Record<string, unknown>[]).map((r): WorkflowSummary => {
    const lastRun = asRecord(r.last_run)
    return {
      id: String(r.id || ''),
      title: String(r.title || 'Untitled Workflow'),
      deleting_at: r.deleting_at == null ? undefined : String(r.deleting_at),
      deletion_job_id: r.deletion_job_id == null ? undefined : String(r.deletion_job_id),
      status: r.status != null ? String(r.status) : undefined,
      labels: normalizeLabels(r.labels),
      group_id: r.group_id != null && r.group_id !== '' ? String(r.group_id) : null,
      group_name: r.group_name != null ? String(r.group_name) : undefined,
      group_color: r.group_color != null ? normalizeGroupColor(r.group_color) : undefined,
      description: r.description != null ? String(r.description) : undefined,
      preview: asPreview(r.preview),
      updated_at: r.updated_at != null ? String(r.updated_at) : undefined,
      node_count: r.node_count != null ? Number(r.node_count) : undefined,
      run_count: r.run_count != null ? Number(r.run_count) : undefined,
      head_seq: r.head_seq != null ? Number(r.head_seq) : undefined,
      interface: asInterface(r.interface),
      published_version: r.published_version != null ? Number(r.published_version) : undefined,
      published_def_seq: r.published_def_seq != null ? Number(r.published_def_seq) : undefined,
      published_interface: asInterface(r.published_interface),
      has_draft_changes: r.has_draft_changes === true,
      parent_id: r.parent_id != null ? String(r.parent_id) : undefined,
      parent_name: r.parent_name != null ? String(r.parent_name) : undefined,
      breadcrumb: r.breadcrumb != null ? String(r.breadcrumb) : undefined,
      last_run: Object.keys(lastRun).length ? {
        run_id: String(lastRun.run_id || ''),
        status: String(lastRun.status || ''),
        error: lastRun.error != null ? String(lastRun.error) : null,
        started_at: lastRun.started_at != null ? String(lastRun.started_at) : null,
        finished_at: lastRun.finished_at != null ? String(lastRun.finished_at) : null,
      } : null,
    }
  })
  const next = data.next_offset
  const offset = options.offset ?? 0
  if (next != null && (typeof next !== 'number' || !Number.isSafeInteger(next) || next <= offset)) {
    throw new Error('The server returns an invalid workflow offset.')
  }
  return { workflows: rows, nextOffset: next == null ? null : (next as number) }
}

export async function listWorkflows(options: ListWorkflowsOptions = {}): Promise<WorkflowSummary[]> {
  if (options.singlePage) {
    const page = await listWorkflowsPage(options)
    return page.workflows
  }
  const rows: WorkflowSummary[] = []
  let offset: number | null = options.offset ?? 0
  while (offset !== null) {
    const page = await listWorkflowsPage({ ...options, limit: options.limit ?? 100, offset })
    rows.push(...page.workflows)
    offset = page.nextOffset
  }
  return rows
}

export async function createWorkflow(title: string, parentId?: string): Promise<string> {
  const data = await post('/api/v1/workflows', { title, parent_id: parentId || undefined })
  const id = String(data.flow_id || '')
  if (!id) throw new Error('the server did not return a Workflow id')
  return id
}

// Remove a workflow component through the shared teardown (DELETE /api/v1/workflows/{id}),
// which purges the definition tables. Used to clear abandoned empty drafts and to delete a
// workflow from its row.
export async function deleteWorkflow(id: string): Promise<void> {
  if (!id) return
  const { data } = await api.delete(`/api/v1/workflows/${encodeURIComponent(id)}`)
  if (data && data.success === false) throw new Error(String(data.error || 'delete failed'))
}

export async function getState(id: string): Promise<Record<string, unknown>> {
  const data = await get(`/api/v1/workflows/${encodeURIComponent(id)}/state`)
  const inner = data.state
  return inner && typeof inner === 'object' ? (inner as Record<string, unknown>) : data
}

function asApplyResult(data: Record<string, unknown>): ApplyResult {
  return {
    events: Array.isArray(data.events) ? (data.events as ApplyResult['events']) : [],
    head_seq: Number(data.head_seq || 0),
    can_undo: data.can_undo === true,
    can_redo: data.can_redo === true,
  }
}

export async function applyCommands(id: string, commands: Command[]): Promise<ApplyResult> {
  // The host proxy supplies authentication. Fetch keepalive allows the current
  // writer to complete during reload; unsent successors live in the journal.
  // Keepalive has a 64 KiB browser-wide body budget. Larger definitions use the
  // ordinary request and remain recoverable from their durable checkpoint.
  const body = { commands }
  const keepalive = new TextEncoder().encode(JSON.stringify(body)).byteLength < 60 * 1024
  const { data } = await api.post(`/api/v1/workflows/${encodeURIComponent(id)}/apply`, body, {
    adapter: 'fetch', fetchOptions: { keepalive },
  })
  if (data && data.success === false) throw new Error(payloadErrorMessage(data, 'request failed'))
  return asApplyResult(data)
}

export async function undo(id: string): Promise<ApplyResult> {
  const data = await post(`/api/v1/workflows/${encodeURIComponent(id)}/undo`, {})
  return asApplyResult(data)
}

export async function redo(id: string): Promise<ApplyResult> {
  const data = await post(`/api/v1/workflows/${encodeURIComponent(id)}/redo`, {})
  return asApplyResult(data)
}
