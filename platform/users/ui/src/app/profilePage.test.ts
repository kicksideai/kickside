// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type DOMWrapper } from '@vue/test-utils'

const mocks = vi.hoisted(() => ({
  get: vi.fn(), put: vi.fn(), emit: vi.fn(), confirm: vi.fn(), logout: vi.fn(), toast: vi.fn(), handleError: vi.fn(),
  props: { basePath: '/profile/details' as string | undefined, route: '' },
  refresh: undefined as (() => Promise<void>) | undefined,
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: mocks.get, put: mocks.put },
  host: { toast: mocks.toast, confirm: mocks.confirm, logout: mocks.logout, handleError: mocks.handleError },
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

interface Card {
  field: (label: string) => Omit<DOMWrapper<Element>, 'exists'>
  value: (label: string) => string
  labels: () => string[]
  button: Omit<DOMWrapper<Element>, 'exists'>
  error: () => string
  type: (current: string, next: string) => Promise<void>
  submit: () => Promise<void>
}

async function render() {
  const page = mount(Profile, { attachTo: document.body })
  await flushPromises()
  const card = (title: string): Card => {
    const form = page.findAll('form').find(item => item.get('h2').text() === title)!
    return {
      field: (label: string) => form.get(`#${CSS.escape(form.findAll('label').find(item => item.text() === label)!.attributes('for')!)}`),
      labels: () => form.findAll('label').map(item => item.text()),
      button: form.get('button[type=submit]'),
      error: () => form.get('[role=alert]').text(),
      value: (label: string) => (card(title).field(label).element as HTMLInputElement).value,
      type: async (current: string, next: string) => {
        await card(title).field('Current password').setValue(current)
        await card(title).field('New password').setValue(next)
        await card(title).field('Confirm password').setValue(next)
      },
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

  it.each([
    ['Escape', () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))],
    ['the header button', () => document.querySelector<HTMLElement>('.p-dialog-close-button')!.click()],
    ['Close', () => [...document.querySelectorAll('button')].find(item => item.textContent!.trim() === 'Close')!.click()],
  ])('opens a dialog without an address and tells the host once that %s closes it', async (_name, dismiss) => {
    mocks.props = { basePath: undefined, route: '' }
    const popup = mount(Profile, { attachTo: document.body })
    await flushPromises()
    expect(document.querySelector('[role=dialog]')).not.toBeNull()
    expect(popup.find('form').exists()).toBe(false)
    dismiss()
    await flushPromises()
    expect(emitted('close')).toHaveLength(1)
  })

  it('keeps the popup form open for what is typed while a save is on its way', async () => {
    mocks.props = { basePath: undefined, route: '' }
    let answer!: (value: object) => void
    mocks.put.mockReturnValue(new Promise(resolve => { answer = resolve }))
    mount(Profile, { attachTo: document.body })
    await flushPromises()
    const press = async (label: string) => {
      [...document.querySelectorAll('button')].find(item => item.textContent!.trim() === label)!.click()
      await flushPromises()
    }
    const name = () => document.querySelector<HTMLInputElement>('.kxp-form input[type=text]')
    const type = (value: string) => { name()!.value = value; name()!.dispatchEvent(new Event('input')) }
    await press('Edit profile')
    type('Ann L')
    await press('Save changes')
    type('Ann Lee')
    answer({ data: { success: true } })
    await flushPromises()
    expect(name()?.value).toBe('Ann Lee')
    await press('Save changes')
    expect(mocks.put).toHaveBeenLastCalledWith('/api/v1/user/me', { full_name: 'Ann Lee' })
    expect(name()).toBeNull()
  })

  it('takes no typing in the popup while a password change ends the session', async () => {
    mocks.props = { basePath: undefined, route: '' }
    mocks.put.mockReturnValue(new Promise(() => {}))
    mount(Profile, { attachTo: document.body })
    await flushPromises()
    const press = async (label: string) => {
      [...document.querySelectorAll('button')].find(item => item.textContent!.trim() === label)!.click()
      await flushPromises()
    }
    await press('Edit profile')
    const fields = [...document.querySelectorAll<HTMLInputElement>('.kxp-form input:not([type=email])')]
    for (const field of fields.slice(1)) { field.value = 'new secret'; field.dispatchEvent(new Event('input')) }
    expect(fields.map(field => field.readOnly)).toEqual([false, false, false, false])
    await press('Save changes')
    expect(mocks.put).toHaveBeenCalledOnce()
    expect(fields.map(field => field.readOnly)).toEqual([true, true, true, true])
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
    const draftAtSignOut: unknown[] = []
    mocks.logout.mockImplementation(() => { draftAtSignOut.push(emitted('dirty-change').at(-1)) })
    const { password } = await render()
    await password.field('Current password').setValue('old secret')
    await password.field('New password').setValue('new secret')
    expect(password.button.attributes('disabled')).toBeDefined()
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(mocks.confirm).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ message: expect.not.stringContaining('name') }))
    expect(mocks.put).toHaveBeenCalledExactlyOnceWith('/api/v1/user/me', { password: 'new secret', current_password: 'old secret' })
    expect(draftAtSignOut).toEqual([{ dirty: false }])
    expect(password.error()).toBe('')
    expect(emitted('updated')).toEqual([])
  })

  it('saves an unsaved name with the password', async () => {
    mocks.put.mockResolvedValue({ data: { success: true, reauthentication_required: true } })
    const { details, password } = await render()
    await details.field('Full name').setValue(' Ann Lee ')
    await password.type('old secret', 'new secret')
    await password.submit()
    expect(mocks.confirm).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ message: expect.stringContaining('Your new name is saved too.') }))
    expect(mocks.put).toHaveBeenCalledExactlyOnceWith('/api/v1/user/me', { full_name: 'Ann Lee', password: 'new secret', current_password: 'old secret' })
    expect(mocks.logout).toHaveBeenCalledOnce()
  })

  it('sends no password while the name is empty and says so', async () => {
    const { details, password } = await render()
    await details.field('Full name').setValue(' ')
    await password.type('old secret', 'new secret')
    await password.submit()
    expect(password.error()).toBe('Name cannot be empty.')
    expect(details.field('Full name').attributes('aria-invalid')).toBe('true')
    expect(mocks.confirm).not.toHaveBeenCalled()
    expect(mocks.put).not.toHaveBeenCalled()
    expect(password.value('New password')).toBe('new secret')
  })

  it('keeps the name and the password after a refused change', async () => {
    mocks.put.mockRejectedValue({ response: { status: 400, data: { error: 'current password is incorrect' } } })
    const { details, password } = await render()
    await details.field('Full name').setValue('Ann Lee')
    await password.type('wrong', 'new secret')
    await password.submit()
    expect(details.value('Full name')).toBe('Ann Lee')
    expect(password.value('New password')).toBe('new secret')
    expect(emitted('dirty-change')).toEqual([{ dirty: true }])
    expect(password.field('New password').attributes('readonly')).toBeUndefined()
  })

  it('keeps what is typed while a save is on its way', async () => {
    let answer!: (value: object) => void
    mocks.put.mockReturnValue(new Promise(resolve => { answer = resolve }))
    const { details } = await render()
    await details.field('Full name').setValue('Ann L')
    await details.submit()
    await details.field('Full name').setValue('Ann Lee')
    answer({ data: { success: true } })
    await flushPromises()
    expect(details.value('Full name')).toBe('Ann Lee')
    expect(details.button.attributes('disabled')).toBeUndefined()
    expect(emitted('updated')).toEqual([{ full_name: 'Ann L' }])
    expect(emitted('dirty-change')).toEqual([{ dirty: true }])
  })

  it('takes no typing while a password change ends the session', async () => {
    mocks.put.mockReturnValue(new Promise(() => {}))
    const { details, password } = await render()
    await password.type('old secret', 'new secret')
    await password.submit()
    expect(details.field('Full name').attributes('readonly')).toBeDefined()
    expect(password.field('New password').attributes('readonly')).toBeDefined()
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

  it.each([400, 401])('says in the password card what is wrong with it (status %i)', async (status) => {
    const { details, password } = await render()
    await password.field('Current password').setValue('old secret')
    await password.field('New password').setValue('new secret')
    await password.field('Confirm password').setValue('other')
    await password.submit()
    expect(password.error()).toBe('Passwords do not match.')
    mocks.put.mockRejectedValue({ response: { status, data: { error: 'current password is incorrect' } } })
    await password.field('Confirm password').setValue('new secret')
    await password.submit()
    expect(password.error()).toBe('Current password is incorrect.')
    expect(mocks.handleError).not.toHaveBeenCalled()
    expect(mocks.logout).not.toHaveBeenCalled()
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
