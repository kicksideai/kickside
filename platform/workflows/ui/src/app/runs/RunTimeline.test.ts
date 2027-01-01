// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const get = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({ api: { get }, on: vi.fn(), host: {} }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

import RunTimeline from './RunTimeline.vue'

async function open() {
  const wrapper = mount(RunTimeline, { props: { workflowId: 'wf', runId: 'run-1' }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

beforeEach(() => { get.mockReset() })

describe('the timeline of a run', () => {
  it('shows a server failure once and asks again only when told to', async () => {
    get.mockRejectedValue({ response: { status: 500, data: { error: 'database is unavailable' } } })
    const wrapper = await open()
    expect(wrapper.text().split('database is unavailable')).toHaveLength(2)
    expect(wrapper.findAll('[role="alert"]')).toHaveLength(1)
    const asked = get.mock.calls.length
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(asked)
    expect(wrapper.emitted('read-failed')).toBeUndefined()
    wrapper.unmount()
  })

  it('says calmly in its place that the run is not found', async () => {
    get.mockRejectedValue({ response: { status: 404, data: { error: 'run not found' } } })
    const alerts: Node[] = []
    const seen = new MutationObserver(() => { alerts.push(...document.querySelectorAll('[role="alert"]')) })
    seen.observe(document.body, { subtree: true, childList: true, attributes: true })
    const wrapper = await open()
    seen.disconnect()
    expect(wrapper.get('.wf-run-gone').text()).toContain('Information about this run was not found.')
    expect(alerts).toEqual([])
    expect(wrapper.text()).not.toContain('Try again')
    expect(wrapper.text()).not.toContain('No activity was recorded')
    const asked = get.mock.calls.length
    await flushPromises()
    expect(get).toHaveBeenCalledTimes(asked)
    wrapper.unmount()
  })
})
