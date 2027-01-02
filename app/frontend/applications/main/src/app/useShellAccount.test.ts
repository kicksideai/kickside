// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { useShellAccount } from './useShellAccount'

function setup(post: () => Promise<unknown>, loadByTagName: (tag: string) => Promise<void> = vi.fn(async () => {}), mayLeave = async () => true) {
  const order: string[] = []
  const api = {
    get: vi.fn(async () => ({ data: { success: true, user: { id: 'u1', email: 'a@b.com', full_name: 'A B' } } })),
    post: vi.fn(async (...args: unknown[]) => { order.push('post'); return post.apply(null, args as []) }),
  }
  const host = {
    logout: vi.fn(() => { order.push('host.logout') }),
    toast: vi.fn(),
    handleError: vi.fn(),
  }
  const instance = { loadByTagName }
  const navigate = vi.fn()
  const account = useShellAccount(api as never, host as never, instance as never, navigate, mayLeave)
  return { account, api, host, instance, navigate, order }
}

describe('Sign out', () => {
  it('revokes the session on the server before the host drops local state', async () => {
    const { account, api, host, order } = setup(async () => ({ data: { success: true } }))
    await account.logout()
    expect(api.post).toHaveBeenCalledWith('/api/v1/user/logout')
    expect(order).toEqual(['post', 'host.logout'])
    expect(host.toast).not.toHaveBeenCalled()
  })

  it('keeps the session when the person keeps a draft', async () => {
    const { account, order } = setup(async () => ({ data: { success: true } }), undefined, async () => false)
    await account.logout()
    expect(order).toEqual([])
  })

  it('tells the person and still signs out locally when revocation fails', async () => {
    const { account, host, order } = setup(async () => { throw { response: { status: 500 } } })
    await account.logout()
    expect(order).toEqual(['post', 'host.logout'])
    expect(host.toast).toHaveBeenCalledTimes(1)
    expect(host.toast.mock.calls[0][0]).toMatchObject({ severity: 'warn' })
  })

  it('signs out quietly when the session is already refused', async () => {
    const { account, host, order } = setup(async () => { throw { response: { status: 401 } } })
    await account.logout()
    expect(order).toEqual(['post', 'host.logout'])
    expect(host.toast).not.toHaveBeenCalled()
  })
})

describe('Account menu', () => {
  const popup = (key: string, component_tag: string) => ({ key, label: key, icon: 'tabler:link', order: 40, component_tag })
  const tab = (key: string, component_tag: string) => ({ ...popup(key, component_tag), render: 'component' })
  const LINKS = 'kickside-identity-links'
  const TRANSFER = 'kickside-transfer'
  const withTab = (key: string, component_tag: string) => ({ ...popup(key, component_tag), tab: true })
  const both = [withTab('linked-accounts', LINKS), withTab('export-import', TRANSFER)]

  async function menu(answer: object) {
    const context = setup(async () => ({}))
    context.api.get.mockResolvedValue({ data: { success: true, ...answer } } as never)
    void context.account.loadAccountItems()
    await context.account.openProfile()
    return {
      entries: context.account.accountItems.value.map(item => item.key),
      page: context.navigate.mock.calls.length === 1 && context.navigate.mock.calls[0][0] === '/profile',
      popup: context.account.profileWcOpen.value,
    }
  }

  it.each([
    {
      name: 'every module has a tab',
      answer: { items: both, tabs: [tab('details', 'kickside-profile'), tab('linked-accounts', LINKS), tab('export-import', TRANSFER)] },
      entries: [], page: true,
    },
    {
      name: 'a module only has a popup',
      answer: { items: [both[0], popup('export-import', TRANSFER)], tabs: [tab('details', 'kickside-profile'), tab('linked-accounts', LINKS)] },
      entries: ['export-import'], page: true,
    },
    {
      name: 'a popup of another module has the key of a tab',
      answer: { items: [popup('details', 'other-details')], tabs: [tab('details', 'kickside-profile')] },
      entries: ['details'], page: true,
    },
    {
      name: 'the users module has no Details tab',
      answer: { items: both, tabs: [tab('linked-accounts', LINKS), tab('export-import', TRANSFER)] },
      entries: ['linked-accounts', 'export-import'], page: false,
    },
    { name: 'the answer has no tabs', answer: { items: both }, entries: ['linked-accounts', 'export-import'], page: false },
  ])('is right when $name', async ({ answer, entries, page }) => {
    expect(await menu(answer)).toEqual({ entries, page, popup: !page })
  })

  it('keeps the menu and the tabs when a later read fails', async () => {
    const { account, api } = setup(async () => ({}))
    api.get.mockRejectedValueOnce(new Error('offline'))
    await account.loadAccountItems()
    expect(account.accountTabs.value).toBeNull()
    expect(account.accountError.value).toBe('Profile sections could not be loaded.')

    api.get.mockResolvedValueOnce({ data: { success: true, items: both, tabs: [tab('details', 'kickside-profile')] } } as never)
    await account.loadAccountItems()
    api.get.mockRejectedValueOnce(new Error('offline'))
    await account.loadAccountItems()
    expect(account.accountError.value).toBe('')
    expect(account.accountTabs.value).toHaveLength(1)
    expect(account.accountItems.value).toEqual([])
    expect(account.accountTabs.value?.[0].key).toBe('details')
  })
})

describe('Account component modal', () => {
  it('ignores a stale out-of-order modal load when a newer modal opens first', async () => {
    const resolvers: Record<string, () => void> = {}
    const loadByTagName = vi.fn((tag: string) => new Promise<void>((resolve) => { resolvers[tag] = resolve }))
    const { account } = setup(async () => ({}), loadByTagName)
    const hostEl = document.createElement('div')
    account.profileWcHost.value = hostEl

    const first = account.openComponentModal('kickside-first-modal')
    const second = account.openComponentModal('kickside-second-modal')
    await Promise.resolve()
    await Promise.resolve()

    resolvers['kickside-second-modal']?.()
    await second
    expect(hostEl.children.length).toBe(1)
    expect(hostEl.firstElementChild?.tagName.toLowerCase()).toBe('kickside-second-modal')

    resolvers['kickside-first-modal']?.()
    await first
    expect(hostEl.children.length).toBe(1)
    expect(hostEl.firstElementChild?.tagName.toLowerCase()).toBe('kickside-second-modal')
  })

  it('does not mount or throw when closed before loadByTagName resolves, and removes listeners on close', async () => {
    let resolveLoad: (() => void) | undefined
    const loadByTagName = vi.fn(() => new Promise<void>((resolve) => { resolveLoad = resolve }))
    const { account, api } = setup(async () => ({}), loadByTagName)
    const hostEl = document.createElement('div')
    account.profileWcHost.value = hostEl

    const pending = account.openComponentModal('kickside-profile')
    await Promise.resolve()
    await Promise.resolve()
    account.closeProfile()
    account.profileWcHost.value = null
    resolveLoad?.()
    await pending
    expect(hostEl.children.length).toBe(0)
    expect(account.profileWcOpen.value).toBe(false)

    // Mount cleanly, then close and confirm event listeners are removed
    loadByTagName.mockResolvedValueOnce(undefined)
    account.profileWcHost.value = hostEl
    await account.openComponentModal('kickside-profile')
    const mounted = hostEl.firstElementChild!
    account.closeProfile()
    api.get.mockClear()
    mounted.dispatchEvent(new Event('updated'))
    expect(api.get).not.toHaveBeenCalled()
  })
})
