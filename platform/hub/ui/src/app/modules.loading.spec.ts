// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PrimeVue from 'primevue/config'
import Modules from './modules.vue'
import { KeeperHubError } from '../keeper-hub.ts'

const fixture = vi.hoisted(() => ({
  get: vi.fn(), post: vi.fn(), authStatus: vi.fn(), listDependencies: vi.fn(), fetchAllByKeyword: vi.fn(),
  listVersions: vi.fn(), planBatchInstall: vi.fn(), install: vi.fn(), toast: vi.fn(),
}))

vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: fixture.get }, host: { toast: fixture.toast }, loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useHostVisibilityRefresh: (refresh: () => Promise<void>) => onMounted(refresh) }
})
vi.mock('../keeper-hub.ts', async importOriginal => ({
  ...await importOriginal<typeof import('../keeper-hub.ts')>(), keeperHub: () => fixture,
}))
vi.mock('./InstallDialog.vue', () => ({ default: { template: '<div />' } }))
vi.mock('./ModuleDetailView.vue', () => ({ default: { template: '<div />' } }))
vi.mock('./FirstBootStatus.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@widgets/app/AnchoredPanel.vue', () => ({ default: { template: '<div />' } }))

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>(done => { resolve = done })
  return { promise, resolve }
}

function render() {
  return mount(Modules, { global: { plugins: [[PrimeVue, { unstyled: true }]] } })
}

describe('Modules initial loading', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    fixture.authStatus.mockResolvedValue({ authenticated: false })
    fixture.listDependencies.mockResolvedValue({ dependencies: [], modules: [] })
    fixture.fetchAllByKeyword.mockResolvedValue([])
  })

  it('keeps a loader through account, Hub and inventory requests', async () => {
    const account = deferred<unknown>()
    const auth = deferred<unknown>()
    const dependencies = deferred<unknown>()
    const catalog = deferred<unknown>()
    fixture.get.mockReturnValue(account.promise)
    fixture.authStatus.mockReturnValue(auth.promise)
    fixture.listDependencies.mockReturnValue(dependencies.promise)
    fixture.fetchAllByKeyword.mockReturnValue(catalog.promise)
    const wrapper = render()
    const expectLoading = () => {
      expect(wrapper.get('[role="status"]').text()).toBe('Loading modules…')
      expect(wrapper.text()).not.toContain('No modules tagged')
    }

    expectLoading()
    account.resolve({ data: { success: true, security: { is_admin: true } } })
    await flushPromises()
    expectLoading()
    auth.resolve({ authenticated: false })
    await flushPromises()
    expectLoading()
    dependencies.resolve({ dependencies: [{ id: 'app:files', component: 'kickside/uploads',
      version: '1.0.0', installed: true }], modules: [] })
    await flushPromises()
    expectLoading()
    catalog.resolve([])
    await flushPromises()
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('kickside/uploads')
    wrapper.unmount()
  })

  it('shows an empty catalog only after the initial requests finish', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    const wrapper = render()
    expect(wrapper.text()).not.toContain('No modules tagged')
    await flushPromises()
    expect(wrapper.text()).toContain('No modules tagged')
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('replaces loading with the access message for a non-administrator', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: false } } })
    const wrapper = render()
    await flushPromises()
    expect(wrapper.text()).toContain('Admins only')
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    expect(fixture.listDependencies).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('replaces loading with the catalog error when that request fails', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.fetchAllByKeyword.mockRejectedValue(new Error('Catalog unavailable'))
    const wrapper = render()
    await flushPromises()
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('Catalog unavailable')
    expect(wrapper.text()).not.toContain('No modules tagged')
    wrapper.unmount()
  })

  it.each(['plan', 'install'])('shows a typed %s error after Update all with host toasts available', async phase => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.listDependencies.mockResolvedValue({ dependencies: [{ id: 'app.deps:uploads',
      component: 'kickside/uploads', version: '1.0.0', installed: true }], modules: [] })
    fixture.listVersions.mockResolvedValue({ items: [{ version: '1.1.0', is_latest: true }] })
    const plan = { applicable: true, plans: [], install_payload: { dependencies: [{ component: 'kickside/uploads' }] } }
    const error = new KeeperHubError('CONFLICT', 'A dependency changed during the update.', 409)
    if (phase === 'plan') fixture.planBatchInstall.mockRejectedValueOnce(error)
    else {
      fixture.planBatchInstall.mockResolvedValueOnce(plan)
      fixture.install.mockRejectedValueOnce(error)
    }
    const wrapper = render()
    await flushPromises()
    const button = (name: string) => wrapper.findAll('button').find(button => button.text().startsWith(name))!
    await button('Scan updates').trigger('click')
    await flushPromises()
    await button('Update all').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toContain(`Could not ${phase === 'plan' ? 'plan' : 'install'} updates`)
    expect(wrapper.get('[role="alert"]').text()).toContain(error.message)
    expect(wrapper.get('[role="alert"]').text()).toContain(error.code)
    expect(fixture.install).toHaveBeenCalledTimes(phase === 'install' ? 1 : 0)
    wrapper.unmount()
  })

  it.each([
    { keeperAvailable: true, reason: 'materialized_declaration_mismatch', keeperFirst: true },
    { keeperAvailable: false, reason: 'materialized_declaration_mismatch', keeperFirst: false },
    { keeperAvailable: true, reason: undefined, keeperFirst: false },
    { keeperAvailable: true, reason: 'another_dependency_error', keeperFirst: false },
  ])('shows the captured Keeper 400 inline (Keeper update: $keeperAvailable, reason: $reason)', async ({ keeperAvailable, reason, keeperFirst }) => {
    const body = {
      code: 'Invalid',
      details: {
        component: 'kickside/first-run',
        detail: 'selected module does not satisfy materialized declaration',
        entry_id: 'app.deps:kickside_first_run',
        ...(reason && { reason }),
      },
      error: 'failed to expand changeset: invalid dependency entry: selected module does not satisfy materialized declaration',
      success: false,
    }
    const { keeperHub } = await vi.importActual<typeof import('../keeper-hub.ts')>('../keeper-hub.ts')
    fixture.post.mockRejectedValueOnce({ response: { status: 400, data: body } })
    fixture.planBatchInstall.mockImplementationOnce(keeperHub({ get: fixture.get, post: fixture.post, delete: vi.fn() }).planBatchInstall)
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.listDependencies.mockResolvedValue({
      dependencies: [
        { id: 'app.deps:kickside', component: 'kickside/kickside', version: '0.2.91', installed: true },
        { id: 'app.deps:keeper', component: 'keeper/keeper', version: '0.5.125', installed: true },
      ],
      modules: [{ name: 'keeper/keeper', version: '0.5.125', installed: true }],
    })
    fixture.listVersions.mockImplementation(async component => ({
      items: [{ version: component === 'keeper/keeper' ? (keeperAvailable ? '0.5.126' : '0.5.125') : '0.2.95' }],
    }))
    const wrapper = mount(Modules, { attachTo: document.body, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
    await flushPromises()
    const button = (name: string) => wrapper.findAll('button').find(button => button.text().startsWith(name))!
    await button('Scan updates').trigger('click')
    await flushPromises()
    await button('Update all').trigger('click')
    await flushPromises()

    const alert = wrapper.get('[role="alert"]')
    if (keeperFirst) {
      expect(alert.text()).toContain('Keeper needs an update before the other modules can update. Update Keeper first, then run Update all.')
      expect(alert.find('code').exists()).toBe(false)
      expect(alert.text()).not.toContain(body.details.detail)
    } else {
      expect(alert.text()).toBe(`Could not plan updates. ${body.error} (${body.code})`)
    }
    expect(fixture.toast.mock.calls.some(([toast]) => toast.severity === 'error')).toBe(false)
    expect(fixture.install).not.toHaveBeenCalled()
    const action = alert.find('button')
    expect(action.exists()).toBe(keeperFirst)
    if (keeperFirst) {
      expect(action.text()).toBe('Update Keeper first')
      await wrapper.get('[aria-label="Search installed modules"]').setValue('kickside')
      await action.trigger('click')
      await flushPromises()
      expect(document.activeElement).toBe(wrapper.get('[aria-label="Update keeper/keeper"]').element)
    }
    wrapper.unmount()
  })
})
