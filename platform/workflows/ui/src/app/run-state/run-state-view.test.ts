// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))

import { asRunState, type RunStep } from '../api/run-state'
import {
  activity, childLabel, currentSteps, failureSentence, isLive, isSingle, listedSteps, openRunRoute, readMemory, readable,
  readableTime, runFailure, runTime, runTone, runWord, stepName, stepOpens, stepTime, stepTone, stepWord, stepsLabel, writeMemory,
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
const [collect, summarize, send] = run.steps
const now = Date.parse('2026-12-20T10:00:05Z')
const child = (over: Partial<RunStep>): RunStep => ({ id: Math.random().toString(), title: 'Count', kind: 'step', status: 'completed', steps: [], ...over })

describe('run state view', () => {
  it('reads statuses through the runs vocabulary', () => {
    expect(runWord(run)).toBe('Running')
    expect(isLive(run)).toBe(true)
    expect(isLive({ status: 'completed' })).toBe(false)
    expect(['running', 'pending', 'waiting', 'completed', 'failed', 'cancelled', 'terminated'].map((status) => runTone({ status })))
      .toEqual(['running', 'running', 'waiting', 'completed', 'failed', 'stopped', 'stopped'])
    expect(stepTone({ status: 'waiting' })).toBe('awaiting')
    expect(stepTone({ status: 'cancelled' })).toBe('stopped')
  })

  it('says a step’s status in words only where its mark leaves a question', () => {
    expect(stepWord({ status: 'completed' }, 'completed')).toBe('')
    expect(stepWord({ status: 'running' }, 'running')).toBe('')
    expect(stepWord({ status: 'pending' }, 'running')).toBe('')
    expect(stepWord({ status: 'pending' }, 'failed')).toBe('Not started')
    expect(stepWord({ status: 'pending' }, 'completed')).toBe('Skipped')
    expect(stepWord({ status: 'failed' }, 'failed')).toBe('Failed')
    expect(stepWord({ status: 'cancelled' }, 'stopped')).toBe('Cancelled')
  })

  it('rounds times to what a person reads', () => {
    expect([135, 949, 1310, 9940, 9960, 42400, 64000, 3_900_000].map((ms) => readableTime(ms)))
      .toEqual(['', '', '1.3 s', '9.9 s', '10 s', '42 s', '1 min 4 s', '1 h 5 min'])
    expect(readableTime(3900, true)).toBe('3 s')
    expect(runTime(run, now)).toBe('5 s')
    expect(stepTime(collect, now)).toBe('1.2 s')
    expect(stepTime(summarize, now)).toBe('3 s')
    expect(stepTime(send, now)).toBe('')
  })

  it('folds the steps into one line', () => {
    expect(stepsLabel(run, now)).toBe('1 of 3 steps done, 5 s')
    const finished = { ...run, status: 'completed', duration_ms: 4200, steps: [collect, { ...summarize, status: 'completed' }, { ...send, status: 'completed' }] }
    expect(stepsLabel(finished, now)).toBe('3 steps, 4.2 s')
    expect(stepsLabel({ ...finished, steps: [collect, { ...summarize, status: 'completed' }, send] }, now)).toBe('2 steps, 4.2 s')
    expect(stepsLabel({ ...finished, duration_ms: 300 }, now)).toBe('3 steps')
  })

  it('shows one clock while the current step has run as long as the run', () => {
    const at = (started_at: string) => ({ ...run, steps: [collect, { ...summarize, started_at }, send] })
    expect(stepsLabel(at('2026-12-20T10:00:00.140Z'), now)).toBe('1 of 3 steps done')
    expect(stepsLabel(at('2026-12-20T10:00:02Z'), now)).toBe('1 of 3 steps done, 5 s')
    const waiting = { ...run, status: 'waiting', steps: [collect, { ...summarize, status: 'waiting', started_at: '2026-12-20T10:00:00.140Z' }] }
    expect(stepsLabel(waiting, now)).toBe('1 of 2 steps done')
  })

  it('names what the run is at: the running steps, the wait, or the step it ended on', () => {
    expect(currentSteps(run).map((s) => s.id)).toEqual(['b'])
    expect(currentSteps({ status: 'waiting', steps: [collect, { ...send, status: 'waiting' }] }).map((s) => s.id)).toEqual(['c'])
    expect(currentSteps({ status: 'cancelled', steps: [collect, { ...summarize, status: 'cancelled' }, send] }).map((s) => s.id)).toEqual(['b'])
    expect(currentSteps({ status: 'completed', steps: run.steps })).toEqual([])
  })

  it('takes a run of one step as that step and lists what it did', () => {
    const agent = { ...summarize, steps: [child({ title: 'Search contracts' })] }
    const handoff = { ...run, steps: [agent] }
    expect(isSingle(run)).toBe(false)
    expect(isSingle(handoff)).toBe(true)
    expect(listedSteps(handoff).map((s) => s.title)).toEqual(['Search contracts'])
    expect(stepsLabel(handoff, now)).toBe('1 action, 5 s')
    expect(activity(agent)).toBe('Working on the answer')
    expect(activity({ ...agent, steps: [child({ title: 'Search contracts', status: 'running' })] })).toBe('Using Search contracts')
  })

  it('chooses the failure sentence by code and keeps the server’s text apart', () => {
    const failed = { ...summarize, status: 'failed', code: 'agent_not_found', reason: "Failed to load agent 'user_agent:1'" }
    expect(runFailure({ status: 'failed', steps: [collect, failed, send], reason: 'Node failed' })).toEqual({
      step: 'Summarize', sentence: 'The agent for this step no longer exists, or it is no longer shared with you.', detail: "Failed to load agent 'user_agent:1'",
    })
    expect(failureSentence('tool_approval_required')).toBe('This step needs a tool that asks for approval first, and nobody can be asked here.')
    expect(failureSentence('tool_approval_unchecked')).toBe('This step was stopped because it could not be checked whether its tool needs approval.')
    expect(failureSentence('SOMETHING_NEW')).toBe('This step stopped with an error.')
    expect(failureSentence(undefined)).toBe('This step stopped with an error.')
    expect(runFailure({ status: 'failed', steps: [collect], reason: 'The engine stopped' })).toEqual({ step: '', sentence: 'The run stopped with an error.', detail: 'The engine stopped' })
    expect(runFailure(run)).toBeNull()
  })

  it('numbers the steps of an item or a round and counts each item once', () => {
    const items = [child({ iteration: 1 }), child({ iteration: 1, title: 'Record' }), child({ iteration: 2 }), child({ iteration: 2, title: 'Record', status: 'running' })]
    expect(stepName(items[2], { kind: 'each', steps: items })).toBe('Item 2: Count')
    expect(stepName(items[2], { kind: 'each', steps: [items[0], items[2]] })).toBe('Item 2')
    expect(stepName(items[2], { kind: 'loop', steps: [items[0], items[2]] })).toBe('Round 2')
    expect(stepName({ title: 'Search contracts', iteration: 1 }, { kind: 'agent', steps: [] })).toBe('Search contracts')
    expect(childLabel({ kind: 'each', steps: items })).toBe('1 of 2 items done')
    expect(childLabel({ kind: 'each', steps: items.slice(0, 2) })).toBe('1 item')
    expect(childLabel({ kind: 'loop', steps: [child({ iteration: 1 }), child({ iteration: 2 })] })).toBe('2 rounds')
    expect(childLabel({ kind: 'step', steps: [] })).toBe('')
  })

  it('opens only steps with more to show', () => {
    expect(stepOpens(collect)).toBe(true)
    expect(stepOpens(send)).toBe(false)
    expect(stepOpens({ ...send, status: 'failed', reason: 'The site refused the request' })).toBe(true)
  })

  it('reads a result as prose, as facts, or as one line about its data', () => {
    expect(readable('Done.')).toEqual({ kind: 'text', text: 'Done.' })
    expect(readable({ result: { note: 'Done.' } })).toEqual({ kind: 'text', text: 'Done.' })
    expect(readable({ supplier_name: 'Cocoa Traders', crates: 1200, approved: true, sites: ['Oslo', 'Porto'] })).toEqual({ kind: 'facts', facts: [
      { label: 'Supplier name', value: 'Cocoa Traders' }, { label: 'Crates', value: '1,200' }, { label: 'Approved', value: 'Yes' }, { label: 'Sites', value: 'Oslo, Porto' },
    ] })
    expect(readable([{ a: 1 }, { a: 2 }])).toMatchObject({ kind: 'json', summary: 'A list of 2 entries.' })
    expect(readable({ a: { b: 1 }, c: 2 })).toMatchObject({ kind: 'json', summary: 'Data in 2 parts.' })
    for (const nothing of [undefined, null, '', {}]) expect(readable(nothing)).toEqual({ kind: 'none' })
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
