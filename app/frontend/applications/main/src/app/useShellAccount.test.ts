// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { useShellAccount } from './useShellAccount'

function setup(post: () => Promise<unknown>) {
  const order: string[] = []
  const api = {
    get: vi.fn(),
    post: vi.fn(async (...args: unknown[]) => { order.push('post'); return post.apply(null, args as []) }),
  }
  const host = {
    logout: vi.fn(() => { order.push('host.logout') }),
    toast: vi.fn(),
    handleError: vi.fn(),
  }
  const account = useShellAccount(api as never, host as never, {} as never)
  return { account, api, host, order }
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
