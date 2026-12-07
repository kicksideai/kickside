// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import { api, host } from '@wippy-fe/proxy'
import Users from './users.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), delete: vi.fn() },
  host: { confirm: vi.fn() },
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useHostVisibilityRefresh: onMounted }
})

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  vi.resetAllMocks()
})

const user = {
  user_id: 'riley',
  email: 'riley@example.test',
  full_name: 'Riley Chen',
  status: 'active',
  security_groups: [],
  created_at: '2026-12-07T00:00:00Z',
}

it.each([
  { name: 'deleted user', retained: false },
  { name: 'disabled bot', retained: true },
])('refreshes after a $name while lifecycle cleanup is pending', async ({ retained }) => {
  const account = { ...user, ...(retained ? { bot_account: true } : {}) }
  const other = { ...account, user_id: 'jordan', full_name: 'Jordan Fox', email: 'jordan@example.test' }
  let accepted = false
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes')
      ? { success: true, scopes: [] }
      : { success: true, users: [{ ...account, status: accepted ? 'inactive' : 'active' }, other] },
  }) as Awaited<ReturnType<typeof api.get>>)
  vi.mocked(api.delete).mockImplementation(async () => {
    accepted = true
    return {
      data: { success: true, result: { user_id: account.user_id, deletion_queued: !retained, retained } },
    } as Awaited<ReturnType<typeof api.delete>>
  })
  vi.mocked(host.confirm).mockResolvedValue(true)

  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue], stubs: { Dialog: true } } })
  await flushPromises()
  if (retained) {
    await view.get('button[aria-controls="users-bots"]').trigger('click')
    await flushPromises()
  }

  const action = retained ? 'Disable' : 'Delete'
  await view.get(`button[aria-label="${action} Riley Chen"]`).trigger('click')
  await flushPromises()
  expect(api.delete).toHaveBeenCalledExactlyOnceWith('/api/v1/users/riley')
  expect(view.text()).toContain('Jordan Fox')
  if (retained) {
    expect(view.findAll('tr').find(row => row.text().includes('Riley Chen'))?.text()).toContain('inactive')
  } else {
    expect(view.text()).not.toContain('Riley Chen')
  }
})
