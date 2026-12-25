// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Select from 'primevue/select'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span class="ico" aria-hidden="true" />' } }))

const WorkflowListHeader = (await import('./WorkflowListHeader.vue')).default

function head(overrides: Record<string, unknown> = {}) {
  return mount(WorkflowListHeader, {
    props: {
      totalCount: 12,
      filteredCount: 12,
      labelCounts: [
        { label: 'compliance', count: 4 },
        { label: 'sales', count: 3 },
      ],
      q: '',
      selectedLabels: [],
      statusFilter: null,
      groupBy: 'folder',
      viewMode: 'list',
      ...overrides,
    },
    attachTo: document.body,
  })
}

describe('WorkflowListHeader single-row unified toolbar', () => {
  it('keeps one single header row with count badge next to title and no stacked subtitle', () => {
    const wrapper = head()
    expect(wrapper.findAll('header.kx-head')).toHaveLength(1)
    expect(wrapper.find('.kx-head-sub').exists()).toBe(false)
    expect(wrapper.get('.kx-title').text()).toBe('Workflows')
    expect(wrapper.get('.kx-title').attributes('title')).toContain('Build Workflows from steps')
    expect(wrapper.get('.wf-count-badge').text()).toBe('12')
    wrapper.unmount()
  })

  it('shows filtered/total count when filters narrow the list', () => {
    const wrapper = head({ totalCount: 12, filteredCount: 3 })
    expect(wrapper.get('.wf-count-badge').text()).toBe('3 / 12')
    wrapper.unmount()
  })

  it('keeps the primary New Workflow action rightmost in the toolbar', () => {
    const wrapper = head()
    const actions = wrapper.get('.kx-head-actions').element
    const last = actions.children[actions.children.length - 1]
    expect((last as HTMLElement).dataset.testid).toBe('create-workflow')
    expect(last.textContent).toContain('New Workflow')
    wrapper.unmount()
  })

  it('drives viewMode, groupBy, search, filter popover, new folder, import, and create', async () => {
    const wrapper = head()

    await wrapper.get('.kx-search-input').setValue('deal')
    expect(wrapper.emitted('update:q')?.[0]).toEqual(['deal'])

    wrapper.getComponent(Select).vm.$emit('update:modelValue', 'status')
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:groupBy')?.[0]).toEqual(['status'])

    // Open Filter popover and select a label without a full-width tag row
    await wrapper.get('[data-testid="filter-workflows"]').trigger('click')
    const pop = document.body.querySelector<HTMLElement>('.wf-popover')
    expect(pop).not.toBeNull()
    const complianceBtn = Array.from(pop!.querySelectorAll<HTMLButtonElement>('.wf-pop-chip'))
      .find((b) => b.textContent?.includes('compliance'))
    expect(complianceBtn).toBeDefined()
    complianceBtn!.click()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:selectedLabels')?.[0]).toEqual([['compliance']])

    await wrapper.get('[data-testid="create-folder"]').trigger('click')
    await wrapper.get('[data-testid="import-workflow"]').trigger('click')
    await wrapper.get('[data-testid="create-workflow"]').trigger('click')
    expect(wrapper.emitted('create-folder')).toHaveLength(1)
    expect(wrapper.emitted('import')).toHaveLength(1)
    expect(wrapper.emitted('create')).toHaveLength(1)

    wrapper.unmount()
  })

  it('gives view-mode and group-by toggle buttons accessible aria-labels and tooltips', () => {
    const wrapper = head()
    const viewButtons = wrapper.findAll('[data-testid="view-mode"] button')
    expect(viewButtons.map((b) => b.attributes('aria-label'))).toEqual(['List', 'Cards'])
    const groupButtons = wrapper.findAll('[data-testid="group-by-seg"] button')
    expect(groupButtons.map((b) => b.attributes('aria-label'))).toEqual([
      'Group by Folder',
      'Group by Label',
      'Group by Status',
      'Group by Flat',
    ])
    expect(wrapper.get('[data-testid="group-by-select"]').attributes('title')).toBe('Group workflows by')
    expect(wrapper.get('.kx-search-input').attributes('placeholder')).toBe('Search…')
    wrapper.unmount()
  })

  it('names every button, also when a narrow header hides its label', () => {
    const wrapper = head()
    const buttons = wrapper.findAll('.kx-head-actions > button')
    expect(buttons.map((b) => b.attributes('aria-label'))).toEqual([
      'Filter workflows', 'New folder', 'Import workflow', 'New Workflow',
    ])
    wrapper.unmount()
  })
})
