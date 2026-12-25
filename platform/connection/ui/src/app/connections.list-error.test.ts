// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, loadByTagName, on } from '@wippy-fe/proxy'
import Connections from './connections.vue'

vi.hoisted(() => {
  Object.defineProperty(window, '__WIPPY_APP_API__', {
    configurable: true,
    value: { api: { get: vi.fn() }, on: vi.fn(), host: { handleError: vi.fn() }, loadByTagName: vi.fn() },
  })
})
let refresh: () => Promise<void>
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: {} }),
  useEvents: () => vi.fn(),
  useHostVisibilityRefresh: (callback: () => Promise<void>) => { refresh = callback; void callback() },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' }, getIcon: () => undefined, addIcon: () => {} }))

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

function serve(reads: unknown[], providers: unknown[] = []) {
  vi.mocked(on).mockReturnValue(vi.fn() as never)
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url.startsWith('/api/v1/connections?')) return { data: await reads.shift() } as never
    if (url.endsWith('/providers/discover')) return { data: { success: true, providers } } as never
    throw new Error('unexpected request ' + url)
  })
}

const failed = { success: false, error: { message: 'connections unavailable' } }

it.each([
  { state: 'connected', grants: ['openid', 'service.read'], canEdit: true, status: 'Connected', detail: 'OAuth connection available for agents and automations.' },
  { state: 'error', grants: ['openid'], canEdit: true, status: 'Unavailable', detail: 'This connection is unavailable. Reconnect to restore access.' },
  { state: 'error', grants: ['openid'], canEdit: false, status: 'Unavailable', detail: 'This connection is unavailable. Ask the connection owner to check it.' },
  { state: 'connected', grants: ['openid'], canEdit: true, status: 'Limited access', detail: 'This connection is limited to sign-in. Reconnect to grant service access.' },
  { state: 'connected', grants: ['openid'], canEdit: false, status: 'Limited access', detail: 'This connection is limited to sign-in. Ask the connection owner to grant service access.' },
  { state: 'disabled', grants: ['openid'], canEdit: false, status: 'Disabled', detail: 'This connection is disabled and will not be used.' },
  { state: 'expired', grants: ['openid'], canEdit: true, status: 'Token expired', detail: 'The stored access token has expired. Reconnect to restore access.' },
  { state: 'needs_reauth', grants: ['openid'], canEdit: false, status: 'Reconnect required', detail: 'This connection must be reauthorized. Ask the connection owner to reconnect.' },
  { state: 'unrecognized', grants: ['openid'], canEdit: false, status: 'Status unknown', detail: 'Connection availability could not be verified.' },
])('renders $status with matching guidance when edit permission is $canEdit', async ({ state, grants, canEdit, status, detail }) => {
  serve([{ success: true, connections: [{
    component_id: 'fixture', name: 'Fixture connection', provider: 'fixture', oauth: true,
    connection_state: state, scopes_granted: grants, can_edit: canEdit,
  }] }], [{
    provider: 'fixture', title: 'Fixture service', default_scopes: ['openid'],
    available_scopes: [{ scope: 'openid' }, { scope: 'service.read' }],
  }])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  const card = wrapper.get('.live-card')
  expect(card.get('.lc-primary').text()).toBe(status)
  expect(card.get('.lc-desc').text()).toBe(detail)
  expect(card.find('button[aria-label="Reconnect Fixture connection"]').exists()).toBe(canEdit)
})

it.each([
  { reason: 'Your password changed (FIX1).', detail: 'Your password changed (FIX1). Reconnect to restore access.' },
  { reason: 'Token refresh failed: HTTP 400', detail: 'Token refresh failed: HTTP 400. Reconnect to restore access.' },
  { reason: 'no refresh token', detail: 'No refresh token. Reconnect to restore access.' },
  { reason: '', detail: 'This connection must be reauthorized. Reconnect to restore access.' },
])('names the reason "$reason" once and one action', async ({ reason, detail }) => {
  serve([{ success: true, connections: [{
    component_id: 'fixture', name: 'Fixture connection', provider: 'fixture', oauth: true, can_edit: true,
    connection_state: 'needs_reauth', reauth_reason: reason, scope_count: 3, scopes_granted: ['openid', 'notes.read', 'notes.write'],
  }] }], [{
    provider: 'fixture', title: 'Fixture service', default_scopes: ['openid'],
    available_scopes: [{ scope: 'openid' }, { scope: 'notes.read' }, { scope: 'notes.write' }],
  }])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin], stubs: { teleport: false } } })
  await flushPromises()
  expect(wrapper.get('.lc-desc').text()).toBe(detail)
  expect(wrapper.findAll('.lc-secondary').map(part => part.text())).toEqual(['· Fixture service', '· 2 permissions'])
  vi.stubGlobal('open', vi.fn(() => null))
  await wrapper.get('button[aria-label="Reconnect Fixture connection"]').trigger('click')
  await flushPromises()
  const boxes = [...document.body.querySelectorAll<HTMLInputElement>('.kx-scope input')]
  expect(boxes.map(box => box.checked)).toEqual([true, true])
  vi.unstubAllGlobals()
})

it('reports a failed first read as the load error, not as an empty list', async () => {
  serve([failed])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.text()).toContain('Couldn\'t load connections')
  expect(wrapper.text()).toContain('connections unavailable')
  expect(wrapper.findAll('.live-card')).toHaveLength(0)
})

it('keeps the listed connections and reports a failed later read as the list error', async () => {
  serve([{ success: true, connections: [{ component_id: 'kept', name: 'Kept connection', provider: 'generic' }], total_count: 1 }, failed])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.findAll('.live-card')).toHaveLength(1)
  await refresh()
  await flushPromises()
  expect(wrapper.get('.msg.err').text()).toContain('connections unavailable')
  expect(wrapper.findAll('.live-card')).toHaveLength(1)
})

it('ignores a further page that settles after a newer reload', async () => {
  let resolvePage!: (page: unknown) => void
  serve([
    { success: true, connections: [{ component_id: 'old', name: 'Old connection', provider: 'generic' }], total_count: 2, has_more: true },
    new Promise(resolve => { resolvePage = resolve }),
    { success: true, connections: [{ component_id: 'fresh', name: 'Fresh connection', provider: 'generic' }], total_count: 1, has_more: false },
  ])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await wrapper.get('.list-foot button').trigger('click')
  await refresh()
  await flushPromises()
  expect(wrapper.text()).toContain('Fresh connection')

  resolvePage({ success: true, connections: [{ component_id: 'stale', name: 'Stale connection', provider: 'generic' }], total_count: 2, has_more: false })
  await flushPromises()

  expect(wrapper.findAll('.live-card')).toHaveLength(1)
  expect(wrapper.text()).toContain('Fresh connection')
  expect(wrapper.text()).not.toContain('Stale connection')
  expect(wrapper.find('.list-foot button').exists()).toBe(false)
})

it('keeps the reload current when a superseded page settles and load more is pressed again', async () => {
  let resolvePage!: (page: unknown) => void
  let resolveReload!: (page: unknown) => void
  serve([
    { success: true, connections: [{ component_id: 'old', name: 'Old connection', provider: 'generic' }], total_count: 3, has_more: true },
    new Promise(resolve => { resolvePage = resolve }),
    new Promise(resolve => { resolveReload = resolve }),
    { success: true, connections: [{ component_id: 'next', name: 'Next connection', provider: 'generic' }], total_count: 2, has_more: false },
  ])
  const listReads = () => vi.mocked(api.get).mock.calls.filter(([url]: unknown[]) => String(url).startsWith('/api/v1/connections?'))
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await wrapper.get('.list-foot button').trigger('click')
  const reload = refresh()
  resolvePage({ success: true, connections: [{ component_id: 'stale', name: 'Stale connection', provider: 'generic' }], total_count: 3, has_more: true })
  await flushPromises()
  await wrapper.get('.list-foot button').trigger('click')
  expect(listReads()).toHaveLength(3)

  resolveReload({ success: true, connections: [{ component_id: 'fresh', name: 'Fresh connection', provider: 'generic' }], total_count: 2, has_more: true })
  await reload
  await flushPromises()
  expect(wrapper.text()).toContain('Fresh connection')
  expect(wrapper.text()).not.toContain('Stale connection')
  expect(wrapper.get('.list-foot button').attributes('disabled')).toBeUndefined()

  await wrapper.get('.list-foot button').trigger('click')
  await flushPromises()
  expect(listReads()).toHaveLength(4)
  expect(wrapper.text()).toContain('Next connection')
  expect(wrapper.find('.list-foot button').exists()).toBe(false)
})

// happy-dom lays nothing out: every element reports more text than it has room for.
function cutEverything() {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
}

it('gives a cut connection name and a cut service description their full text as a tooltip', async () => {
  cutEverything()
  const name = 'Northwind outreach automation of the autumn dispatch'
  const description = 'Sign in to a remote MCP server with OAuth, or connect an access token.'
  serve([{ success: true, connections: [{ component_id: 'fixture', name, provider: 'fixture', connection_state: 'connected' }] }],
    [{ provider: 'fixture', title: 'Fixture service', description }])
  wrapper = mount(Connections, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.get('.lc-name').attributes('title')).toBe(name)
  expect(wrapper.get('.setup-desc').attributes('title')).toBe(description)
})
