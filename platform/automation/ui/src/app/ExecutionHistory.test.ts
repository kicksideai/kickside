// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import ExecutionHistory from './ExecutionHistory.vue'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), post: vi.fn() } }))
vi.mock('../../../../users/ui/src/principals', () => ({ resolvePrincipals: vi.fn().mockResolvedValue([]) }))

it('keeps delivery and Workflow outcomes distinct when the optional outcome is present', async () => {
  const entry = {
    drive_key: 'main', round_token: 'round', source_port: 'timer', item_key: 'item',
    identity_key: 'delivery', state: 'resolved', evidence_status: 'absent', round_at: '2026-11-20T16:00:00Z',
  }
  vi.mocked(api.get).mockImplementation(async (_path: string, options?: Parameters<typeof api.get>[1]) => {
    const kind = options?.params?.kind
    const entries = kind === 'deliveries' ? [
      entry,
      { ...entry, identity_key: 'workflow-delivery', workflow_run: { status: 'failed', error: 'Inventory unavailable' } },
    ] : []
    return { data: { success: true, kind, entries } } as Awaited<ReturnType<typeof api.get>>
  })
  const wrapper = mount(ExecutionHistory, { props: { root: 'automation' } })
  try {
    await flushPromises()
    const records = wrapper.findAll('article')
    expect(records[0].text()).toContain('Delivered')
    expect(records[0].text()).not.toContain('Workflow run')
    expect(records[1].text()).toContain('Delivered')
    expect(records[1].text()).toContain('Workflow run')
    expect(records[1].text()).toContain('Failed')
    expect(records[1].text()).toContain('Inventory unavailable')
  } finally {
    wrapper.unmount()
  }
})

it('links each delivery to its own web source when available', async () => {
  const entry = {
    drive_key: 'main', round_token: 'round', source_port: 'source', item_key: 'item',
    state: 'resolved', evidence_status: 'absent', round_at: '2026-11-20T16:00:00Z',
  }
  vi.mocked(api.get).mockImplementation(async (_path: string, options?: Parameters<typeof api.get>[1]) => {
    const kind = options?.params?.kind
    const entries = kind === 'deliveries' ? [
      { ...entry, identity_key: 'a', source_url: 'https://example.test/first' },
      { ...entry, identity_key: 'b', source_url: 'http://example.test/second' },
      { ...entry, identity_key: 'c', source_url: 'javascript:void(0)' },
      { ...entry, identity_key: 'd' },
    ] : []
    return { data: { success: true, kind, entries } } as Awaited<ReturnType<typeof api.get>>
  })
  const wrapper = mount(ExecutionHistory, { props: { root: 'automation' } })
  try {
    await flushPromises()
    const records = wrapper.findAll('article')
    expect(records.map(record => record.find('a').exists())).toEqual([true, true, false, false])
    expect(records[0].get('a').attributes('href')).toBe('https://example.test/first')
    expect(records[1].get('a').attributes('href')).toBe('http://example.test/second')
  } finally {
    wrapper.unmount()
  }
})

it('summarizes the newest run and the failed runs for the activity header', async () => {
  const entry = {
    drive_key: 'main', round_token: 'round', source_port: 'timer', item_key: 'item',
    identity_key: 'delivery', state: 'resolved', evidence_status: 'absent', round_at: '2026-11-20T16:00:00Z',
  }
  vi.mocked(api.get).mockImplementation(async (_path: string, options?: Parameters<typeof api.get>[1]) => {
    const kind = options?.params?.kind
    const entries = kind === 'deliveries' ? [
      { ...entry, identity_key: 'older', round_at: '2026-11-20T15:00:00Z', workflow_run: { status: 'completed' } },
      { ...entry, identity_key: 'newest', workflow_run: { status: 'failed', error: 'Out of stock' } },
    ] : []
    return { data: { success: true, kind, entries } } as Awaited<ReturnType<typeof api.get>>
  })
  const onSummary = vi.fn()
  const wrapper = mount(ExecutionHistory, { props: { root: 'automation', onSummary } })
  try {
    await flushPromises()
    expect(onSummary).toHaveBeenLastCalledWith({ latest: 'Failed', failed: 1, more: false })
  } finally {
    wrapper.unmount()
  }
})

it('names each recorded delivery state and counts a dead delivery as failed', async () => {
  const entry = {
    drive_key: 'main', round_token: 'round', source_port: 'source', item_key: 'item',
    evidence_status: 'absent', round_at: '2026-11-20T16:00:00Z',
  }
  vi.mocked(api.get).mockImplementation(async (_path: string, options?: Parameters<typeof api.get>[1]) => {
    const kind = options?.params?.kind
    const entries = kind === 'deliveries' ? [
      { ...entry, identity_key: 'dead', state: 'dead', error: { message: 'Inbox item content is required' } },
      { ...entry, identity_key: 'retrying', state: 'retrying', round_at: '2026-11-20T15:00:00Z' },
      { ...entry, identity_key: 'parked', state: 'parked', round_at: '2026-11-20T14:00:00Z' },
    ] : [
      { generation: 1, request_id: 'install', state: 'succeeded', created_at: '2026-11-20T13:00:00Z' },
      { generation: 2, request_id: 'pause', state: 'failed', created_at: '2026-11-20T12:00:00Z' },
    ]
    return { data: { success: true, kind, entries } } as Awaited<ReturnType<typeof api.get>>
  })
  const onSummary = vi.fn()
  const wrapper = mount(ExecutionHistory, { props: { root: 'automation', onSummary } })
  try {
    await flushPromises()
    const states = wrapper.findAll('.kx-history-state').map(state => state.text())
    expect(states).toEqual(['Failed', 'Retrying', 'Access needed', 'Accepted', 'Failed'])
    expect(wrapper.text()).not.toContain('Outcome unavailable')
    expect(onSummary).toHaveBeenLastCalledWith({ latest: 'Failed', failed: 1, more: false })
  } finally {
    wrapper.unmount()
  }
})

it('offers Replay and Discard on a delivery that awaits the person and sends the item key', async () => {
  const entry = {
    drive_key: 'main', round_token: 'round', source_port: 'source', item_key: 'item-1', identity_key: 'delivery',
    state: 'uncertain', awaiting_action: true, evidence_status: 'absent', round_at: '2026-11-20T16:00:00Z',
    error: { message: 'Run started; the result was not confirmed.' },
  }
  vi.mocked(api.get).mockImplementation(async (_path: string, options?: Parameters<typeof api.get>[1]) => {
    const kind = options?.params?.kind
    const entries = kind === 'deliveries' ? [entry, { ...entry, identity_key: 'old', awaiting_action: undefined }] : []
    return { data: { success: true, kind, entries } } as Awaited<ReturnType<typeof api.get>>
  })
  vi.mocked(api.post).mockResolvedValue({ data: { success: true } } as Awaited<ReturnType<typeof api.post>>)
  const wrapper = mount(ExecutionHistory, { props: { root: 'automation' } })
  try {
    await flushPromises()
    const records = wrapper.findAll('article')
    expect(records[0].text()).toContain('Needs attention')
    expect(records[0].text()).toContain('Run started; the result was not confirmed.')
    expect(records[1].findAll('button')).toHaveLength(0)
    const head = records[0].get('.kx-history-head').element.children
    expect(head[head.length - 1].className).toContain('kx-history-state')
    await records[0].get('button[aria-label="Discard this run"]').trigger('click')
    await flushPromises()
    expect(api.post).toHaveBeenCalledWith('/api/v1/automations/automation/control',
      expect.objectContaining({ control: 'discard', drive_key: 'main', keys: ['item-1'] }))
  } finally {
    wrapper.unmount()
  }
})
