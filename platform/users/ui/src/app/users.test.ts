// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import { api, host } from '@wippy-fe/proxy'
import Users from './users.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), delete: vi.fn(), put: vi.fn() },
  host: { confirm: vi.fn() },
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useHostVisibilityRefresh: onMounted }
})

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  vi.restoreAllMocks()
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

const administrator = {
  ...user,
  user_id: 'sam',
  full_name: 'Sam Admin',
  email: 'sam@example.test',
  security_groups: ['host:administrators'],
}
const scopes = [
  { id: 'host:administrators', label: 'Administrators' },
  { id: 'host:members', label: 'Members' },
]

async function mountWith(canManageAdministrators: boolean) {
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes')
      ? { success: true, scopes, administrator_role: 'host:administrators', can_manage_administrators: canManageAdministrators }
      : { success: true, users: [administrator, { ...user, security_groups: ['host:members'] }] },
  }) as Awaited<ReturnType<typeof api.get>>)
  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue]} })
  await flushPromises()
  return view
}

it('shows administrator accounts without edit or delete actions to a user manager', async () => {
  const view = await mountWith(false)
  const rows = view.findAll('tbody tr')
  const adminRow = rows.find(row => row.text().includes('Sam Admin'))!
  const ordinaryRow = rows.find(row => row.text().includes('Riley Chen'))!
  expect(adminRow.text()).toContain('Administrators')
  expect(adminRow.text()).toContain('Admins only')
  expect(adminRow.get('[role="note"]').attributes('title')).toBe('Only an administrator can change this')
  expect(adminRow.findAll('button')).toHaveLength(0)
  expect(ordinaryRow.find('button[aria-label="Edit Riley Chen"]').exists()).toBe(true)
  expect(ordinaryRow.find('button[aria-label="Delete Riley Chen"]').exists()).toBe(true)
  expect(ordinaryRow.find('[role="note"]').exists()).toBe(false)
})

it('keeps every action for an administrator', async () => {
  const view = await mountWith(true)
  const adminRow = view.findAll('tbody tr').find(row => row.text().includes('Sam Admin'))!
  expect(adminRow.find('button[aria-label="Edit Sam Admin"]').exists()).toBe(true)
  expect(adminRow.find('button[aria-label="Delete Sam Admin"]').exists()).toBe(true)
  expect(adminRow.find('[role="note"]').exists()).toBe(false)
})

it.each([
  { manages: false, disabled: true },
  { manages: true, disabled: false },
])('offers the administrator role only to an administrator (manages $manages)', async ({ manages, disabled }) => {
  const view = await mountWith(manages)
  await view.get('button[aria-label="Edit Riley Chen"]').trigger('click')
  await flushPromises()
  const boxes = Array.from(document.body.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'))
  const roleBox = boxes.find(box => box.value === 'host:administrators')!
  const memberBox = boxes.find(box => box.value === 'host:members')!
  expect(roleBox.disabled).toBe(disabled)
  expect(memberBox.disabled).toBe(false)
})

it('shows two roles and a +N chip listing the rest, the administrator role first', async () => {
  const many = { ...user, user_id: 'kim', full_name: 'Kim Many', security_groups: ['host:members', 'r3', 'r4', 'host:administrators', 'r5', 'r6'] }
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes')
      ? { success: true, scopes: [...scopes, ...['r3', 'r4', 'r5', 'r6'].map(id => ({ id, label: `Role ${id}` }))],
        administrator_role: 'host:administrators', can_manage_administrators: true }
      : { success: true, users: [many] },
  }) as Awaited<ReturnType<typeof api.get>>)
  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue] } })
  await flushPromises()
  const cell = view.findAll('tbody td')[2]
  const chips = cell.findAll('.p-tag')
  expect(chips.map(chip => chip.text())).toEqual(['Administrators', 'Members', '+4'])
  expect(chips[2].attributes('title')).toBe('Role r3, Role r4, Role r5, Role r6')
})

it('shows the server reason when a save is refused', async () => {
  const view = await mountWith(true)
  const reason = 'The last active administrator cannot be removed, deactivated or deleted'
  vi.mocked(api.put).mockRejectedValue(Object.assign(new Error('Request failed with status code 403'), {
    response: { status: 403, data: { success: false, error: reason } },
  }))
  await view.get('button[aria-label="Edit Sam Admin"]').trigger('click')
  await flushPromises()
  const save = Array.from(document.body.querySelectorAll<HTMLButtonElement>('button'))
    .find(button => /^save/i.test(button.textContent?.trim() ?? ''))!
  save.click()
  await flushPromises()
  const alert = document.body.querySelector('[role="alert"].inline')
  expect(alert?.textContent).toBe(reason)
})

// happy-dom lays nothing out: every element reports more text than it has room for.
function cutEverything() {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
}

it('gives a cut account name and e-mail their full text as a tooltip', async () => {
  cutEverything()
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes') ? { success: true, scopes: [] } : { success: true, users: [user] },
  }) as Awaited<ReturnType<typeof api.get>>)
  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue], stubs: { Dialog: true } } })
  await flushPromises()
  expect(view.get('.ku-name').attributes('title')).toBe('Riley Chen')
  expect(view.get('.ku-email').attributes('title')).toBe('riley@example.test')
})

it('percent-encodes user ids on PUT and DELETE requests', async () => {
  const encodedUser = { ...user, user_id: 'ns:id/a?b#c', full_name: 'Encoded User' }
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes')
      ? { success: true, scopes: [] }
      : { success: true, users: [encodedUser] },
  }) as Awaited<ReturnType<typeof api.get>>)
  vi.mocked(api.put).mockResolvedValueOnce({ data: { success: true } } as Awaited<ReturnType<typeof api.put>>)
  vi.mocked(api.delete).mockResolvedValueOnce({ data: { success: true } } as Awaited<ReturnType<typeof api.delete>>)
  vi.mocked(host.confirm).mockResolvedValue(true)

  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue] } })
  await flushPromises()

  await view.get('button[aria-label="Edit Encoded User"]').trigger('click')
  await flushPromises()
  const save = Array.from(document.body.querySelectorAll<HTMLButtonElement>('button'))
    .find(button => /^save/i.test(button.textContent?.trim() ?? ''))!
  save.click()
  await flushPromises()
  expect(api.put).toHaveBeenCalledWith('/api/v1/users/ns%3Aid%2Fa%3Fb%23c', expect.any(Object))

  await view.get('button[aria-label="Delete Encoded User"]').trigger('click')
  await flushPromises()
  expect(api.delete).toHaveBeenCalledWith('/api/v1/users/ns%3Aid%2Fa%3Fb%23c')
})

it.each([
  { change: 'only the name', toggled: [], groups: undefined },
  { change: 'a role that is taken away and given back', toggled: ['host:members', 'host:members'], groups: undefined },
  { change: 'a role that is taken away', toggled: ['host:members'], groups: ['host:administrators'] },
  { change: 'a role that is added', toggled: ['host:auditors'], groups: ['host:members', 'host:administrators', 'host:auditors'] },
])('sends the roles of an account only when they differ: $change', async ({ toggled, groups }) => {
  const account = { ...user, security_groups: ['host:members', 'host:administrators'] }
  vi.mocked(api.get).mockImplementation(async (url: string) => ({
    data: url.endsWith('/assignable-scopes')
      ? { success: true, scopes: [...scopes, { id: 'host:auditors', label: 'Auditors' }] }
      : { success: true, users: [account] },
  }) as Awaited<ReturnType<typeof api.get>>)
  vi.mocked(api.put).mockResolvedValueOnce({ data: { success: true } } as Awaited<ReturnType<typeof api.put>>)
  const view = wrapper = mount(Users, { global: { plugins: [PrimeVue] } })
  await flushPromises()
  await view.get('button[aria-label="Edit Riley Chen"]').trigger('click')
  await flushPromises()

  const name = document.body.querySelector<HTMLInputElement>('#account-name')!
  name.value = 'Riley Stone'
  name.dispatchEvent(new Event('input'))
  for (const id of toggled) {
    Array.from(document.body.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).find(box => box.value === id)!.click()
    await flushPromises()
  }
  Array.from(document.body.querySelectorAll<HTMLButtonElement>('button'))
    .find(button => /^save/i.test(button.textContent?.trim() ?? ''))!.click()
  await flushPromises()

  const fields = { email: 'riley@example.test', full_name: 'Riley Stone', status: 'active' }
  expect(vi.mocked(api.put).mock.calls).toEqual([['/api/v1/users/riley', groups ? { ...fields, groups } : fields]])
})
