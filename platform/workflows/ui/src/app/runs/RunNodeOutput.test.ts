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

it('says a step recorded no data when it has none and nothing expired', async () => {
  vi.mocked(getRunNodeData).mockResolvedValue([])
  const text = await open(run(), node('flow'))
  expect(text).not.toContain(RETENTION)
  expect(text).toContain('This step recorded no input or output in this run.')
})
