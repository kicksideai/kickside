// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { loadByTagName } from '@wippy-fe/proxy'
import RunNodeOutput from './RunNodeOutput.vue'
import { getRunNodeData } from '../api/api'
import type { RunRow } from '../api/api'
import type { WfNode } from '../types'

vi.hoisted(() => {
  Object.defineProperty(window, '__WIPPY_APP_API__', {
    configurable: true,
    value: { api: { get: vi.fn() }, on: vi.fn(), host: {}, loadByTagName: vi.fn().mockResolvedValue(undefined) },
  })
})
vi.mock('../api/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/api')>()),
  getRunNodeData: vi.fn(),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const RETENTION = 'Step data is no longer available'

function run(extra: Partial<RunRow> = {}): RunRow {
  return {
    run_id: 'run-1',
    status: 'completed',
    step_data_retention_days: 30,
    flow_ref: { kind: 'flow', id: 'wf', version: 1 },
    ...extra,
  } as RunRow
}

const DAY = 86_400_000
function ago(days: number): string {
  return new Date(Date.now() - days * DAY).toISOString()
}

function node(kind: WfNode['kind']): WfNode {
  return { id: kind, kind, title: kind === 'finish' ? 'Finish' : 'Step' }
}

let wrapper: VueWrapper | undefined
async function open(row: RunRow, selected: WfNode): Promise<string> {
  wrapper = mount(RunNodeOutput, { props: { workflowId: 'wf', run: row, node: selected, nodeStatus: 'completed' } })
  await flushPromises()
  return wrapper.text()
}

beforeEach(() => {
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)
})
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.resetAllMocks()
})

it('shows the run result on a completed run Finish step that has no rows of its own', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run({ output: { greeting: 'hello there' } }), node('finish'))
  expect(text).not.toContain(RETENTION)
  expect(text).toContain('Output')
  expect(text).toContain('hello there')
})

it('keeps the retention notice for a step whose rows have expired', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([
    { data_id: 'd1', node_id: 'n1', type: 'node.output', data_unavailable: true },
  ])
  const text = await open(run(), node('flow'))
  expect(text).toContain(`${RETENTION}. Step data is kept for 30 days.`)
})

it('shows the retention notice for a step with no rows of a run finished past the retention window', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run({ started_at: ago(41), finished_at: ago(40) }), node('flow'))
  expect(text).toContain(`${RETENTION}. Step data is kept for 30 days.`)
  expect(text).not.toContain('recorded no input or output')
})

it('shows the run result on a Finish step of a run finished past the retention window', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run({ started_at: ago(41), finished_at: ago(40), output: { greeting: 'old result' } }), node('finish'))
  expect(text).not.toContain(RETENTION)
  expect(text).toContain('old result')
})

it('shows the retention notice on a Finish step of an old run that has no result', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run({ started_at: ago(41), finished_at: ago(40) }), node('finish'))
  expect(text).toContain(`${RETENTION}. Step data is kept for 30 days.`)
})

it('says a step recorded no data when it has none and nothing expired', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run({ started_at: ago(1), finished_at: ago(1) }), node('flow'))
  expect(text).not.toContain(RETENTION)
  expect(text).toContain('This step recorded no input or output in this run.')
})

it('keeps the open step data while the run is read again, and reads it when the step moves on', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  await open(run(), node('flow'))
  await wrapper!.setProps({ run: run({ status: 'running' }), node: { ...node('flow') } })
  await flushPromises()
  expect(getRunNodeData).toHaveBeenCalledOnce()
  await wrapper!.setProps({ nodeStatus: 'failed' })
  await flushPromises()
  expect(getRunNodeData).toHaveBeenCalledTimes(2)
})

it('asks for the run to be read again when a step of it cannot be read', async () => {
  vi.mocked(getRunNodeData).mockRejectedValue(new Error('run has no dataflow'))
  await open(run(), node('block'))
  expect(wrapper!.emitted('read-failed')).toHaveLength(1)
})
