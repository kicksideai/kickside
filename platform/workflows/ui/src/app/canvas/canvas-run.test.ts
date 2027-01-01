// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

const relay = vi.hoisted(() => ({ handlers: new Map<string, Array<(message?: unknown) => void>>(), getRun: vi.fn(), simulate: vi.fn() }))

vi.mock('@wippy-fe/proxy', () => ({
  on: (topic: string, handler: () => void) => {
    relay.handlers.set(topic, [...(relay.handlers.get(topic) ?? []), handler])
    return () => relay.handlers.set(topic, (relay.handlers.get(topic) ?? []).filter((h) => h !== handler))
  },
}))
vi.mock('../api/api', () => ({
  getRun: relay.getRun,
  humanError: (_cause: unknown, fallback: string) => fallback,
  listRuns: vi.fn(async () => []),
  simulateWorkflow: relay.simulate,
}))

import type { RunNodeHeader, RunRow } from '../api/api'
import { registerBlocks } from '../domain/node-policy'
import { idleRunState } from '../runs/run-overlay'
import { useCanvasRun, type RunCtx } from './canvas-run'

const ROUTE = '/inbox/workflow-decision:df-1:s1'
const row = { run_id: 'run-1', flow_ref: { kind: 'flow', id: 'wf-1', version: 1 }, status: 'running', dataflow_id: 'df-1' } as RunRow

function detail(step: string, run = 'running') {
  const waiting = step === 'waiting'
  return {
    run: { ...row, status: run },
    nodes: [{ engine_node_id: 's1', def_node_id: 'review', type: 'block', status: step, title: 'Review', ...(waiting ? { answer_route: ROUTE } : {}) }],
    errorRouted: false,
    execution: {},
  }
}

function open() {
  const doc = { nodes: { review: { id: 'review', kind: 'block', ref: 'test:block.review' } }, edges: {} }
  const ctx = {
    engine: { doc }, workflowId: 'wf-1', rev: ref(0), runState: ref(idleRunState()), viewingRun: ref<RunRow | null>(null),
    viewingNodeHeaders: ref<RunNodeHeader[]>([]), rebuild: vi.fn(), clearSelection: vi.fn(), error: ref(''), panelOpen: ref(false), historyOpen: ref(false),
    requireSavedEdits: async () => {},
  } as unknown as RunCtx
  let canvas!: ReturnType<typeof useCanvasRun>
  const page = mount(defineComponent({ setup() { canvas = useCanvasRun(ctx); return () => null } }))
  return { ctx, canvas, page }
}

const listeners = () => relay.handlers.get('dataflow:df-1') ?? []
const notify = (topic: string, message?: unknown) => { for (const handler of relay.handlers.get(topic) ?? []) handler(message) }
function held<T>() {
  let answer!: (value: T) => void
  return { promise: new Promise<T>((resolve) => { answer = resolve }), answer: (value: T) => answer(value) }
}
const stepChanged = () => { for (const handler of listeners()) handler() }

beforeEach(() => {
  relay.handlers.clear()
  relay.getRun.mockReset()
  relay.simulate.mockReset().mockResolvedValue('run-1')
  registerBlocks([{ id: 'test:block.review', label: 'Review', category: 'Human', waits: true }])
})

describe('the run on the canvas', () => {
  const starts = {
    'a test run': (canvas: ReturnType<typeof useCanvasRun>) => canvas.runSimulate(),
    'a run opened from past runs': (canvas: ReturnType<typeof useCanvasRun>) => canvas.viewRun(row),
  }
  it.each(Object.entries(starts))('shows the step of %s as awaiting, with its answer link, when it starts to wait', async (_name, start) => {
    const { ctx, canvas } = open()
    relay.getRun.mockResolvedValue(detail('running'))
    await start(canvas)
    await flushPromises()
    expect(ctx.runState.value.node.review).toBe('running')
    expect(ctx.runState.value.answerRoute).toEqual({})

    relay.getRun.mockResolvedValue(detail('waiting'))
    stepChanged()
    await flushPromises()
    expect(ctx.runState.value.node.review).toBe('awaiting')
    expect(ctx.runState.value.answerRoute).toEqual({ review: ROUTE })
  })

  it('reads again when a step changes during a read', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockResolvedValue(detail('running'))
    await canvas.viewRun(row)
    await flushPromises()

    let answer!: (value: unknown) => void
    relay.getRun.mockReturnValueOnce(new Promise((resolve) => { answer = resolve }))
    stepChanged()
    relay.getRun.mockResolvedValue(detail('waiting'))
    stepChanged()
    answer(detail('running'))
    await flushPromises()
    expect(ctx.runState.value.node.review).toBe('awaiting')
  })

  it('stops following a run that ended, was left, or whose canvas closed', async () => {
    const { canvas, page } = open()
    const follow = async () => {
      relay.getRun.mockResolvedValue(detail('waiting'))
      await canvas.viewRun(row)
      await flushPromises()
      expect(listeners()).toHaveLength(1)
    }
    await follow()
    relay.getRun.mockResolvedValue(detail('completed', 'completed'))
    stepChanged()
    await flushPromises()
    expect(listeners()).toHaveLength(0)

    await follow()
    canvas.stopRun()
    expect(listeners()).toHaveLength(0)

    await follow()
    page.unmount()
    expect(listeners()).toHaveLength(0)
  })

  it('keeps the newer state when a change is announced while a run opens', async () => {
    const { ctx, canvas } = open()
    const first = held<unknown>()
    relay.getRun.mockReturnValueOnce(first.promise).mockResolvedValue(detail('waiting'))
    void canvas.viewRun(row)
    notify('@visibility', true)
    await flushPromises()
    first.answer(detail('running'))
    await flushPromises()
    expect(ctx.runState.value.node.review).toBe('awaiting')
    expect(ctx.runState.value.answerRoute).toEqual({ review: ROUTE })
  })

  it('shows the run picked last when an earlier one answers late', async () => {
    const { ctx, canvas } = open()
    const first = held<unknown>()
    relay.getRun.mockReturnValueOnce(first.promise).mockResolvedValue({ ...detail('completed', 'completed'), run: { ...row, run_id: 'run-2', status: 'completed' } })
    void canvas.viewRun(row)
    void canvas.viewRun({ ...row, run_id: 'run-2' })
    first.answer(detail('waiting'))
    await flushPromises()
    expect(ctx.viewingRun.value?.run_id).toBe('run-2')
    expect(ctx.runState.value.node.review).toBe('completed')
    expect(listeners()).toHaveLength(0)
  })

  it('reads the run again when the connection returns', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockResolvedValue(detail('running'))
    await canvas.viewRun(row)
    await flushPromises()
    relay.getRun.mockResolvedValue(detail('waiting'))
    notify('@reconnect')
    await flushPromises()
    expect(ctx.runState.value.node.review).toBe('awaiting')
  })

  it('ignores a run that answers after the canvas closed', async () => {
    const { ctx, canvas, page } = open()
    const late = held<unknown>()
    relay.getRun.mockReturnValue(late.promise)
    void canvas.viewRun(row)
    notify('@visibility', true)
    page.unmount()
    const reads = relay.getRun.mock.calls.length
    late.answer(detail('waiting'))
    await flushPromises()
    expect(listeners()).toHaveLength(0)
    expect(relay.getRun).toHaveBeenCalledTimes(reads)
    expect(ctx.runState.value).toEqual(idleRunState())
  })

  it('ignores a launch that answers after the canvas closed', async () => {
    const { canvas, page } = open()
    const launch = held<string>()
    relay.simulate.mockReturnValue(launch.promise)
    relay.getRun.mockResolvedValue(detail('running'))
    void canvas.runSimulate()
    page.unmount()
    launch.answer('run-1')
    await flushPromises()
    expect(relay.getRun).not.toHaveBeenCalled()
    expect(listeners()).toHaveLength(0)
  })

  it('does not open a repeat run whose input arrives after the canvas closed', async () => {
    const { canvas, page } = open()
    const late = held<unknown>()
    relay.getRun.mockReturnValue(late.promise)
    void canvas.rerunSameInput(row)
    page.unmount()
    late.answer({ ...detail('completed', 'completed'), input: { amount: 1 } })
    await flushPromises()
    expect(canvas.simOpen.value).toBe(false)
  })

  it('keeps a run picked while a test run was being launched', async () => {
    const { ctx, canvas } = open()
    const launch = held<string>()
    relay.simulate.mockReturnValue(launch.promise)
    relay.getRun.mockImplementation(async (_workflow: string, id: string) => ({ ...detail('completed', 'completed'), run: { ...row, run_id: id, status: 'completed' } }))
    void canvas.runSimulate()
    await canvas.viewRun({ ...row, run_id: 'run-2' })
    launch.answer('run-1')
    await flushPromises()
    notify('@visibility', true)
    await flushPromises()
    expect(ctx.viewingRun.value?.run_id).toBe('run-2')
    expect(relay.getRun).not.toHaveBeenCalledWith('wf-1', 'run-1')
  })

  it('leaves the canvas editable when a run opened by its id cannot be read', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockRejectedValueOnce(new Error('missing')).mockResolvedValue(detail('running'))
    await canvas.openRun('run-1')
    expect(ctx.error.value).toBe('Couldn’t load this run.')
    notify('@visibility', true)
    await flushPromises()
    expect(ctx.viewingRun.value).toBeNull()
    expect(relay.getRun).toHaveBeenCalledOnce()
  })
})

describe('a run the canvas no longer finds', () => {
  const gone = { response: { status: 404, data: { error: 'run not found' } } }

  it('leaves a run link with the not-available state and no error', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockRejectedValue(gone)
    await canvas.openRun('run-1')
    await flushPromises()
    expect(canvas.runGone.value).toBe(true)
    expect(ctx.viewingRun.value).toBeNull()
    expect(ctx.error.value).toBe('')
  })

  it('closes the view of a run that is removed while it is on the canvas', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockResolvedValue(detail('completed', 'completed'))
    await canvas.viewRun(row)
    relay.getRun.mockRejectedValue(gone)
    for (const handler of relay.handlers.get('@reconnect') ?? []) handler()
    await flushPromises()
    expect(canvas.runGone.value).toBe(true)
    expect(ctx.viewingRun.value).toBeNull()
    expect(ctx.runState.value).toEqual(idleRunState())
    expect(ctx.error.value).toBe('')
  })

  it('drops the not-available state when another run opens', async () => {
    const { canvas } = open()
    relay.getRun.mockRejectedValueOnce(gone).mockResolvedValue(detail('completed', 'completed'))
    await canvas.openRun('run-0')
    await canvas.viewRun(row)
    expect(canvas.runGone.value).toBe(false)
  })

  it('keeps any other failure an error', async () => {
    const { ctx, canvas } = open()
    relay.getRun.mockRejectedValue({ response: { status: 500 } })
    await canvas.openRun('run-1')
    await flushPromises()
    expect(canvas.runGone.value).toBe(false)
    expect(ctx.error.value).toBe('Couldn’t load this run.')
  })
})
