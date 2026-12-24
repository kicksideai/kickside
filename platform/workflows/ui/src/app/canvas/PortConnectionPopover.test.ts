// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PortConnectionPopover from './PortConnectionPopover.vue'
import type { CatalogItem } from '../catalog/catalog'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))

const quickSteps: CatalogItem[] = [
  { paletteId: 'block:inbox', kind: 'block', ref: 'kickside.inbox:block.review', title: 'Inbox Review', subtitle: 'Human approval', icon: 'tabler:inbox', category: 'Blocks' },
  { paletteId: 'branch', kind: 'branch', title: 'Condition', subtitle: 'True / False', icon: 'tabler:arrows-split-2', category: 'Logic' },
]

describe('PortConnectionPopover', () => {
  it('shows wired FAILED port details and emits jump, edit, insert recovery step, and disconnect', async () => {
    const wrapper = mount(PortConnectionPopover, {
      props: {
        nodeId: 'agent',
        portId: 'failed',
        portLabel: 'Failed',
        tone: 'err',
        connections: [{ edgeId: 'e-fail', targetId: 'err-1', targetTitle: 'Monitor Error', mappingSummary: 'code, message → error' }],
        routeTargets: [],
        quickSteps,
        left: 512,
        top: 436,
        caretSide: 'left',
      },
    })

    expect(wrapper.text()).toContain('Failed')
    expect(wrapper.text()).toContain('Port Connection')
    expect(wrapper.text()).toContain('→ Monitor Error')
    expect(wrapper.text()).toContain('code, message → error')

    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('Jump to'))!.trigger('click')
    expect(wrapper.emitted('jump-node')).toEqual([['err-1']])

    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('Edit payload mapping'))!.trigger('click')
    expect(wrapper.emitted('edit-edge')).toEqual([['e-fail']])

    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('+ Insert recovery step'))!.trigger('click')
    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('Inbox Review'))!.trigger('click')
    expect(wrapper.emitted('insert-step')?.[0]).toEqual([quickSteps[0], 'e-fail'])

    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('Disconnect Failed edge'))!.trigger('click')
    expect(wrapper.emitted('disconnect-edge')).toEqual([['e-fail']])
    wrapper.unmount()
  })

  it('offers existing targets and quick step creation for an unwired port', async () => {
    const wrapper = mount(PortConnectionPopover, {
      props: {
        nodeId: 'agent',
        portId: 'failed',
        portLabel: 'Failed',
        tone: 'err',
        connections: [],
        routeTargets: [{ nodeId: 'err-1', title: 'Monitor Error', kind: 'error', icon: 'tabler:circle-x' }],
        quickSteps,
        left: 320,
        top: 200,
        caretSide: 'left',
      },
    })

    expect(wrapper.text()).toContain('Connect / Add Step')
    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('Route to Monitor Error'))!.trigger('click')
    expect(wrapper.emitted('connect-existing')).toEqual([['err-1']])

    await wrapper.findAll('button.wf-pp-action').find((b) => b.text().includes('+ Add Inbox Review'))!.trigger('click')
    expect(wrapper.emitted('insert-step')?.[0]).toEqual([quickSteps[0]])
    wrapper.unmount()
  })
})
