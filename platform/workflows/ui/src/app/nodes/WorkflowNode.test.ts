// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { mount } from '@vue/test-utils'
import WorkflowNode from './WorkflowNode.vue'
import type { WfNodeData } from '../domain/graph-data'
import { CANVAS_PORT_INTERACTION_KEY } from '../canvas/port-interaction'

vi.mock('@vue-flow/core', () => ({
  Position: { Top: 'top', Bottom: 'bottom', Left: 'left', Right: 'right' },
  Handle: { props: ['id', 'type', 'position'], template: '<span class="vue-flow__handle" :data-handleid="id" :data-handlepos="position" />' },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))

function data(count: number, failedPort = false, extra: Partial<WfNodeData> = {}): WfNodeData {
  return {
    id: 'n1',
    kind: 'block',
    kindLabel: 'Block',
    title: 'Screen for Red Flags',
    ref: '',
    icon: 'tabler:test-pipe',
    hueVar: '--wf-violet',
    runStatus: 'idle',
    outPorts: Array.from({ length: count }, (_, i) => ({ id: `route_${i}`, label: `Route ${i}` })),
    failedPort,
    failedWired: failedPort,
    pinned: false,
    direction: 'TB',
    ...extra,
  }
}

function defaultData(extra: Partial<WfNodeData> = {}): WfNodeData {
  return {
    ...data(0, false, extra),
    outPorts: [{ id: '', label: '' }],
  }
}

describe('WorkflowNode Round-7 vertical card & docked port tray', () => {
  it('renders the declared review wait state inline in the eyebrow on an awaiting node', () => {
    const waiting = defaultData({ runStatus: 'awaiting' })
    const wrapper = mount(WorkflowNode, { props: { data: waiting } })
    expect(wrapper.get('.wfn-await').text()).toBe('Waiting for review')
    expect(wrapper.get('.wfn').classes()).toContain('is-awaiting')
  })

  it('omits the mystery wfn-lock circle on boundary nodes and renders contract eyebrow instead', () => {
    const start = defaultData({ kind: 'start', kindLabel: 'Start', boundaryRole: 'start', pinned: true, summary: '{ window, all_kbs }' })
    const wrapper = mount(WorkflowNode, { props: { data: start } })
    expect(wrapper.find('.wfn-lock').exists()).toBe(false)
    expect(wrapper.get('.wfn-kind').text()).toBe('Input Contract')
    expect(wrapper.get('.wfn-sub').text()).toBe('{ window, all_kbs }')
    expect(wrapper.findAll('.vue-flow__handle')).toHaveLength(1)
    expect(wrapper.get('.vue-flow__handle').attributes('data-handleid')).toBe('out-bottom')
  })

  it('renders only active-layout sockets with zero unused side dots in TB mode', () => {
    const ordinary = mount(WorkflowNode, { props: { data: defaultData() } })
    const handles = ordinary.findAll('.vue-flow__handle').map((h) => h.attributes('data-handleid'))
    expect(handles).toEqual(['in-top', 'out-bottom'])

    const errBoundary = mount(WorkflowNode, { props: { data: defaultData({ kind: 'error', boundaryRole: 'error', pinned: true }) } })
    expect(errBoundary.findAll('.vue-flow__handle').map((h) => h.attributes('data-handleid'))).toEqual(['in-left'])
  })

  it('applies the refined wider vertical card geometry and docked port tray', () => {
    const wrapper = mount(WorkflowNode, { props: { data: defaultData() } })
    const card = wrapper.get<HTMLElement>('.wfn')
    expect(card.element.style.width).toBe('268px')
    expect(card.element.style.minHeight).toBe('96px')
    expect(wrapper.find('.wfn-ports').exists()).toBe(true)
    expect(wrapper.findAll('.wfn-port-pill')).toHaveLength(1)
    expect(wrapper.get('.wfn-port-text').text()).toBe('Result')
  })

  it('renders clickable FAILED port pill inside the docked tray and triggers port interaction on click', async () => {
    const onPortClick = vi.fn()
    const wrapper = mount(WorkflowNode, {
      props: { id: 'agent-1', data: data(1, true, { outPorts: [{ id: 'result', label: 'Result' }] }) },
      global: {
        provide: {
          [CANVAS_PORT_INTERACTION_KEY as symbol]: {
            activePortKey: ref(null),
            hoveredNodeId: ref(null),
            onPortClick,
            onNodeHover: vi.fn(),
          },
        },
      },
    })
    const pills = wrapper.findAll('.wfn-port-pill')
    expect(pills).toHaveLength(2)
    expect(pills[0].text()).toContain('Result')
    expect(pills[1].text()).toContain('Failed')

    await pills[1].trigger('pointerdown', { button: 0, clientX: 100, clientY: 200 })
    await pills[1].trigger('click', { clientX: 101, clientY: 201 })
    expect(onPortClick).toHaveBeenCalledTimes(1)
    expect(onPortClick.mock.calls[0][0]).toBe('agent-1')
    expect(onPortClick.mock.calls[0][1]).toBe('failed')
  })

  it('shows inline execution latency pill and pinned test output badge', () => {
    const wrapper = mount(WorkflowNode, {
      props: { data: defaultData({ runStatus: 'completed', runDurationLabel: '142ms', pinnedOutput: true }) },
    })
    expect(wrapper.get('.wfn-inline-run--ok').text()).toBe('✓ 142ms')
    expect(wrapper.get('.wfn-pin-chip').text()).toContain('Pinned')
  })

  it.each([
    [1, '268px', '96px', '1', '1'],
    [2, '268px', '96px', '2', '1'],
    [4, '290px', '96px', '4', '1'],
    [8, '290px', '124px', '4', '2'],
    [12, '290px', '152px', '4', '3'],
  ])('renders %i outcomes inside the docked grid cleanly', (count, width, height, columns, rows) => {
    const wrapper = mount(WorkflowNode, { props: { data: data(count as number) } })
    const style = wrapper.get('.wfn').attributes('style')
    expect(style).toContain(`width: ${width}`)
    expect(style).toContain(`min-height: ${height}`)
    expect(style).toContain(`--wfn-port-columns: ${columns}`)
    expect(style).toContain(`--wfn-port-rows: ${rows}`)
    expect(wrapper.findAll('.wfn-port-pill')).toHaveLength(count as number)
  })
})
