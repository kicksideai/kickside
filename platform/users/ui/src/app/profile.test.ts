// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { config as vtuConfig } from "@vue/test-utils"
vtuConfig.global.stubs = { ...vtuConfig.global.stubs, teleport: true }
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'

const get = vi.fn()
const put = vi.fn()
const emit = vi.fn()
const toast = vi.fn()
const confirm = vi.fn()
const logout = vi.fn()
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (...a: any[]) => get(...a), put: (...a: any[]) => put(...a) },
  host: {
    toast: (...a: any[]) => toast(...a),
    confirm: (...a: any[]) => confirm(...a),
    logout: (...a: any[]) => logout(...a),
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: { config: {} } }),
  useEvents: () => (...a: any[]) => emit(...a),
}))

import Profile from './profile.vue'

const stubs = { Icon: true }

function meWith(status: string) {
  return { data: { success: true, user: { full_name: 'Ann', email: 'ann@x.io', status, created_at: null }, security: { is_admin: false, groups: [] } } }
}

function button(w: VueWrapper, text: string) {
  return w.findAll('button').find(b => b.text().includes(text))!
}

async function edit(values: { name?: string; password?: string }) {
  get.mockResolvedValue(meWith('active'))
  const w = mount(Profile, { global: { stubs } })
  await flushPromises()
  await button(w, 'Edit profile').trigger('click')
  if (values.name) await w.get('input[type="text"]').setValue(values.name)
  if (values.password) {
    await w.get('input[autocomplete="current-password"]').setValue('old-password')
    for (const field of w.findAll('input[autocomplete="new-password"]')) await field.setValue(values.password)
  }
  await button(w, 'Save changes').trigger('click')
  await flushPromises()
  return w
}

const events = () => emit.mock.calls.map(call => call[0])

describe('profile.vue', () => {
  beforeEach(() => { for (const mock of [get, put, emit, toast, confirm, logout]) mock.mockReset() })

  it('signs out after a password change without asking listeners to refresh an ended session', async () => {
    confirm.mockResolvedValue(true)
    put.mockResolvedValue({ data: { success: true, reauthentication_required: true } })

    const w = await edit({ name: 'Anna', password: 'new-password' })

    expect(put).toHaveBeenCalledWith('/api/v1/user/me', { full_name: 'Anna', password: 'new-password', current_password: 'old-password' })
    expect(toast).toHaveBeenCalledTimes(1)
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ severity: 'success', summary: 'Password changed' }))
    expect(logout).toHaveBeenCalledTimes(1)
    expect(events()).toEqual(['load'])
    expect(get).toHaveBeenCalledTimes(1)
    w.unmount()
  })

  it('announces a changed name and keeps the session', async () => {
    put.mockResolvedValue({ data: { success: true } })

    const w = await edit({ name: 'Anna' })

    expect(emit).toHaveBeenCalledWith('updated', { full_name: 'Anna' })
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ severity: 'success', summary: 'Profile updated' }))
    expect(logout).not.toHaveBeenCalled()
    w.unmount()
  })

  it('renders a human status label, not the raw enum', async () => {
    get.mockImplementation(() => Promise.resolve(meWith('suspended')))
    const w = mount(Profile, { global: { stubs } })
    await flushPromises()
    const status = w.find('.kxp-cap')
    expect(status.exists()).toBe(true)
    expect(status.text()).toBe('Suspended')
    expect(w.html()).not.toContain('>suspended<')
    w.unmount()
  })

  it('maps each account status enum value to a label', async () => {
    for (const [raw, label] of [['active', 'Active'], ['inactive', 'Inactive'], ['pending', 'Pending']]) {
      get.mockImplementation(() => Promise.resolve(meWith(raw)))
      const w = mount(Profile, { global: { stubs } })
      await flushPromises()
      expect(w.find('.kxp-cap').text()).toBe(label)
      w.unmount()
    }
  })
})
