// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Typed client for user-defined workflow folders (groups) and workflow list metadata.

import { api } from '@wippy-fe/proxy'
import type { WorkflowGroup, WorkflowGroupColor } from '../types'
import { asRecord, get, payloadErrorMessage, post } from './http'

const VALID_COLORS = new Set<WorkflowGroupColor>(['coral', 'blue', 'emerald', 'amber', 'violet', 'slate'])

export function normalizeGroupColor(raw: unknown): WorkflowGroupColor {
  const s = String(raw ?? 'slate').toLowerCase() as WorkflowGroupColor
  return VALID_COLORS.has(s) ? s : 'slate'
}

function asGroup(raw: unknown): WorkflowGroup {
  const r = asRecord(raw)
  return {
    id: String(r.id ?? ''),
    name: String(r.name ?? ''),
    color: normalizeGroupColor(r.color),
    sort_order: Number(r.sort_order ?? 0) || 0,
    workflow_count: Number(r.workflow_count ?? 0) || 0,
  }
}

export interface WorkflowGroupsResponse {
  groups: WorkflowGroup[]
  ungrouped_count: number
}

export async function listWorkflowGroups(): Promise<WorkflowGroupsResponse> {
  const data = await get('/api/v1/workflow-groups')
  const rawGroups = Array.isArray(data.groups) ? data.groups : []
  return {
    groups: rawGroups.map(asGroup).filter((g) => g.id !== ''),
    ungrouped_count: Number(data.ungrouped_count ?? 0) || 0,
  }
}

export async function createWorkflowGroup(name: string, color: WorkflowGroupColor = 'coral'): Promise<WorkflowGroup> {
  const data = await post('/api/v1/workflow-groups', { name: name.trim(), color })
  return asGroup(data.group)
}

export async function updateWorkflowGroup(
  id: string,
  patch: { name?: string; color?: WorkflowGroupColor; sort_order?: number },
): Promise<WorkflowGroup> {
  const { data } = await api.patch(`/api/v1/workflow-groups/${encodeURIComponent(id)}`, patch)
  const record = asRecord(data)
  if (record.success === false) throw new Error(payloadErrorMessage(record, 'Could not update folder.'))
  return asGroup(record.group)
}

export async function deleteWorkflowGroup(id: string): Promise<void> {
  const { data } = await api.delete(`/api/v1/workflow-groups/${encodeURIComponent(id)}`)
  const record = asRecord(data)
  if (record.success === false) throw new Error(payloadErrorMessage(record, 'Could not delete folder.'))
}

export async function setWorkflowGroup(workflowId: string, groupId: string | null): Promise<string | null> {
  const data = await post(`/api/v1/workflows/${encodeURIComponent(workflowId)}/group`, { group_id: groupId })
  return data.group_id == null || data.group_id === '' ? null : String(data.group_id)
}

export async function setWorkflowDescription(workflowId: string, description: string): Promise<string> {
  const data = await post(`/api/v1/workflows/${encodeURIComponent(workflowId)}/description`, { description })
  return String(data.description ?? '')
}
