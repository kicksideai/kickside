// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The run state read: one run (a workflow run or a delegated agent run) with its steps,
// as the server folds it (runs/run_state.lua). The chat card reads it once and again
// when the run's dataflow announces a change; a step's output is read when it is opened.

import { asRecord, get } from './http'

export interface RunStep {
  id: string
  title: string
  kind: string
  status: string
  started_at?: string
  finished_at?: string
  duration_ms?: number
  iteration?: number
  reason?: string
  code?: string
  note?: string
  /** Where the person who reads this answers the waiting step, as an app route. */
  answer_route?: string
  steps: RunStep[]
}

export interface RunStateCounts {
  total: number
  done: number
  failed: number
  running: number
}

export interface RunState {
  dataflow_id: string
  title: string
  status: string
  started_at?: string
  finished_at?: string
  duration_ms?: number
  run_id?: string
  workflow_id?: string
  reason?: string
  code?: string
  result?: unknown
  counts: RunStateCounts
  steps: RunStep[]
}

export interface RunStepDetail {
  id: string
  status: string
  output?: unknown
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '' ? value : undefined
}

function num(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function asStep(raw: unknown): RunStep {
  const r = asRecord(raw)
  return {
    id: String(r.id || ''),
    title: String(r.title || ''),
    kind: String(r.kind || 'step'),
    status: String(r.status || 'pending'),
    started_at: text(r.started_at),
    finished_at: text(r.finished_at),
    duration_ms: num(r.duration_ms),
    iteration: num(r.iteration),
    reason: text(r.reason),
    code: text(r.code),
    note: text(r.note),
    answer_route: text(r.answer_route),
    steps: Array.isArray(r.steps) ? r.steps.map(asStep) : [],
  }
}

export function asRunState(raw: unknown): RunState {
  const r = asRecord(raw)
  const c = asRecord(r.counts)
  return {
    dataflow_id: String(r.dataflow_id || ''),
    title: String(r.title || ''),
    status: String(r.status || 'pending'),
    started_at: text(r.started_at),
    finished_at: text(r.finished_at),
    duration_ms: num(r.duration_ms),
    run_id: text(r.run_id),
    workflow_id: text(r.workflow_id),
    reason: text(r.reason),
    code: text(r.code),
    ...(r.result !== undefined ? { result: r.result } : {}),
    counts: { total: num(c.total) ?? 0, done: num(c.done) ?? 0, failed: num(c.failed) ?? 0, running: num(c.running) ?? 0 },
    steps: Array.isArray(r.steps) ? r.steps.map(asStep) : [],
  }
}

export async function getRunState(dataflowId: string): Promise<RunState> {
  const data = await get(`/api/v1/workflow-runs/${encodeURIComponent(dataflowId)}/state`)
  return asRunState(data.state)
}

export async function getRunStep(dataflowId: string, stepId: string): Promise<RunStepDetail> {
  const data = await get(`/api/v1/workflow-runs/${encodeURIComponent(dataflowId)}/steps/${encodeURIComponent(stepId)}`)
  const r = asRecord(data.step)
  return {
    id: String(r.id || stepId),
    status: String(r.status || ''),
    ...(r.output !== undefined ? { output: r.output } : {}),
  }
}
