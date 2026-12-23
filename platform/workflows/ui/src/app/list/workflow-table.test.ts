// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import type { ListItem } from './workflow-row'

vi.mock('../api/api', () => ({
  exportWorkflow: vi.fn(),
  humanError: (_error: unknown, fallback: string) => fallback,
  setWorkflowLabels: vi.fn(),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const WorkflowTable = (await import('./WorkflowTable.vue')).default

const samplePreview = {
  n: 6,
  e: 5,
  nodes: [
    { id: 'n1', k: 'trigger' as const, l: 'Start', x: 0, y: 50 },
    { id: 'n2', k: 'tool' as const, l: 'Scan KB', x: 20, y: 50 },
    { id: 'n3', k: 'condition' as const, l: 'New?', x: 40, y: 50 },
    { id: 'n4', k: 'agent' as const, l: 'Screen', x: 60, y: 20 },
    { id: 'n5', k: 'review' as const, l: 'Inbox', x: 80, y: 20 },
    { id: 'n6', k: 'end' as const, l: 'Done', x: 100, y: 50 },
  ],
  edges: [[0, 1], [1, 2], [2, 3, 'true'], [3, 4], [4, 5]] as Array<[number, number] | [number, number, 'true' | 'false' | 'error']>,
}

const items: ListItem[] = [{
  kind: 'row',
  key: 'wf-1',
  row: {
    id: 'wf-1',
    title: 'Lead intake',
    description: 'Screens incoming documents',
    steps: 6,
    runs: 2,
    labels: ['CRM'],
    groupId: 'grp-1',
    groupName: 'Sales',
    groupColor: 'blue',
    preview: samplePreview,
    location: { present: false, label: '', title: '' },
    subline: '6 steps · 2 runs',
    status: { published: true, publishedVersion: 2, version: 'v2', hasDraft: false, label: 'v2', tone: 'published', filterKey: 'published' },
    lastRun: { present: true, tone: 'ok', icon: 'tabler:circle-check', label: '2m ago', duration: '1.8s', status: 'completed', cause: '', title: 'Completed · 2m ago · 1.8s' },
    updated: '1m ago',
  },
}]

describe('WorkflowTable row menu layer', () => {
  it('opens an owned menu layer outside the scrolling table with Move to folder', async () => {
    const folders = [{ id: 'grp-1', name: 'Sales', color: 'blue' as const, sort_order: 0, workflow_count: 1 }]
    const wrapper = mount(WorkflowTable, { props: { items, folders }, attachTo: document.body })
    const button = wrapper.get('.wf-row-menu-btn')

    await button.trigger('click')

    const menu = document.body.querySelector<HTMLElement>('.wf-row-menu')!
    expect(menu).not.toBeNull()
    expect(menu.getAttribute('role')).toBe('menu')
    expect(wrapper.find('.wf-table .wf-row-menu').exists()).toBe(false)
    expect(menu.textContent).toContain('Move to folder')
    expect(menu.textContent).toContain('Sales')
    expect(menu.textContent).toContain('Share')
    wrapper.unmount()
  })

  it('hands the row action button to delete menu command', async () => {
    const item = items[0]
    if (item.kind !== 'row') throw new Error('expected row')
    const wrapper = mount(WorkflowTable, { props: { items }, attachTo: document.body })
    const button = wrapper.get('.wf-row-menu-btn')

    await button.trigger('click')
    const deleteItem = document.body.querySelector<HTMLElement>('.wf-row-menu-item--danger')!
    deleteItem.click()
    await wrapper.vm.$nextTick()

    expect(wrapper.emitted('ask-delete')?.[0]).toEqual([item.row, button.element])
    wrapper.unmount()
  })
})

describe('WorkflowTable many-labels popover & single shared Mini-DAG popover', () => {
  it('caps inline chips to 2 + +N button and opens a floating Labels Popover without stretching the row', async () => {
    const [base] = items
    if (base.kind !== 'row') throw new Error('fixture is a row')
    const multi: ListItem[] = [{
      ...base,
      row: {
        ...base.row,
        labels: ['monitor', 'compliance', 'documents', 'inbox', 'legal', 'contracts', 'sla', 'q1-audit'],
      },
    }]
    const wrapper = mount(WorkflowTable, { props: { items: multi, allLabels: ['monitor', 'ops'] }, attachTo: document.body })

    const more = wrapper.get('.wf-label-more')
    expect(more.text()).toBe('+6')
    expect(wrapper.findAll('.wf-label-chip--overflow')).toHaveLength(6)

    await more.trigger('click')
    const pop = document.body.querySelector<HTMLElement>('.wf-popover')
    expect(pop).not.toBeNull()
    expect(pop!.textContent).toContain('Assigned (8)')
    expect(pop!.textContent).toContain('q1-audit')
    // Row stays strictly non-wrapping (never enters inline is-editing wrap)
    expect(wrapper.get('.wf-labels-cell').classes()).not.toContain('is-editing')
    wrapper.unmount()
  })

  it('renders an inline flow strip and opens the single shared Mini-DAG Preview Popover on click', async () => {
    const wrapper = mount(WorkflowTable, { props: { items }, attachTo: document.body })
    const strip = wrapper.get('.wf-flow-strip')
    expect(strip.text()).toContain('+1')

    await strip.trigger('click')
    const pop = document.body.querySelector<HTMLElement>('.wf-dag-popover')
    expect(pop).not.toBeNull()
    expect(pop!.textContent).toContain('Lead intake')
    expect(pop!.textContent).toContain('6 steps · 5 connections')
    expect(pop!.querySelectorAll('svg.wf-dag-svg')).toHaveLength(1)
    wrapper.unmount()
  })

  it('omits the confusing Location column completely', () => {
    const wrapper = mount(WorkflowTable, { props: { items } })
    expect(wrapper.get('.wf-table-head').text()).not.toContain('Location')
    wrapper.unmount()
  })
})
