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
const { connectionLost, gotNoAnswer, watchConnection } = await import('./useConnection')

const NO_ANSWER = { code: 'ERR_NETWORK', message: 'Network Error' }
const BAD_GATEWAY = { code: 'ERR_BAD_RESPONSE', response: { status: 502, data: '<html>502 Bad Gateway</html>' } }
const GATEWAY_TIMEOUT = { code: 'ERR_BAD_RESPONSE', response: { status: 504, data: '<html>504 Gateway Time-out</html>' } }
const UNAVAILABLE = { code: 'ERR_BAD_RESPONSE', response: { status: 503, data: { code: 'installing_modules' } } }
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

  it('treats reverse-proxy 502 and 504 as no answer, but not app-level 503', async () => {
    expect(gotNoAnswer(BAD_GATEWAY)).toBe(true)
    expect(gotNoAnswer(GATEWAY_TIMEOUT)).toBe(true)
    expect(gotNoAnswer(UNAVAILABLE)).toBe(false)
    expect(gotNoAnswer(REFUSED)).toBe(false)
    expect(gotNoAnswer(null)).toBe(false)

    get.mockRejectedValue(BAD_GATEWAY)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(true)
    expect(surfaces.navItems.value).toEqual([inbox])

    get.mockResolvedValue(answer)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(false)

    get.mockRejectedValue(GATEWAY_TIMEOUT)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(true)

    // A 503 from KickSide itself must not flip a healthy shell to disconnected.
    get.mockResolvedValue(answer)
    await surfaces.reloadNav()
    get.mockRejectedValue(UNAVAILABLE)
    await surfaces.reloadNav()
    expect(connectionLost.value).toBe(false)
  })
})
