// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const get = vi.fn()
let failed: (cause: unknown) => Promise<never>
const eject = vi.fn()
const api = {
  get, post: vi.fn(),
  interceptors: { response: { use: (_: unknown, onFailure: typeof failed) => { failed = onFailure; return 7 }, eject } },
}
vi.mock('./useWippy', () => ({ useApi: () => api }))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: () => () => {} }))

const { useSurfaces } = await import('./useSurfaces')
const { connectionLost, watchConnection } = await import('./useConnection')

const NO_ANSWER = { code: 'ERR_NETWORK', message: 'Network Error' }
const REFUSED = { code: 'ERR_BAD_RESPONSE', response: { status: 500, data: {} } }
const inbox = { id: 'inbox', path: '/inbox', label: 'Inbox' }
const answer = { data: { success: true, items: [inbox], categories: [{ id: 'main', items: [inbox] }] } }

describe('the shell when KickSide stops', () => {
  const surfaces = useSurfaces()

  beforeEach(async () => {
    get.mockReset().mockResolvedValue(answer)
    await surfaces.reloadNav()
  })

  it('says so when the navigation gets no answer, and keeps the menu', async () => {
    get.mockRejectedValue(NO_ANSWER)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(true)
    expect(surfaces.navItems.value).toEqual([inbox])
    expect(surfaces.error.value).toBeNull()

    get.mockResolvedValue(answer)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(false)
  })

  it('keeps the menu, and says nothing about the connection, when the answer is an error', async () => {
    get.mockRejectedValue(REFUSED)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(false)
    expect(surfaces.navItems.value).toEqual([inbox])
  })

  it('stays disconnected while a starting KickSide answers errors', async () => {
    get.mockRejectedValue(NO_ANSWER)
    await surfaces.reloadNav()
    get.mockRejectedValue(REFUSED)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(true)
  })

  it('asks once more through the navigation when any other request gets no answer', async () => {
    const check = vi.fn()
    const stop = watchConnection(api as never, check)
    await expect(failed(REFUSED)).rejects.toBe(REFUSED)
    expect(check).not.toHaveBeenCalled()
    await expect(failed(NO_ANSWER)).rejects.toBe(NO_ANSWER)
    expect(check).toHaveBeenCalledTimes(1)

    get.mockRejectedValue(NO_ANSWER)
    await surfaces.reloadNav()
    await expect(failed(NO_ANSWER)).rejects.toBe(NO_ANSWER)
    expect(check).toHaveBeenCalledTimes(1)
    stop()
    expect(eject).toHaveBeenCalledWith(7)
  })
})
