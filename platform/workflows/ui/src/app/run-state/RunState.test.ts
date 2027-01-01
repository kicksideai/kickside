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
// The Host provides the Markdown parser; here its output names the source it was given.
vi.mock('@widgets/chatIntroMarkdown', () => ({ renderChatIntro: (source: string) => `<p>${source}</p>`, followChatIntroLink: vi.fn() }))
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
  ...RUNNING, status: 'failed', duration_ms: 4000, reason: 'Failed to load agent: user_agent:7f3a',
  counts: { total: 2, done: 1, failed: 1, running: 0 },
  steps: [RUNNING.steps[0], { ...RUNNING.steps[1], status: 'failed', duration_ms: 2100, code: 'agent_not_found', reason: 'Failed to load agent: user_agent:7f3a' }],
}
const FINISHED = {
  ...RUNNING, status: 'completed', duration_ms: 4200, result: { note: 'Sales are **up**.' }, counts: { total: 2, done: 2, failed: 0, running: 0 },
  steps: [RUNNING.steps[0], { ...RUNNING.steps[1], status: 'completed', duration_ms: 3000 }],
}
const HANDOFF = {
  ...RUNNING, title: 'Contract reader', run_id: undefined, workflow_id: undefined, counts: { total: 1, done: 0, failed: 0, running: 1 },
  steps: [{ id: 'reader', title: 'Contract reader', kind: 'agent', status: 'running', started_at: '2026-12-20T10:00:00Z', steps: [] }],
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

async function announce(state: unknown) {
  serve(state)
  for (const handler of proxy.handlers.get('dataflow:df-1') ?? []) handler()
  await flushPromises()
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
  it('names the run, its status and the step it is at, with the steps folded', async () => {
    const wrapper = await mountCard()
    expect(wrapper.get('.rs-title').text()).toBe('Weekly report')
    expect(wrapper.get('.rs-chip').text()).toBe('Running')
    expect(wrapper.get('.rs-now').text()).toContain('Summarize')
    expect(wrapper.get('.rs-toggle').attributes('aria-expanded')).toBe('false')
    expect(wrapper.get('.rs-toggle').text()).toContain('1 of 2 steps done')
    expect(wrapper.get('.rs-fold').attributes('inert')).toBeDefined()
    expect(wrapper.get('.rs').attributes('data-run-status')).toBe('running')
  })

  it('keeps an opened step open and read once across fold and unfold', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-toggle').trigger('click')
    await wrapper.get('[data-step-title="Collect the numbers"] .rs-row').trigger('click')
    await flushPromises()
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-output').text()).toBe('Rows12')
    await wrapper.get('.rs-toggle').trigger('click')
    expect(wrapper.get('.rs-toggle').attributes('aria-expanded')).toBe('false')
    await wrapper.get('.rs-toggle').trigger('click')
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-row').attributes('aria-expanded')).toBe('true')
    expect(proxy.get.mock.calls.filter(([url]) => String(url).endsWith('/steps/collect'))).toHaveLength(1)
  })

  it('shows what was open when the chat mounts the card again', async () => {
    const first = await mountCard()
    await first.get('.rs-toggle').trigger('click')
    await first.get('[data-step-title="Collect the numbers"] .rs-row').trigger('click')
    await flushPromises()
    first.unmount()
    const second = await mountCard()
    expect(second.get('.rs-toggle').attributes('aria-expanded')).toBe('true')
    expect(second.get('[data-step-title="Collect the numbers"] .rs-output').text()).toBe('Rows12')
  })

  it('reads the run again when its dataflow announces a change, and only then', async () => {
    const wrapper = await mountCard()
    expect(proxy.get).toHaveBeenCalledTimes(1)
    await announce(FAILED)
    expect(proxy.get).toHaveBeenCalledTimes(2)
    expect(wrapper.get('.rs-chip').text()).toBe('Failed')
    await vi.advanceTimersByTimeAsync(60000)
    expect(proxy.get).toHaveBeenCalledTimes(2)
  })

  it('leads a finished run with its result', async () => {
    serve(FINISHED)
    const wrapper = await mountCard()
    expect(wrapper.get('.rs-result .kx-chat-intro-markdown').html()).toContain('<p>Sales are **up**.</p>')
    expect(wrapper.get('.rs-toggle').text()).toBe('2 steps, 4.2 s')
    await wrapper.get('.rs-toggle').trigger('click')
    expect(wrapper.find('.rs-result').exists()).toBe(true)
  })

  it('says where and why a run failed, with the server’s text and a copy of it behind Error details', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
    serve(FAILED)
    const wrapper = await mountCard()
    expect(wrapper.get('.rs-at').text()).toBe('Failed at Summarize')
    expect(wrapper.get('.rs-main').text()).toContain('The agent for this step no longer exists, or it is no longer shared with you.')
    expect(wrapper.text()).not.toContain('user_agent:')
    await wrapper.get('.rs-main .rs-inline').trigger('click')
    expect(wrapper.get('.rs-raw pre').text()).toBe('Failed to load agent: user_agent:7f3a')
    await wrapper.get('.rs-raw .rs-inline').trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('Failed to load agent: user_agent:7f3a')
    expect(wrapper.get('.rs-raw .rs-inline').text()).toBe('Copied')
    vi.unstubAllGlobals()
  })

  it('says what a waiting run needs', async () => {
    serve({ ...RUNNING, status: 'waiting', steps: [RUNNING.steps[0], { ...RUNNING.steps[1], title: 'Approve the note', status: 'waiting' }] })
    const wrapper = await mountCard()
    expect(wrapper.get('.rs-chip').text()).toBe('Waiting')
    expect(wrapper.get('.rs-now .rs-name').text()).toBe('Needs an answer at Approve the note')
  })

  it('leads the person who answers to the place where they answer, and anyone else to the run', async () => {
    const asked = { ...RUNNING.steps[1], title: 'Approve the note', status: 'waiting' }
    const waiting = (step: object) => ({ ...FINISHED, status: 'waiting', result: undefined, steps: [RUNNING.steps[0], step] })
    serve(waiting({ ...asked, answer_route: '/inbox/workflow-decision:df-1:s2' }))
    const mine = await mountCard()
    expect(mine.findAll('.rs-open').map((b) => b.text())).toEqual(['Answer'])
    await mine.get('.rs-open').trigger('click')
    expect(proxy.navigate).toHaveBeenCalledWith('/inbox/workflow-decision:df-1:s2')
    mine.unmount()
    serve(waiting(asked))
    const other = await mountCard()
    expect(other.findAll('.rs-open').map((b) => b.text())).toEqual(['Open run'])
  })

  it('reads the run once when the connection is back', async () => {
    proxy.get.mockRejectedValueOnce(Object.assign(new Error('Network Error'), { code: 'ERR_NETWORK' }))
    const wrapper = await mountCard()
    expect(wrapper.get('[role="alert"]').text()).toBe('No connection. The run shows again when it is back.')
    serve(FINISHED)
    for (const handler of proxy.handlers.get('@reconnect') ?? []) handler()
    await flushPromises()
    expect(proxy.get).toHaveBeenCalledTimes(2)
    expect(wrapper.get('.rs-chip').text()).toBe('Completed')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    await vi.advanceTimersByTimeAsync(60000)
    expect(proxy.get).toHaveBeenCalledTimes(2)
  })

  const NOT_FOUND = 'Information about this run was not found. This is normal: finished runs are removed after a while.'
  const gone = { response: { status: 404, data: { error: 'run not found' } } }
  const expectNotAvailable = (wrapper: Awaited<ReturnType<typeof mountCard>>) => {
    expect(wrapper.get('.rs-title').text()).toBe('Weekly report')
    expect(wrapper.get('.rs-chip').text()).toBe('Not available')
    expect(wrapper.get('.rs-main').text()).toBe(NOT_FOUND)
    expect(wrapper.get('.rs').classes()).toContain('rs--gone')
    expect(wrapper.get('.rs').classes()).not.toContain('rs--running')
    expect(wrapper.get('.rs').attributes('data-run-status')).toBe('gone')
    expect(wrapper.get('.rs').attributes('aria-busy')).toBe('false')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.find('.spin').exists()).toBe(false)
    expect(wrapper.find('.rs-time').exists()).toBe(false)
    expect(wrapper.find('.rs-foot').exists()).toBe(false)
    expect(wrapper.find('.rs-fold').exists()).toBe(false)
  }

  it('shows a run that is not found as a quiet state of its own', async () => {
    proxy.get.mockRejectedValue(gone)
    expectNotAvailable(await mountCard())
  })

  it('turns a card that shows a run into the not-available state, and stops its clock', async () => {
    const wrapper = await mountCard()
    proxy.get.mockRejectedValue(gone)
    for (const handler of proxy.handlers.get('@reconnect') ?? []) handler()
    await flushPromises()
    expectNotAvailable(wrapper)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('says in the step itself that it is not found, with no alert and no further request', async () => {
    serve(FINISHED)
    const wrapper = await mountCard()
    await wrapper.get('.rs-toggle').trigger('click')
    const alerts: Node[] = []
    const seen = new MutationObserver(() => { alerts.push(...document.querySelectorAll('[role="alert"]')) })
    seen.observe(document.body, { subtree: true, childList: true, attributes: true })
    proxy.get.mockClear()
    proxy.get.mockRejectedValue(gone)
    await wrapper.get('[data-step-title="Collect the numbers"] .rs-row').trigger('click')
    await flushPromises()
    await vi.advanceTimersByTimeAsync(60000)
    seen.disconnect()
    expect(wrapper.get('[data-step-title="Collect the numbers"] .rs-detail').text()).toBe(NOT_FOUND)
    expect(alerts).toEqual([])
    expect(proxy.get).toHaveBeenCalledTimes(1)
    expect(wrapper.get('.rs-chip').text()).toBe('Completed')
  })

  it('keeps a server failure an error', async () => {
    proxy.get.mockRejectedValue({ response: { status: 500, data: { error: 'database is unavailable' } } })
    const wrapper = await mountCard()
    expect(wrapper.get('[role="alert"]').text()).toBe('database is unavailable')
    expect(wrapper.find('.rs-chip').exists()).toBe(false)
    expect(wrapper.get('.rs').classes()).not.toContain('rs--gone')
  })

  it('opens the run view for a workflow run', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-open').trigger('click')
    expect(proxy.navigate).toHaveBeenCalledWith('/workflows/wf-1/runs/run-1')
  })

  it('says once what a delegated run is, then what the agent does and what it answered', async () => {
    serve(HANDOFF)
    const wrapper = await mountCard({ dataflowId: 'df-1', title: 'Contract reader' })
    expect(wrapper.text().split('Contract reader')).toHaveLength(2)
    expect(wrapper.get('.rs-now').text()).toBe('Working on the answer')
    expect(wrapper.find('.rs-foot').exists()).toBe(false)
    await announce({ ...HANDOFF, status: 'completed', duration_ms: 5000, result: 'Three contracts renew.', steps: [{ ...HANDOFF.steps[0], status: 'completed' }] })
    expect(wrapper.get('.rs-result').text()).toBe('Three contracts renew.')
    expect(wrapper.get('.rs-time').text()).toBe('5.0 s')
  })

  it('keeps names on one line with the full name as the tooltip', async () => {
    const wrapper = await mountCard()
    await wrapper.get('.rs-toggle').trigger('click')
    const names = wrapper.findAll('.rs-name, .rs-title')
    expect(names).toHaveLength(3)
    for (const name of names) expect(name.classes()).toContain('kx-cut')
    const title = wrapper.get('.rs-title').element as HTMLElement
    Object.defineProperty(title, 'scrollWidth', { configurable: true, value: 900 })
    Object.defineProperty(title, 'clientWidth', { configurable: true, value: 300 })
    await announce(FAILED)
    expect(title.getAttribute('title')).toBe('Weekly report')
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
