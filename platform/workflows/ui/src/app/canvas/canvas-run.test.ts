// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

const relay = vi.hoisted(() => ({ handlers: new Map<string, Array<(message?: unknown) => void>>(), getRun: vi.fn() }))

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
  simulateWorkflow: vi.fn(async () => 'run-1'),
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
  } as unknown as RunCtx
  let canvas!: ReturnType<typeof useCanvasRun>
  const page = mount(defineComponent({ setup() { canvas = useCanvasRun(ctx); return () => null } }))
  return { ctx, canvas, page }
}

const listeners = () => relay.handlers.get('dataflow:df-1') ?? []
const stepChanged = () => { for (const handler of listeners()) handler() }

beforeEach(() => {
  relay.handlers.clear()
  relay.getRun.mockReset()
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
})
