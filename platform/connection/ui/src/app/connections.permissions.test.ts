// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import ConnectionPicker from './ConnectionPicker.vue'
import type { Provider } from './connection-picker.types.ts'

vi.hoisted(() => {
  Object.defineProperty(window, '__WIPPY_APP_API__', {
    configurable: true,
    value: { api: { get: vi.fn(), post: vi.fn() }, on: vi.fn(), host: { handleError: vi.fn() }, loadByTagName: vi.fn() },
  })
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' }, getIcon: () => undefined, addIcon: () => {} }))

const service: Provider = {
  provider: 'fixture', title: 'Fixture service', oauth_provider: 'fixture',
  default_scopes: ['openid', 'profile', 'offline'],
  available_scopes: [
    { scope: 'notes.read', name: 'Read notes', preselected: true },
    { scope: 'notes.write', name: 'Change notes' },
    { scope: 'openid', name: 'Your name' },
    { scope: 'profile', name: 'Your name' },
    { scope: 'offline', name: 'Staying signed in' },
  ],
}

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
})

async function render(provider: Provider, reauth?: { componentId: string; scopes?: string[] }) {
  wrapper = mount(ConnectionPicker, {
    props: { providers: [provider], provider: 'fixture', reauth },
    global: { plugins: [PrimeVuePlugin], stubs: { teleport: false } },
  })
  await flushPromises()
  return new DOMWrapper(document.body)
}
const ticked = (w: DOMWrapper<Element>) => w.findAll<HTMLInputElement>('.kx-scope input').map(box => box.element.checked)

it('counts the permissions the person can tick and names the ones always included', async () => {
  const dialog = await render(service)
  expect(dialog.findAll('.kx-scope-nm').map(name => name.text())).toEqual(['Read notes', 'Change notes'])
  expect(ticked(dialog)).toEqual([true, false])
  expect(dialog.get('.kx-scopes-label').text()).toBe('Permissions — 1 selected')
  expect(dialog.get('.kx-scopes-always').text()).toBe('Always included: your name, and staying signed in')
  await dialog.findAll('.kx-scope input')[1].setValue(true)
  expect(dialog.get('.kx-scopes-label').text()).toBe('Permissions — 2 selected')
})

it('names every permission of a service that offers no choice', async () => {
  const dialog = await render({ ...service, available_scopes: [{ scope: 'openid', name: 'Read files' }], default_scopes: ['openid'] })
  expect(dialog.find('.kx-scope').exists()).toBe(false)
  expect(dialog.get('.kx-scopes-label').text()).toBe('Permissions')
  expect(dialog.get('.kx-scopes-always').text()).toBe('Always included: read files')
})

it('ticks what the connection already has when it is reconnected', async () => {
  const dialog = await render(service, { componentId: 'mine', scopes: ['openid', 'profile', 'offline', 'notes.write'] })
  expect(ticked(dialog)).toEqual([false, true])
  expect(dialog.get('.kx-scopes-label').text()).toBe('Permissions — 1 selected')
})

it('asks again for every permission the connection has when nothing is changed', async () => {
  vi.stubGlobal('open', vi.fn(() => null))
  vi.mocked(api.get).mockResolvedValue({ data: { connections: [] } } as never)
  vi.mocked(api.post).mockResolvedValue({ data: { success: false, error: 'refused' } } as never)
  const plain = { ...service, available_scopes: service.available_scopes!.map(({ preselected, ...scope }) => scope) }
  const dialog = await render(plain, { componentId: 'mine', scopes: ['openid', 'notes.read', 'notes.write', 'legacy'] })
  await dialog.get('[data-connect]').trigger('click')
  await flushPromises()
  const body = vi.mocked(api.post).mock.calls.at(-1)![1] as { scopes: string[]; component_id: string }
  expect(body.component_id).toBe('mine')
  expect([...body.scopes].sort()).toEqual(['legacy', 'notes.read', 'notes.write', 'offline', 'openid', 'profile'])
  vi.unstubAllGlobals()
})

it('leaves out the included line when a service declares no label for a permission', async () => {
  const dialog = await render({ ...service, default_scopes: ['files:read', 'files:write'],
    available_scopes: [{ scope: 'files:read', name: 'files:read' }, { scope: 'files:write' }] })
  expect(dialog.find('.kx-scopes-always').exists()).toBe(false)
  expect(dialog.find('.kx-scopes-label').exists()).toBe(false)
})

it('returns from the chosen service to the list of apps, except on reconnect', async () => {
  const dialog = await render(service)
  expect(dialog.get('.kx-2p').classes()).toContain('picked')
  await dialog.get('.kx-2p-back').trigger('click')
  expect(dialog.get('.kx-2p').classes()).not.toContain('picked')
  expect(dialog.find('.kx-scope').exists()).toBe(false)
  wrapper!.unmount()
  expect((await render(service, { componentId: 'mine' })).find('.kx-2p-back').exists()).toBe(false)
})

it('shows a refusal as text below the scrolling form', async () => {
  vi.stubGlobal('open', vi.fn(() => null))
  vi.mocked(api.get).mockResolvedValue({ data: { connections: [] } } as never)
  vi.mocked(api.post).mockResolvedValue({ data: { success: false, error: '<img src=x>' } } as never)
  const dialog = await render(service)
  await dialog.get('[data-connect]').trigger('click')
  await flushPromises()
  expect(dialog.get('.kx-2p-r-state .kx-err').text()).toBe('<img src=x>')
  expect(dialog.find('.kx-err img').exists()).toBe(false)
  expect(dialog.find('.kx-2p-r-body .kx-err').exists()).toBe(false)
  vi.unstubAllGlobals()
})
