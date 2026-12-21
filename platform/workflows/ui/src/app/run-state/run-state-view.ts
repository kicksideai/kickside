// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The chat card's testable core: what a run state reads as on screen. Status words and
// tones come from the runs vocabulary (run-history for the run, run-overlay for steps),
// durations and payload previews from the run inspector, so the card, the runs panel and
// the canvas say the same thing about the same run.

import type { RunState, RunStep } from '../api/run-state'
import { runStatus, runStatusLabel, runStatusTone, type RunTone } from '../runs/run-history'
import { isLiveRunStatus, normalizeNodeStatus, type NodeRunStatus } from '../runs/run-overlay'
import { formatDuration, stringifyPayload, truncatePayload } from '../runs/run-detail'

export type StepTone = NodeRunStatus

export function runWord(state: Pick<RunState, 'status'>): string {
  return runStatusLabel(runStatus({ status: state.status }))
}

export function runTone(state: Pick<RunState, 'status'>): RunTone | 'waiting' {
  if (state.status === 'waiting') return 'waiting'
  return runStatusTone(state.status)
}

export function isLive(state: Pick<RunState, 'status'>): boolean {
  return isLiveRunStatus(state.status)
}

export function stepTone(step: Pick<RunStep, 'status'>): StepTone {
  if (step.status === 'waiting') return 'awaiting'
  return normalizeNodeStatus(step.status)
}

export function stepWord(step: Pick<RunStep, 'status'>): string {
  return runStatusLabel(step.status)
}

// The name a step shows: an iteration of a loop or a for-each reads as its item number.
export function stepName(step: Pick<RunStep, 'title' | 'iteration'>): string {
  if (typeof step.iteration === 'number') return `Item ${step.iteration + 1}`
  return step.title
}

function elapsed(startedAt: string | undefined, now: number): number | undefined {
  if (!startedAt) return undefined
  const t = Date.parse(startedAt)
  return Number.isFinite(t) ? Math.max(0, now - t) : undefined
}

// A finished run or step shows its measured duration; a live one its time so far.
export function runTime(state: Pick<RunState, 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  const ms = state.duration_ms ?? (isLive(state) ? elapsed(state.started_at, now) : undefined)
  return ms === undefined ? '' : formatDuration(ms)
}

export function stepTime(step: Pick<RunStep, 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  if (step.duration_ms !== undefined) return formatDuration(step.duration_ms)
  const tone = stepTone(step)
  if (tone === 'running' || tone === 'awaiting') {
    const ms = elapsed(step.started_at, now)
    return ms === undefined ? '' : formatDuration(ms)
  }
  return ''
}

// The run's own reason, shown above the steps only when no step already says it.
export function runReason(state: Pick<RunState, 'reason' | 'steps'>): string {
  if (!state.reason) return ''
  const said = (steps: RunStep[]): boolean => steps.some((s) => s.reason === state.reason || said(s.steps))
  return said(state.steps) ? '' : state.reason
}

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many
}

// "2 of 3 steps": the run's top-level steps that are done.
export function progressLabel(state: Pick<RunState, 'counts'>): string {
  const { done, total } = state.counts
  return total > 0 ? `${done} of ${total} ${plural(total, 'step', 'steps')}` : ''
}

// The children of a step, counted in the step's own words: a for-each has items, a loop
// has rounds, anything else has steps.
export function childLabel(step: Pick<RunStep, 'kind' | 'steps'>): string {
  const total = step.steps.length
  if (!total) return ''
  const done = step.steps.filter((s) => stepTone(s) === 'completed').length
  const noun = step.kind === 'each' ? plural(total, 'item', 'items')
    : step.kind === 'loop' ? plural(total, 'round', 'rounds')
      : plural(total, 'step', 'steps')
  return `${done} of ${total} ${noun}`
}

// The header's progress rail: one segment per top-level step, in order.
export function segments(state: Pick<RunState, 'steps'>): StepTone[] {
  return state.steps.map(stepTone)
}

// A step opens when there is something more to see: its children, its reason or, once
// it has finished, its output.
export function stepOpens(step: RunStep): boolean {
  if (step.steps.length > 0 || !!step.reason) return true
  const tone = stepTone(step)
  return tone === 'completed' || tone === 'failed'
}

// The shell route of the run in the Workflows view; empty for a run that is not a
// workflow run (a delegated agent run).
export function openRunRoute(state: Pick<RunState, 'workflow_id' | 'run_id'>): string {
  if (!state.workflow_id || !state.run_id) return ''
  return `/workflows/${encodeURIComponent(state.workflow_id)}/runs/${encodeURIComponent(state.run_id)}`
}

export interface PayloadPreview {
  text: string
  hiddenLines: number
}

export function payloadPreview(value: unknown, maxLines = 24): PayloadPreview {
  const t = truncatePayload(stringifyPayload(value), maxLines)
  return { text: t.preview, hiddenLines: t.hiddenLines }
}

// What the person opened in this card, kept for the browser tab so a card that the
// chat mounts again shows what was open.
export interface CardMemory {
  open: boolean
  steps: string[]
  result: boolean
}

const EMPTY: CardMemory = { open: false, steps: [], result: false }

export function memoryKey(dataflowId: string): string {
  return `kickside-run-state:${dataflowId}`
}

export function readMemory(storage: Pick<Storage, 'getItem'>, dataflowId: string): CardMemory {
  if (!dataflowId) return { ...EMPTY, steps: [] }
  const raw = JSON.parse(storage.getItem(memoryKey(dataflowId)) || 'null') as Partial<CardMemory> | null
  if (!raw || typeof raw !== 'object') return { ...EMPTY, steps: [] }
  return {
    open: raw.open === true,
    steps: Array.isArray(raw.steps) ? raw.steps.filter((s): s is string => typeof s === 'string') : [],
    result: raw.result === true,
  }
}

export function writeMemory(storage: Pick<Storage, 'setItem'>, dataflowId: string, memory: CardMemory): void {
  if (!dataflowId) return
  storage.setItem(memoryKey(dataflowId), JSON.stringify(memory))
}
