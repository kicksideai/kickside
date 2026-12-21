// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The chat card's testable core: what a run state reads as on screen. Status words and
// tones come from the runs vocabulary (run-history for the run, run-overlay for steps),
// so the card, the runs panel and the canvas say the same thing about the same run.

import type { RunState, RunStep } from '../api/run-state'
import { runStatus, runStatusLabel } from '../runs/run-history'
import { isLiveRunStatus, normalizeNodeStatus, type NodeRunStatus } from '../runs/run-overlay'
import { stringifyPayload, truncatePayload } from '../runs/run-detail'

export type StepTone = NodeRunStatus | 'stopped'
export type RunTone = 'running' | 'waiting' | 'completed' | 'failed' | 'stopped'

function stopped(status: string): boolean {
  return status === 'cancelled' || status === 'terminated'
}

export function runWord(state: Pick<RunState, 'status'>): string {
  return runStatusLabel(runStatus({ status: state.status }))
}

export function runTone(state: Pick<RunState, 'status'>): RunTone {
  if (state.status === 'waiting') return 'waiting'
  if (stopped(state.status)) return 'stopped'
  const tone = normalizeNodeStatus(state.status)
  return tone === 'completed' || tone === 'failed' ? tone : 'running'
}

export function isLive(state: Pick<RunState, 'status'>): boolean {
  return isLiveRunStatus(state.status)
}

export function stepTone(step: Pick<RunStep, 'status'>): StepTone {
  if (step.status === 'waiting') return 'awaiting'
  if (stopped(step.status)) return 'stopped'
  return normalizeNodeStatus(step.status)
}

// The word a step row says beside its name. A finished or running step says it with its mark
// alone, and so does one a live run has not reached. A finished run went another way past the
// steps it never started; any other ended run did not get to them.
export function stepWord(step: Pick<RunStep, 'status'>, run: RunTone): string {
  const tone = stepTone(step)
  if (tone === 'completed' || tone === 'running') return ''
  if (tone === 'pending' || tone === 'idle') {
    if (run === 'completed') return 'Skipped'
    return run === 'failed' || run === 'stopped' ? 'Not started' : ''
  }
  return runStatusLabel(step.status)
}

// The name a step shows. The steps a for-each or a loop repeats carry the number of their
// item or round, and their own title where one item takes more than one step.
export function stepName(step: Pick<RunStep, 'title' | 'iteration'>, parent?: Pick<RunStep, 'kind' | 'steps'>): string {
  const noun = parent && ({ each: 'Item', loop: 'Round' } as Record<string, string>)[parent.kind]
  if (!noun || step.iteration === undefined) return step.title
  const number = `${noun} ${step.iteration}`
  return parent.steps.every((s) => s.title === step.title) ? number : `${number}: ${step.title}`
}

// ── Time ────────────────────────────────────────────────────────────────────

// A duration as a person reads it. Less than a second says nothing worth reading. Tenths
// show only below ten seconds, where they tell steps apart; a live clock counts seconds.
export function readableTime(ms: number, live = false): string {
  if (!Number.isFinite(ms) || ms < 950) return ''
  if (ms < 9950 && !live) return `${(ms / 1000).toFixed(1)} s`
  const seconds = live ? Math.floor(ms / 1000) : Math.round(ms / 1000)
  if (seconds < 60) return `${seconds} s`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} min ${seconds % 60} s`
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`
}

function elapsed(startedAt: string | undefined, now: number): number | undefined {
  if (!startedAt) return undefined
  const t = Date.parse(startedAt)
  return Number.isFinite(t) ? Math.max(0, now - t) : undefined
}

function time(live: boolean, startedAt: string | undefined, duration: number | undefined, now: number): string {
  if (duration !== undefined) return readableTime(duration)
  const ms = live ? elapsed(startedAt, now) : undefined
  return ms === undefined ? '' : readableTime(ms, true)
}

// A finished run or step shows its measured duration; a live one its time so far.
export function runTime(state: Pick<RunState, 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  return time(isLive(state), state.started_at, state.duration_ms, now)
}

export function stepTime(step: Pick<RunStep, 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  const tone = stepTone(step)
  return time(tone === 'running' || tone === 'awaiting', step.started_at, step.duration_ms, now)
}

// ── What the run is about now ───────────────────────────────────────────────

// A run of one step (a question handed to another agent) is that step: its name and its
// status are the run's.
export function isSingle(state: Pick<RunState, 'steps'>): boolean {
  return state.steps.length === 1
}

// The steps the card lists: the run's, or what the one step of a run did (the tools an
// agent used).
export function listedSteps(state: Pick<RunState, 'steps'>): RunStep[] {
  return isSingle(state) ? state.steps[0].steps : state.steps
}

// The top-level steps a live run is at, or the one it ended on when it did not finish.
export function currentSteps(state: Pick<RunState, 'status' | 'steps'>): RunStep[] {
  const tone = runTone(state)
  if (tone === 'completed') return []
  if (tone === 'failed') return state.steps.filter((s) => stepTone(s) === 'failed').slice(0, 1)
  if (tone === 'stopped') {
    const at = state.steps.filter((s) => ['running', 'awaiting', 'stopped'].includes(stepTone(s)))
    return at.slice(0, 1)
  }
  const wanted = tone === 'waiting' ? 'awaiting' : 'running'
  return state.steps.filter((s) => stepTone(s) === wanted)
}

// What the one step of a live run does right now: the tool it is using, else its answer.
export function activity(step: Pick<RunStep, 'steps' | 'kind'>): string {
  const child = [...step.steps].reverse().find((s) => ['running', 'awaiting'].includes(stepTone(s)))
  if (child) return `Using ${child.title}`
  return step.kind === 'agent' ? 'Working on the answer' : 'Working'
}

// ── Failure ─────────────────────────────────────────────────────────────────

// The sentence a failure leads with, chosen by the code the failure carries. The
// server's own text stays behind Details.
const SENTENCES: Record<string, string> = {
  agent_not_found: 'The agent for this step no longer exists, or it is no longer shared with you.',
  agent_model_required: 'The agent for this step has no model.',
  AGENT_LOAD_FAILED: 'The agent for this step could not be loaded.',
  AGENT_EXEC_FAILED: 'The agent ran into an error before it finished.',
  UNPRODUCTIVE_STEPS: 'The agent ended without an answer.',
  TOOL_EXEC_FAILED: 'A tool the agent used failed.',
  STEP_FUNCTION_FAILED: 'The agent ran into an error before it finished.',
  DELEGATION_FAILED: 'The agent could not hand the work to another agent.',
  INPUT_VALIDATION_FAILED: 'This step got data it cannot use.',
  INPUT_MISSING: 'This step got no data to work with.',
  NO_INPUT_DATA: 'This step got no data to work with.',
  ITERATION_FAILED: 'One of the items failed.',
  MAX_ITERATIONS_EXCEEDED: 'The step repeated as often as it may and did not finish.',
  CHILD_WORKFLOW_FAILED: 'The workflow this step runs failed.',
  SIGNAL_TIMEOUT: 'Nobody answered in time.',
  tool_approval_required: 'This step needs a tool that asks for approval first, and nobody can be asked here.',
  tool_approval_unchecked: 'This step was stopped because it could not be checked whether its tool needs approval.',
}

export function failureSentence(code: string | undefined): string {
  return (code && SENTENCES[code]) || 'This step stopped with an error.'
}

export interface Failure {
  step: string
  sentence: string
  detail: string
}

// Where and why a run failed: the failing step when one is recorded, else the run itself.
export function runFailure(state: Pick<RunState, 'status' | 'steps' | 'reason' | 'code'>): Failure | null {
  if (runTone(state) !== 'failed') return null
  const step = currentSteps(state)[0]
  if (!step) return { step: '', sentence: state.code ? failureSentence(state.code) : 'The run stopped with an error.', detail: state.reason ?? '' }
  return { step: stepName(step), sentence: failureSentence(step.code), detail: step.reason ?? state.reason ?? '' }
}

// ── Steps ───────────────────────────────────────────────────────────────────

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many
}

// The children of a step, counted in the step's own words: a for-each has items, a loop
// has rounds, an agent took actions.
const CHILD_NOUNS: Record<string, [string, string]> = {
  each: ['item', 'items'], loop: ['round', 'rounds'], agent: ['action', 'actions'],
}

function countLabel(steps: RunStep[], kind: string, finished: boolean): string {
  const [one, many] = CHILD_NOUNS[kind] ?? ['step', 'steps']
  const repeats = kind === 'each' || kind === 'loop'
  // The steps of one item or round count once, and only when all of them are done.
  const rounds = new Map<unknown, boolean>()
  for (const step of steps) {
    const key = repeats ? step.iteration : step.id
    rounds.set(key, (rounds.get(key) ?? true) && stepTone(step) === 'completed')
  }
  const total = rounds.size
  const done = [...rounds.values()].filter(Boolean).length
  if (finished) return `${done} ${plural(done, one, many)}`
  return done === total ? `${total} ${plural(total, one, many)}` : `${done} of ${total} ${plural(total, one, many)} done`
}

export function childLabel(step: Pick<RunStep, 'kind' | 'steps'>): string {
  return step.steps.length ? countLabel(step.steps, step.kind, false) : ''
}

// The run's time for the footer. A live run whose current step started within a second of the
// run shows one clock, the step's.
export function footerTime(state: Pick<RunState, 'steps' | 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  const started = Date.parse(state.started_at ?? '')
  const oneClock = isLive(state) && !isSingle(state)
    && currentSteps(state).some((step) => Math.abs(Date.parse(step.started_at ?? '') - started) < 1000)
  return oneClock ? '' : runTime(state, now)
}

// The line the listed steps fold into: "3 steps, 4.2 s", and how far a run is that has not
// finished: "2 of 4 steps done, 12 s". A finished run counts the steps it went through.
export function stepsLabel(state: Pick<RunState, 'steps' | 'status' | 'duration_ms' | 'started_at'>, now: number): string {
  const single = isSingle(state)
  const count = countLabel(listedSteps(state), single ? state.steps[0].kind : '', !single && runTone(state) === 'completed')
  const time = footerTime(state, now)
  return time ? `${count}, ${time}` : count
}

// A step opens when there is something more to see: its children, its reason or, once
// it has finished, its output.
export function stepOpens(step: RunStep): boolean {
  if (step.steps.length > 0 || !!step.reason) return true
  return stepTone(step) === 'completed'
}

// The shell route of the run in the Workflows view; empty for a run that is not a
// workflow run (a delegated agent run).
export function openRunRoute(state: Pick<RunState, 'workflow_id' | 'run_id'>): string {
  if (!state.workflow_id || !state.run_id) return ''
  return `/workflows/${encodeURIComponent(state.workflow_id)}/runs/${encodeURIComponent(state.run_id)}`
}

// Where the reader answers a waiting run: the first waiting step that names a place. Empty
// when nobody waits for this person.
export function answerRoute(state: Pick<RunState, 'status' | 'steps'>): string {
  if (runTone(state) !== 'waiting') return ''
  const find = (steps: RunStep[]): string => {
    for (const step of steps) {
      const route = step.answer_route || find(step.steps)
      if (route) return route
    }
    return ''
  }
  return find(state.steps)
}

// ── Values ──────────────────────────────────────────────────────────────────

// How a result reads: prose for text, labelled facts for a small flat record, its
// size and JSON for anything deeper. A record that holds one text or one record is that text or record.
export type ReadableValue =
  | { kind: 'text'; text: string }
  | { kind: 'facts'; facts: Array<{ label: string; value: string }> }
  | { kind: 'json'; summary: string; text: string; hiddenLines: number }
  | { kind: 'none' }

const MAX_FACTS = 8

function factLabel(key: string): string {
  const words = key.replace(/_/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function factValue(value: unknown): string | undefined {
  if (typeof value === 'string') return value
  if (typeof value === 'number') return value.toLocaleString('en-US')
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (Array.isArray(value) && value.length && value.every((v) => typeof v === 'string' || typeof v === 'number')) return value.join(', ')
  return undefined
}

export function readable(value: unknown, maxLines = 24): ReadableValue {
  if (value === undefined || value === null || value === '') return { kind: 'none' }
  if (typeof value === 'string') return { kind: 'text', text: value }
  if (typeof value === 'object' && !Array.isArray(value)) {
    const entries = Object.entries(value as Record<string, unknown>)
    if (!entries.length) return { kind: 'none' }
    if (entries.length === 1 && entries[0][1] !== null && ['string', 'object'].includes(typeof entries[0][1])) return readable(entries[0][1], maxLines)
    const facts = entries.map(([key, v]) => ({ label: factLabel(key), value: factValue(v) }))
    if (facts.length <= MAX_FACTS && facts.every((f) => f.value !== undefined && f.value.length <= 160)) {
      return { kind: 'facts', facts: facts as Array<{ label: string; value: string }> }
    }
  }
  const t = truncatePayload(stringifyPayload(value), maxLines)
  const size = Object.keys(value).length
  const summary = Array.isArray(value) ? `A list of ${size} ${plural(size, 'entry', 'entries')}.` : `Data in ${size} ${plural(size, 'part', 'parts')}.`
  return { kind: 'json', summary, text: t.preview, hiddenLines: t.hiddenLines }
}

// ── Memory ──────────────────────────────────────────────────────────────────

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
