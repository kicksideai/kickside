// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))

import { asRunState } from '../api/run-state'
import {
  childLabel, isLive, openRunRoute, progressLabel, readMemory, runReason, runTime, runWord, segments, stepName, stepOpens,
  stepTime, stepTone, stepWord, writeMemory,
} from './run-state-view'

const run = asRunState({
  dataflow_id: 'df-1', title: 'Weekly report', status: 'running', started_at: '2026-12-20T10:00:00Z',
  run_id: 'run-1', workflow_id: 'wf-1', counts: { total: 3, done: 1, failed: 0, running: 1 },
  steps: [
    { id: 'a', title: 'Collect', kind: 'step', status: 'completed', duration_ms: 1200, steps: [] },
    { id: 'b', title: 'Summarize', kind: 'agent', status: 'running', started_at: '2026-12-20T10:00:02Z', steps: [] },
    { id: 'c', title: 'Send', kind: 'step', status: 'pending', steps: [] },
  ],
})

describe('run state view', () => {
  it('reads statuses through the runs vocabulary', () => {
    expect(runWord(run)).toBe('Running')
    expect(runWord({ status: 'failed' })).toBe('Failed')
    expect(isLive(run)).toBe(true)
    expect(isLive({ status: 'completed' })).toBe(false)
    expect(segments(run)).toEqual(['completed', 'running', 'pending'])
    expect(stepTone({ status: 'waiting' })).toBe('awaiting')
    expect(stepTone({ status: 'skipped' })).toBe('idle')
    expect(stepWord({ status: 'completed' })).toBe('Completed')
    expect(progressLabel(run)).toBe('1 of 3 steps')
    expect(progressLabel({ counts: { total: 1, done: 0, failed: 0, running: 1 } })).toBe('0 of 1 step')
  })

  it('shows a finished duration and a live time so far', () => {
    const now = Date.parse('2026-12-20T10:00:05Z')
    expect(runTime(run, now)).toBe('5.0s')
    expect(stepTime(run.steps[0], now)).toBe('1.2s')
    expect(stepTime(run.steps[1], now)).toBe('3.0s')
    expect(stepTime(run.steps[2], now)).toBe('')
    expect(runTime({ status: 'completed', duration_ms: 64000 }, now)).toBe('1m 4s')
  })

  it('names loop items by number and opens only steps with more to show', () => {
    expect(stepName({ title: 'Item step', iteration: 0 })).toBe('Item 1')
    expect(stepOpens(run.steps[0])).toBe(true)
    expect(stepOpens(run.steps[2])).toBe(false)
    expect(stepOpens({ ...run.steps[2], status: 'failed', reason: 'The site refused the request' })).toBe(true)
  })

  it('states the run reason once: above the steps only when no step says it', () => {
    const step = { id: 's', title: 'Check', kind: 'step', status: 'failed', reason: 'Stock count is missing', steps: [] }
    expect(runReason({ reason: 'Stock count is missing', steps: [step] })).toBe('')
    expect(runReason({ reason: 'The run timed out', steps: [step] })).toBe('The run timed out')
  })

  it('counts a step's children in their own words', () => {
    const item = { id: 'i', title: 'x', kind: 'step', status: 'completed', steps: [] }
    expect(childLabel({ kind: 'each', steps: [item, { ...item, status: 'running' }] })).toBe('1 of 2 items')
    expect(childLabel({ kind: 'loop', steps: [item] })).toBe('1 of 1 round')
    expect(childLabel({ kind: 'agent', steps: [item] })).toBe('1 of 1 step')
    expect(childLabel({ kind: 'step', steps: [] })).toBe('')
  })

  it('links a workflow run to its run view and a delegated run nowhere', () => {
    expect(openRunRoute(run)).toBe('/workflows/wf-1/runs/run-1')
    expect(openRunRoute({ run_id: undefined, workflow_id: undefined })).toBe('')
  })

  it('keeps what the person opened for the tab', () => {
    const store = new Map<string, string>()
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v) } }
    expect(readMemory(storage, 'df-1')).toEqual({ open: false, steps: [], result: false })
    writeMemory(storage, 'df-1', { open: true, steps: ['b'], result: true })
    expect(readMemory(storage, 'df-1')).toEqual({ open: true, steps: ['b'], result: true })
    expect(readMemory(storage, 'df-2')).toEqual({ open: false, steps: [], result: false })
  })
})
