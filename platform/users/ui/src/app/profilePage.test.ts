// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const mocks = vi.hoisted(() => ({
  get: vi.fn(), put: vi.fn(), emit: vi.fn(), confirm: vi.fn(), logout: vi.fn(), toast: vi.fn(),
  props: { basePath: '/profile/details' as string | undefined, route: '' },
  refresh: undefined as (() => Promise<void>) | undefined,
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: mocks.get, put: mocks.put },
  host: { toast: mocks.toast, confirm: mocks.confirm, logout: mocks.logout, handleError: vi.fn() },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: mocks.props }),
  useEvents: () => mocks.emit,
  useHostVisibilityRefresh: (task: () => Promise<void>) => { mocks.refresh = task; void task() },
}))

import Profile from './profile.vue'

function me(user: object = {}) {
  return { data: { success: true, user: { full_name: 'Ann', email: 'ann@example.com', status: 'active', created_at: '2026-01-05T12:00:00Z', ...user }, security: { is_admin: false, groups: [] } } }
}
const emitted = (name: string) => mocks.emit.mock.calls.filter(call => call[0] === name).map(call => call[1])

async function render() {
  const page = mount(Profile, { attachTo: document.body })
  await flushPromises()
  const card = (title: string) => {
    const form = page.findAll('form').find(item => item.get('h2').text() === title)!
    return {
      field: (label: string) => form.get(`#${CSS.escape(form.findAll('label').find(item => item.text() === label)!.attributes('for')!)}`),
      labels: () => form.findAll('label').map(item => item.text()),
      button: form.get('button[type=submit]'),
      error: () => form.get('[role=alert]').text(),
      submit: async () => { await form.trigger('submit'); await flushPromises() },
    }
  }
  return { page, details: card('Your details'), password: card('Password') }
}

beforeEach(() => {
  vi.clearAllMocks()
  document.body.innerHTML = ''
  mocks.props = { basePath: '/profile/details', route: '' }
  mocks.get.mockResolvedValue(me())
  mocks.put.mockResolvedValue({ data: { success: true } })
  mocks.confirm.mockResolvedValue(true)
})

describe('Profile page', () => {
  it('fills the page without a dialog', async () => {
    const { page } = await render()
    expect(document.querySelector('[role=dialog]')).toBeNull()
    for (const text of ['ann@example.com', 'Member', 'Active', 'January 5, 2026']) expect(page.text()).toContain(text)
  })

  it('opens a dialog without an address and closes it for the host', async () => {
    mocks.props = { basePath: undefined, route: '' }
    const popup = mount(Profile, { attachTo: document.body })
    await flushPromises()
    expect(document.querySelector('[role=dialog]')).not.toBeNull()
    expect(popup.find('form').exists()).toBe(false)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await popup.findComponent({ name: 'Dialog' }).vm.$emit('update:visible', false)
    expect(emitted('close')).toHaveLength(1)
  })

  it('saves only the changed name and announces it', async () => {
    const { details, password } = await render()
    expect(details.button.attributes('disabled')).toBeDefined()
    await password.field('New password').setValue('unfinished')
    await details.field('Full name').setValue(' Ann Lee ')
    await details.submit()
    expect(mocks.put).toHaveBeenCalledExactlyOnceWith('/api/v1/user/me', { full_name: 'Ann Lee' })
    expect(emitted('updated')).toEqual([{ full_name: 'Ann Lee' }])
    expect(details.button.attributes('disabled')).toBeDefined()
    expect((password.field('New password').element as HTMLInputElement).value).toBe('unfinished')
  })

  it('refuses an empty name', async () => {
    const { details } = await render()
    await details.field('Full name').setValue('  ')
    await details.submit()
    expect(details.error()).toBe('Name cannot be empty.')
    expect(mocks.put).not.toHaveBeenCalled()
  })

  it('reports a draft while there is one', async () => {
    const { details } = await render()
    await details.field('Full name').setValue('Bea')
    await details.field('Full name').setValue('Ann')
    expect(emitted('dirty-change')).toEqual([{ dirty: true }, { dirty: false }])
  })

  it('keeps a draft when the person returns to the page', async () => {
    const { page, details } = await render()
    await details.field('Full name').setValue('Bea')
    mocks.get.mockResolvedValue(me({ full_name: 'Ann', status: 'suspended' }))
    await mocks.refresh!()
    await flushPromises()
    expect((details.field('Full name').element as HTMLInputElement).value).toBe('Bea')
    expect(page.text()).toContain('Suspended')
  })

  it('asks, changes the password and signs out once the draft is gone', async () => {
    mocks.put.mockResolvedValue({ data: { success: true, reauthentication_required: true } })
    mocks.logout.mockImplementation(() => { expect(emitted('dirty-change').at(-1)).toEqual({ dirty: false }) })
    const { password } = await render()
    await password.field('Current password').setValue('old secret')
    await password.field('New password').setValue('new secret')
    expect(password.button.attributes('disabled')).toBeDefined()
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(mocks.confirm).toHaveBeenCalledOnce()
    expect(mocks.put).toHaveBeenCalledExactlyOnceWith('/api/v1/user/me', { password: 'new secret', current_password: 'old secret' })
    expect(mocks.logout).toHaveBeenCalledOnce()
    expect(emitted('updated')).toEqual([])
  })

  it('leaves the password alone when the person declines', async () => {
    mocks.confirm.mockResolvedValue(false)
    const { password } = await render()
    await password.field('Current password').setValue('old secret')
    await password.field('New password').setValue('new secret')
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(mocks.put).not.toHaveBeenCalled()
    expect((password.field('New password').element as HTMLInputElement).value).toBe('new secret')
  })

  it('says in the password card what is wrong with it', async () => {
    const { details, password } = await render()
    await password.field('Current password').setValue('old secret')
    await password.field('New password').setValue('new secret')
    await password.field('Confirm password').setValue('other')
    await password.submit()
    expect(password.error()).toBe('Passwords do not match.')
    mocks.put.mockRejectedValue({ response: { status: 403, data: { error: 'current password is incorrect' } } })
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(password.error()).toBe('Current password is incorrect.')
    expect(details.error()).toBe('')
  })

  it('asks for no current password while the platform chose it', async () => {
    mocks.get.mockResolvedValue(me({ current_password_required: false }))
    const { password } = await render()
    expect(password.labels()).toEqual(['New password', 'Confirm password'])
    await password.field('New password').setValue('new secret')
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(mocks.put).toHaveBeenCalledExactlyOnceWith('/api/v1/user/me', { password: 'new secret' })
  })
})
