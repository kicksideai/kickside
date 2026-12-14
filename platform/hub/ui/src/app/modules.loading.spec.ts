// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Button from 'primevue/button'
import PrimeVue from 'primevue/config'
import Modules from './modules.vue'
import { KeeperHubError } from '../keeper-hub.ts'

const fixture = vi.hoisted(() => ({
  get: vi.fn(), post: vi.fn(), authStatus: vi.fn(), listDependencies: vi.fn(), fetchAllByKeyword: vi.fn(),
  listVersions: vi.fn(), planInstall: vi.fn(), planBatchInstall: vi.fn(), install: vi.fn(), toast: vi.fn(),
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

function toolbarButton(wrapper: ReturnType<typeof render>, name: string) {
  return wrapper.findAll('button').find(button => button.text().startsWith(name))!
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
    const error = new KeeperHubError('CONFLICT', 'A dependency changed while the Hub was unavailable.', 409)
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
    expect(wrapper.find('.inst-update.failed').exists()).toBe(phase === 'install')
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
      await wrapper.get('.km-collapse-head').trigger('click')
      const scrollIntoView = vi.spyOn(HTMLElement.prototype, 'scrollIntoView')
      await action.trigger('click')
      await flushPromises()
      const keeperButton = wrapper.get('[aria-label="Update keeper/keeper"]')
      expect.soft(document.activeElement).toBe(keeperButton.element)
      expect.soft(scrollIntoView.mock.contexts).toContain(keeperButton.element)
      expect.soft(keeperButton.classes()).toContain('kx-focus-halo')
      expect.soft(keeperButton.attributes()).toHaveProperty('data-reveal-focus')
      await keeperButton.trigger('blur')
      expect.soft(keeperButton.attributes()).not.toHaveProperty('data-reveal-focus')
      scrollIntoView.mockRestore()
    }
    wrapper.unmount()
  })

  it.each(['install receipt', 'refreshed inventory'])('updates the Keeper version chip from the %s', async source => {
    const keeper = { id: 'app.deps:keeper', component: 'keeper/keeper', version: '0.5.125', installed: true }
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.listDependencies.mockResolvedValue({ dependencies: [keeper] })
    fixture.listVersions.mockResolvedValue({ items: [{ version: '0.5.127' }] })
    fixture.planInstall.mockResolvedValue({ applicable: true, install_payload: { component: keeper.component } })
    const dependency = { ...keeper, version: '>=0.5.127' }
    if (source === 'install receipt') {
      fixture.install.mockResolvedValue({
        success: true,
        dependency: {
          ...dependency, meta: { hub: { resolved_modules: [{ name: keeper.component, version: '0.5.128' }] } },
        },
      })
    } else {
      fixture.listDependencies.mockResolvedValueOnce({ dependencies: [keeper] }).mockResolvedValue({
        dependencies: [dependency], modules: [{ name: keeper.component, version: '0.5.128', installed: true }],
      })
      fixture.install.mockResolvedValue({ success: true, dependency })
    }
    const wrapper = render()
    await flushPromises()
    await toolbarButton(wrapper, 'Scan updates').trigger('click')
    await flushPromises()
    await wrapper.get('[aria-label="Update keeper/keeper"]').trigger('click')
    await flushPromises()

    expect(wrapper.get('.inst-update').text()).toBe('updated')
    expect(wrapper.get('.inst-ver').text()).toBe('0.5.128')
    wrapper.unmount()
  })

  it('keeps the Keeper instruction in the alert and other updates available', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.listDependencies.mockResolvedValue({
      dependencies: [
        { id: 'app.deps:uploads', component: 'kickside/uploads', version: '1.0.0', installed: true },
        { id: 'app.deps:keeper', component: 'keeper/keeper', version: '0.5.125', installed: true },
      ],
    })
    fixture.listVersions.mockImplementation(async component => ({
      items: [{ version: component === 'keeper/keeper' ? '0.5.127' : '1.1.0' }],
    }))
    fixture.planBatchInstall.mockRejectedValue(new KeeperHubError('Invalid', 'Declaration mismatch', 400, {
      reason: 'materialized_declaration_mismatch',
    }))
    const wrapper = render()
    await flushPromises()
    await toolbarButton(wrapper, 'Scan updates').trigger('click')
    await flushPromises()
    await toolbarButton(wrapper, 'Update all').trigger('click')
    await flushPromises()

    const instruction = 'Keeper needs an update before the other modules can update. Update Keeper first, then run Update all.'
    const row = wrapper.findAll('.inst-row').find(row => row.text().includes('kickside/uploads'))!
    expect(wrapper.get('[role="alert"]').text()).toContain(instruction)
    expect(row.find('.inst-update.available').exists()).toBe(true)
    expect.soft(row.attributes('aria-label')).toBe('Open details for kickside/uploads')
    expect.soft(row.text()).not.toContain(instruction)
    wrapper.unmount()
  })

  it('shows one reachability banner when both the plan and catalog requests fail', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.authStatus.mockResolvedValue({ authenticated: true })
    fixture.listDependencies.mockResolvedValue({ dependencies: [{ id: 'app.deps:uploads',
      component: 'kickside/uploads', version: '1.0.0', installed: true }] })
    fixture.listVersions.mockResolvedValue({ items: [{ version: '1.1.0' }] })
    const technicalDetail = 'cannot read installed application declarations'
    fixture.planBatchInstall.mockRejectedValueOnce(new KeeperHubError('UNAVAILABLE', technicalDetail, 503))
    const wrapper = mount(Modules, { attachTo: document.body, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
    await flushPromises()
    await toolbarButton(wrapper, 'Scan updates').trigger('click')
    await flushPromises()
    fixture.fetchAllByKeyword.mockRejectedValue(new KeeperHubError('UNAVAILABLE', 'connection refused', 503))
    await toolbarButton(wrapper, 'Update all').trigger('click')
    await flushPromises()

    expect(wrapper.findAll('.km-msg-err')).toHaveLength(1)
    const alert = wrapper.get('[role="alert"]')
    expect(alert.text()).toContain('Could not reach the Hub. Check the connection and try again.')
    const toggle = alert.get('button[aria-expanded]')
    expect(toggle.text()).toBe('Technical details')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    const detail = alert.get(`[id="${toggle.attributes('aria-controls')}"]`)
    expect(detail.isVisible()).toBe(false)
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(detail.isVisible()).toBe(true)
    expect(detail.text()).toBe(`${technicalDetail} (UNAVAILABLE)`)
    expect(wrapper.find('.inst-update.failed').exists()).toBe(false)
    expect(wrapper.get('.km-hub-auth button').text()).toBe('Hub token set')
    wrapper.unmount()
  })

  it('shows a neutral token control when the registry cannot report token state', async () => {
    fixture.get.mockResolvedValue({ data: { success: true, security: { is_admin: true } } })
    fixture.authStatus.mockResolvedValue({ authenticated: false, auth_error: 'Hub unreachable' })
    const wrapper = render()
    await flushPromises()

    const token = wrapper.findAllComponents(Button).find(button => button.element.closest('.km-hub-auth'))!
    expect.soft(token.text()).toBe('Hub token')
    expect.soft(token.props('severity')).toBe('secondary')
    wrapper.unmount()
  })
})
