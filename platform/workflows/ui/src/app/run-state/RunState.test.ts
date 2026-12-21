// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="node" />
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { flushPromises, mount } from '@vue/test-utils'

const HERE = resolve('src/app/run-state')

const proxy = vi.hoisted(() => ({
  responses: new Map<string, unknown>(),
  handlers: new Map<string, Array<() => void>>(),
  get: vi.fn(),
  navigate: vi.fn(),
  props: { value: {} as Record<string, string> },
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: proxy.get },
  host: { navigate: proxy.navigate },
  on: (topic: string, handler: () => void) => {
    const list = proxy.handlers.get(topic) ?? []
    list.push(handler)
    proxy.handlers.set(topic, list)
    return () => proxy.handlers.set(topic, (proxy.handlers.get(topic) ?? []).filter((h) => h !== handler))
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => proxy.props }))

import RunState from './RunState.vue'

const RUNNING = {
  dataflow_id: 'df-1', title: 'Weekly report', status: 'running', started_at: '2026-12-20T10:00:00Z',
  run_id: 'run-1', workflow_id: 'wf-1', counts: { total: 2, done: 1, failed: 0, running: 1 },
  steps: [
    { id: 'collect', title: 'Collect the numbers', kind: 'step', status: 'completed', duration_ms: 1200, steps: [] },
    { id: 'summarize', title: 'Summarize', kind: 'agent', status: 'running', started_at: '2026-12-20T10:00:02Z', steps: [] },
  ],
}
const FAILED = {
  ...RUNNING, status: 'failed', duration_ms: 4000, reason: 'The model refused the request',
  counts: { total: 2, done: 1, failed: 1, running: 0 },
  steps: [RUNNING.steps[0], { ...RUNNING.steps[1], status: 'failed', duration_ms: 2100, reason: 'The model refused the request' }],
}

function serve(state: unknown) {
  proxy.responses.set('/api/v1/workflow-runs/df-1/state', { success: true, state })
}

async function mountCard(props: Record<string, string> = { dataflowId: 'df-1', title: 'Weekly report' }) {
  proxy.props.value = props
  const wrapper = mount(RunState, { attachTo: document.body })
  await flushPromises()
  return wrapper
}

beforeEach(() => {
  window.sessionStorage.clear()
  proxy.responses.clear()
  proxy.handlers.clear()
  proxy.navigate.mockReset()
  proxy.get.mockReset()
  proxy.get.mockImplementation(async (url: string) => {
    if (!proxy.responses.has(url)) throw new Error(`unexpected request ${url}`)
    return { data: proxy.responses.get(url) }
  })
  serve(RUNNING)
  proxy.responses.set('/api/v1/workflow-runs/df-1/steps/collect', { success: true, step: { id: 'collect', status: 'completed', output: { rows: 12 } } })
})

describe('kickside-run-state', () => {
  it('shows the run on one header line, collapsed', async () => {
    const wrapper = await mountCard()
    const head = wrapper.get('.rs-head')
    expect(head.attributes('aria-expanded')).toBe('false')
    expect(head.get('.rs-title').text()).toBe('Weekly report')
    expect(head.get('.rs-word').text()).toBe('Running')
    expect(head.get('.rs-progress').text()).toBe('1 of 2 steps')
    expect(head.findAll('.rs-seg').map((s) => s.classes().find((c) => c.startsWith('rs-seg--')))).toEqual(['rs-seg--completed', 'rs-seg--running'])
    expect(wrapper.get('.rs-body').attributes('inert')).toBeDefined()
    expect(wrapper.get('.rs').attributes('data-run-status')).toBe('running')
  })

  it('keeps an opened step open and read once across collapse and expand', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-head').trigger('click')
    const row = wrapper.get('[data-step-title="Collect the numbers"] .rs-row')
    await row.trigger('click')
    await flushPromises()
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-payload').text()).toContain('"rows": 12')
    await wrapper.get('.rs-head').trigger('click')
    expect(wrapper.get('.rs-head').attributes('aria-expanded')).toBe('false')
    await wrapper.get('.rs-head').trigger('click')
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-row').attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-payload').text()).toContain('"rows": 12')
    expect(proxy.get.mock.calls.filter(([url]) => String(url).endsWith('/steps/collect'))).toHaveLength(1)
  })

  it('shows what was open when the chat mounts the card again', async () => {
    const first = await mountCard()
    await first.get('.rs-head').trigger('click')
    await first.get('[data-step-title="Collect the numbers"] .rs-row').trigger('click')
    await flushPromises()
    first.unmount()
    const second = await mountCard()
    expect(second.get('.rs-head').attributes('aria-expanded')).toBe('true')
    expect(second.get('[data-step-title="Collect the numbers"] .rs-payload').text()).toContain('"rows": 12')
  })

  it('reads the run again when its dataflow announces a change, and only then', async () => {
    const wrapper = await mountCard()
    expect(proxy.get).toHaveBeenCalledTimes(1)
    serve(FAILED)
    for (const handler of proxy.handlers.get('dataflow:df-1') ?? []) handler()
    await flushPromises()
    expect(proxy.get).toHaveBeenCalledTimes(2)
    expect(wrapper.get('.rs-word').text()).toBe('Failed')
    await vi.advanceTimersByTimeAsync(60000)
    expect(proxy.get).toHaveBeenCalledTimes(2)
  })

  it('states a failed step’s reason in plain words', async () => {
    serve(FAILED)
    const wrapper = await mountCard()
    await wrapper.get('.rs-head').trigger('click')
    const failed = wrapper.get('[data-step-title="Summarize"]')
    expect(failed.attributes('data-step-status')).toBe('failed')
    expect(failed.get('.rs-status').text()).toBe('Failed')
    expect(failed.get('.rs-why').text()).toBe('The model refused the request')
  })

  it('opens the run view for a workflow run and offers no link for a delegated run', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-head').trigger('click')
    const open = wrapper.findAll('.rs-link').find((b) => b.text() === 'Open run')
    await open!.trigger('click')
    expect(proxy.navigate).toHaveBeenCalledWith('/workflows/wf-1/runs/run-1')
    serve({ ...RUNNING, run_id: undefined, workflow_id: undefined, title: 'Researcher' })
    for (const handler of proxy.handlers.get('dataflow:df-1') ?? []) handler()
    await flushPromises()
    expect(wrapper.findAll('.rs-link').some((b) => b.text() === 'Open run')).toBe(false)
  })

  it('cuts long step names on one line with the full name as the tooltip target', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-head').trigger('click')
    for (const name of wrapper.findAll('.rs-name')) expect(name.attributes('title')).toBe(name.text())
    const css = readFileSync(resolve('src/run-state.css'), 'utf8')
    expect(css).toContain('@container (max-width: 420px)')
    expect(css).toMatch(/\.rs-title, \.rs-name \{[^}]*text-overflow: ellipsis/)
    expect(css).toMatch(/\.rs-row \{[^}]*grid-template-columns: 1rem minmax\(0, 1fr\)/)
    expect(css).not.toMatch(/prefers-color-scheme/)
  })

  it('loads nothing from outside the app', () => {
    const files = [
      ...readdirSync(HERE).filter((f) => f.endsWith('.vue') || (f.endsWith('.ts') && !f.endsWith('.test.ts'))).map((f) => resolve(HERE, f)),
      resolve('src/run-state.css'),
      resolve('src/run_state.ts'),
      resolve('src/app/api/run-state.ts'),
    ]
    for (const file of files) {
      const text = readFileSync(file, 'utf8')
      expect(text, file).not.toMatch(/https?:\/\//)
      expect(text, file).not.toContain('@iconify')
    }
  })
})
