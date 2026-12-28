// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { useShellAccount } from './useShellAccount'

function setup(post: () => Promise<unknown>, loadByTagName: (tag: string) => Promise<void> = vi.fn(async () => {})) {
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
  const account = useShellAccount(api as never, host as never, instance as never)
  return { account, api, host, instance, order }
}

describe('Sign out', () => {
  it('revokes the session on the server before the host drops local state', async () => {
    const { account, api, host, order } = setup(async () => ({ data: { success: true } }))
    await account.logout()
    expect(api.post).toHaveBeenCalledWith('/api/v1/user/logout')
    expect(order).toEqual(['post', 'host.logout'])
    expect(host.toast).not.toHaveBeenCalled()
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
