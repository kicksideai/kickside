// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { shallowRef } from 'vue'
import PrimeVue from 'primevue/config'
import { createAppRouter } from '../router'
import { SHELL_ACCOUNT_KEY } from '../app/shellAccount'
import { DRAFT_QUESTION_KEY, type DraftQuestion, type TabDef } from '../app/tabbedPage'
import Profile from './profile.vue'

const mocks = vi.hoisted(() => ({ confirm: vi.fn(), loadByTagName: vi.fn() }))

vi.mock('@wippy-fe/proxy', () => ({ host: { navigate: vi.fn(), onRouteChanged: vi.fn() } }))
vi.mock('@wippy-fe/router', async () => {
  const { createMemoryHistory, createRouter } = await import('vue-router')
  return {
    createAppRouter: (routes: Parameters<typeof createRouter>[0]['routes']) =>
      createRouter({ history: createMemoryHistory(), routes }),
  }
})
vi.mock('../composables/useWippy', () => ({
  useApi: () => ({}),
  useHost: () => ({ confirm: mocks.confirm }),
  useWippy: () => ({ loadByTagName: mocks.loadByTagName }),
}))

const tab = (key: string, label: string, order: number): TabDef =>
  ({ key, label, order, icon: 'tabler:user', render: 'component', component_tag: `test-${key}` })
const TABS = [tab('details', 'Details', 10), tab('linked-accounts', 'Linked accounts', 40)]
const refresh = vi.fn()
const tabs = shallowRef<TabDef[] | null>(TABS)
const loadError = shallowRef('')
const draftQuestion = shallowRef<DraftQuestion | null>(null)

let wrapper: ReturnType<typeof mount> | undefined
beforeEach(() => {
  tabs.value = TABS
  loadError.value = ''
  mocks.loadByTagName.mockImplementation(async (tag: string) => {
    if (!customElements.get(tag)) customElements.define(tag, class extends HTMLElement {})
  })
})
afterEach(() => {
  wrapper?.unmount()
  vi.clearAllMocks()
})

async function render(path: string) {
  const router = createAppRouter(path, { on: null })
  await router.push(path)
  const view = mount(Profile, {
    global: { plugins: [router, PrimeVue], provide: { [SHELL_ACCOUNT_KEY as symbol]: { tabs, loadError, refresh }, [DRAFT_QUESTION_KEY as symbol]: draftQuestion } },
  })
  wrapper = view
  await flushPromises()
  return { router, view }
}

function send(element: Element, name: string, detail?: unknown) {
  element.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }))
}

it('opens the first tab at /profile and gives it its address before it connects', async () => {
  const { view } = await render('/profile')
  expect(view.get('h1').text()).toBe('Profile')
  expect(view.findAll('[role=tab]').map(item => item.text())).toEqual(['Details', 'Linked accounts'])
  expect(view.get('[aria-selected=true]').text()).toBe('Details')
  expect(view.get('test-details').attributes()).toMatchObject({ 'base-path': '/profile/details', route: '' })
})

it('opens a tab and the path inside it by address', async () => {
  const { router, view } = await render('/profile/linked-accounts/discord')
  expect(view.get('[aria-selected=true]').text()).toBe('Linked accounts')
  expect(view.get('test-linked-accounts').attributes('route')).toBe('discord')

  await view.findAll('[role=tab]')[0].trigger('click')
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/profile/details')
  expect(view.find('test-details').exists()).toBe(true)
})

it('says that an unknown tab is unavailable, and the same when there is no tab', async () => {
  const { view } = await render('/profile/unknown')
  expect(view.get('[role=status]').text()).toBe('This section is unavailable.')
  tabs.value = []
  await flushPromises()
  expect(view.text()).toContain('This section is unavailable.')
})

it('waits for the tabs and shows why they are missing', async () => {
  tabs.value = null
  const { view } = await render('/profile/details')
  expect(view.text()).not.toContain('unavailable')
  loadError.value = 'Profile sections could not be loaded.'
  await flushPromises()
  expect(view.text()).toContain('Profile sections could not be loaded.')
})

it('asks before a draft is lost and drops the draft once the person agrees', async () => {
  const { router, view } = await render('/profile/details')
  const details = view.get('test-details').element
  send(details, 'dirty-change', { dirty: true })

  mocks.confirm.mockResolvedValueOnce(false)
  await view.findAll('[role=tab]')[1].trigger('click')
  await flushPromises()
  expect(mocks.confirm).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
    header: 'Discard unsaved changes?', message: 'Leaving this page will discard your changes.',
  }))
  expect(router.currentRoute.value.path).toBe('/profile/details')
  expect(view.get('test-details').element).toBe(details)

  mocks.confirm.mockResolvedValueOnce(true)
  await router.push('/connections')
  await flushPromises()
  expect(router.currentRoute.value.path).toBe('/connections')
  expect(view.get('test-details').element).not.toBe(details)
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(true)
})

it('keeps a draft when only the query changes', async () => {
  const { router, view } = await render('/profile?source=menu')
  const details = view.get('test-details').element
  send(details, 'dirty-change', { dirty: true })
  await router.push('/profile')
  await flushPromises()
  expect(mocks.confirm).not.toHaveBeenCalled()
  expect(view.get('test-details').element).toBe(details)
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)
})

it('asks before Back and before a reload lose a draft', async () => {
  const { router, view } = await render('/profile/linked-accounts')
  await router.push('/profile/details')
  await flushPromises()
  const details = view.get('test-details').element
  send(details, 'dirty-change', { dirty: true })
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)

  mocks.confirm.mockResolvedValueOnce(false)
  router.back()
  await flushPromises()
  expect(mocks.confirm).toHaveBeenCalledOnce()
  expect(router.currentRoute.value.path).toBe('/profile/details')
  expect(view.get('test-details').element).toBe(details)
})

it('keeps a draft when the tabs are read again', async () => {
  const { view } = await render('/profile/details')
  const details = view.get('test-details').element
  send(details, 'dirty-change', { dirty: true })
  tabs.value = [tab('details', 'Details', 10), tab('export-import', 'Export / Import', 50)]
  await flushPromises()
  expect(view.findAll('[role=tab]').map(item => item.text())).toEqual(['Details', 'Export / Import'])
  expect(view.get('test-details').element).toBe(details)
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)
})

it('keeps the selected tab and its draft at /profile when a new tab comes before it', async () => {
  const { router, view } = await render('/profile')
  const details = view.get('test-details').element
  send(details, 'dirty-change', { dirty: true })
  tabs.value = [tab('overview', 'Overview', 5), ...TABS]
  await flushPromises()
  expect(view.findAll('[role=tab]').map(item => item.text())).toEqual(['Overview', 'Details', 'Linked accounts'])
  expect(view.get('[aria-selected=true]').text()).toBe('Details')
  expect(view.get('test-details').element).toBe(details)
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)

  await router.push('/profile?source=menu')
  await flushPromises()
  expect(view.get('test-details').element).toBe(details)
  expect(mocks.confirm).not.toHaveBeenCalled()
})

it('opens the first tab at /profile again when the selected one is gone', async () => {
  const { view } = await render('/profile')
  tabs.value = [tab('linked-accounts', 'Linked accounts', 40)]
  await flushPromises()
  expect(view.get('[aria-selected=true]').text()).toBe('Linked accounts')
})

it('opens the first tab when the person goes from another tab to /profile', async () => {
  const { router, view } = await render('/profile/linked-accounts')
  await router.push('/profile')
  await flushPromises()
  expect(view.get('[aria-selected=true]').text()).toBe('Details')
})

it('keeps its tab while another page is in front', async () => {
  const { router, view } = await render('/profile/linked-accounts')
  const element = view.get('test-linked-accounts').element
  await router.push('/system/users')
  await flushPromises()
  expect(view.get('test-linked-accounts').element).toBe(element)
  expect(view.get('[aria-selected=true]').text()).toBe('Linked accounts')
})

it('reads the person again when a tab changed their details', async () => {
  const { view } = await render('/profile')
  send(view.get('test-details').element, 'updated', { full_name: 'Ann' })
  expect(refresh).toHaveBeenCalledOnce()
})

it('asks its question about a draft before the person signs out', async () => {
  const { view } = await render('/profile/details')
  expect(draftQuestion.value).toBeNull()
  const element = view.get('test-details').element
  send(element, 'dirty-change', { dirty: true })

  mocks.confirm.mockResolvedValueOnce(false)
  expect(await draftQuestion.value!()).toBe(false)
  expect(mocks.confirm).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ header: 'Discard unsaved changes?' }))
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)

  mocks.confirm.mockResolvedValueOnce(true)
  expect(await draftQuestion.value!()).toBe(true)
  expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(true)
  expect(draftQuestion.value).toBeNull()
})
