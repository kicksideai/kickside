// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import FirstBootStatus from './FirstBootStatus.vue'

const get = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({ api: { get } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))
afterEach(() => { get.mockReset(); vi.useRealTimers() })

it('keeps a failed install visible through a temporary status outage and observes recovery', async () => {
  vi.useFakeTimers()
  const data = { success: true, configured: true, status: 'failed', message: 'Setup failed', modules: [] }
  get.mockResolvedValueOnce({ data }).mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ data: { ...data, status: 'completed' } })
  const changed = vi.fn()
  window.addEventListener('kickside:modules-changed', changed)
  const wrapper = mount(FirstBootStatus)
  try {
    await vi.advanceTimersByTimeAsync(0)
    expect(wrapper.text()).toContain('Setup failed')
    // Failed installs retry after 2 × the 3-second base interval; advancing
    // to the next timer can instead run an unrelated component timer.
    await vi.advanceTimersByTimeAsync(6000)
    expect(wrapper.text()).toContain('Setup failed')
    await vi.advanceTimersByTimeAsync(6000)
    expect(wrapper.text()).toBe('')
    expect(changed).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(60000)
    expect(get).toHaveBeenCalledTimes(3)
  } finally {
    wrapper.unmount()
    window.removeEventListener('kickside:modules-changed', changed)
  }
})

it('shows malformed configuration and stops polling it', async () => {
  vi.useFakeTimers()
  get.mockResolvedValue({ data: { success: true, configured: true, status: 'failed',
    message: 'invalid module id: acme/crm@1', retryable: false, modules: [] } })
  const wrapper = mount(FirstBootStatus)
  try {
    await vi.advanceTimersByTimeAsync(60000)
    expect(wrapper.text()).toContain('invalid module id: acme/crm@1')
    expect(wrapper.text()).toContain('Correct the module list in the workspace configuration.')
    expect(get).toHaveBeenCalledTimes(1)
  } finally {
    wrapper.unmount()
  }
})

it('explains a held install and observes resolution outside first boot', async () => {
  vi.useFakeTimers()
  const failure = { success: true, configured: true, status: 'failed', retryable: false,
    modules: [{ component: 'acme/crm', status: 'failed', code: 'MIGRATIONS_FAILED', message: 'Inspect the previous Keeper install before retrying.' }] }
  get.mockResolvedValueOnce({ data: failure }).mockResolvedValueOnce({ data: { ...failure, status: 'completed' } })
  const changed = vi.fn()
  window.addEventListener('kickside:modules-changed', changed)
  const wrapper = mount(FirstBootStatus)
  try {
    await vi.advanceTimersByTimeAsync(0)
    expect(wrapper.text()).toContain('Review the modules chosen at signup')
    expect(wrapper.get('.km-first-boot-reason').text()).toBe('Installation failed while updating the database.')
    expect(wrapper.get('.km-first-boot-detail').text()).toBe('Inspect the previous Keeper install before retrying.')
    expect(wrapper.get('.km-first-boot-detail').attributes('title')).toBe('Inspect the previous Keeper install before retrying.')
    expect(wrapper.text()).toContain('Restarting uses the same saved state.')
    expect(wrapper.text()).not.toContain('Correct the module list')
    expect(changed).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(6000)
    expect(wrapper.text()).toBe('')
    expect(changed).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(60000)
    expect(get).toHaveBeenCalledTimes(2)
  } finally {
    wrapper.unmount()
    window.removeEventListener('kickside:modules-changed', changed)
  }
})

it('keeps polling when independent modules are ready to retry', async () => {
  vi.useFakeTimers()
  const data = { success: true, configured: true, status: 'failed', retryable: true,
    modules: [{ component: 'acme/crm', status: 'failed' }, { component: 'acme/docs', status: 'pending' }] }
  const review = { ...data, retryable: false,
    modules: [{ component: 'acme/crm', status: 'failed' }, { component: 'acme/docs', status: 'installed' }] }
  get.mockResolvedValueOnce({ data }).mockResolvedValue({ data: review })
  const wrapper = mount(FirstBootStatus)
  try {
    await vi.advanceTimersByTimeAsync(0)
    expect(wrapper.text()).toContain('Pending modules retry automatically.')
    await vi.advanceTimersByTimeAsync(6000)
    expect(wrapper.text()).toContain('Restarting uses the same saved state.')
    await vi.advanceTimersByTimeAsync(12000)
    expect(get).toHaveBeenCalledTimes(3)
  } finally {
    wrapper.unmount()
  }
})

it('shows the module install run setup started, and says Install and Update wait while it runs', async () => {
  get.mockResolvedValue({ data: { success: true, configured: false, modules: [] } })
  const rows = [
    { component: 'acme/one', status: 'installed' as const, needsSettings: false },
    { component: 'acme/two', status: 'installing' as const, needsSettings: false },
  ]
  const wrapper = mount(FirstBootStatus, { props: { run: { success: true, id: 'r', status: 'running', active: true }, runRows: rows } })
  try {
    await vi.waitFor(() => expect(get).toHaveBeenCalled())
    expect(wrapper.find('.km-install-run .km-first-boot-title').text()).toBe('Installing modules')
    expect(wrapper.findAll('.km-install-run .km-first-boot-item').map(row => row.text())).toEqual(['acme/oneInstalled', 'acme/twoInstalling'])
    expect(wrapper.text()).toContain('Install and Update wait until these modules finish.')
    await wrapper.setProps({ run: { success: true, id: 'r', status: 'failed', active: false }, runRows: [
      rows[0], { component: 'acme/two', status: 'failed', code: 'REQUIREMENTS_MISSING', missing: ['acme.two:token'], needsSettings: true }] })
    expect(wrapper.find('.km-install-run .km-first-boot-title').text()).toBe('Some modules could not be installed')
    expect(wrapper.find('.km-install-run .km-first-boot-reason').text()).toBe('The module needs settings before it can be installed.')
    const detail = wrapper.find('.km-install-run .km-first-boot-detail')
    expect(detail.text()).toBe('acme.two:token')
    expect(detail.attributes('title')).toBe('acme.two:token')
    await wrapper.setProps({ run: { success: true, id: 'r', status: 'failed', active: false }, runRows: [
      rows[0], { component: 'acme/two', status: 'installed', needsSettings: false }] })
    expect(wrapper.find('.km-install-run').exists()).toBe(false)
  } finally {
    wrapper.unmount()
  }
})
