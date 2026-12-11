// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
// @ts-expect-error The shared helper is plain JavaScript served as-is.
import { TOKEN_KEY, clearToken, readToken, setInitialPassword, storeToken } from '../../public/password-setup.js'

function reply(status: number, body: unknown) {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response
}

function storage() {
  const values = new Map<string, string>()
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value) },
    removeItem: (key: string) => { values.delete(key) },
  }
}

describe('setInitialPassword', () => {
  it('saves the password with the handoff session and stores the new session', async () => {
    const store = storage()
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(reply(200, { success: true }))
      .mockResolvedValueOnce(reply(200, { success: true, token: 'fresh' }))
    const result = await setInitialPassword({ token: 'handoff', email: 'owner@example.com', password: 'secret-pass' }, { fetchImpl, storage: store })
    expect(result).toEqual({ ok: true, token: 'fresh' })
    expect(fetchImpl.mock.calls[0][0]).toBe('/api/v1/user/me')
    expect(fetchImpl.mock.calls[0][1].method).toBe('PUT')
    expect(fetchImpl.mock.calls[0][1].headers.Authorization).toBe('Bearer handoff')
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body)).toEqual({ password: 'secret-pass' })
    expect(fetchImpl.mock.calls[1][0]).toBe('/api/public/user/token')
    expect(JSON.parse(fetchImpl.mock.calls[1][1].body)).toEqual({ email: 'owner@example.com', password: 'secret-pass' })
    expect(JSON.parse(store.values.get(TOKEN_KEY)!)).toEqual({ token: 'fresh' })
  })

  it('reports a refused password and keeps the handoff session', async () => {
    const store = storage()
    store.setItem(TOKEN_KEY, JSON.stringify({ token: 'handoff' }))
    const fetchImpl = vi.fn().mockResolvedValueOnce(reply(400, { success: false, error: 'Password too short' }))
    const result = await setInitialPassword({ token: 'handoff', email: 'owner@example.com', password: 'x' }, { fetchImpl, storage: store })
    expect(result).toEqual({ ok: false, error: 'Password too short' })
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    expect(JSON.parse(store.values.get(TOKEN_KEY)!)).toEqual({ token: 'handoff' })
  })

  it('signs out when the new sign-in fails after the password is saved', async () => {
    const store = storage()
    store.setItem(TOKEN_KEY, JSON.stringify({ token: 'handoff' }))
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(reply(200, { success: true }))
      .mockResolvedValueOnce(reply(401, { success: false }))
    const result = await setInitialPassword({ token: 'handoff', email: 'owner@example.com', password: 'secret-pass' }, { fetchImpl, storage: store })
    expect(result).toEqual({ ok: false, signedOut: true })
    expect(store.values.has(TOKEN_KEY)).toBe(false)
  })
})

describe('browser session', () => {
  it('stores, reads and clears the session token', () => {
    const store = storage()
    expect(readToken(store)).toBeNull()
    storeToken('session', store)
    expect(JSON.parse(store.values.get(TOKEN_KEY)!)).toEqual({ token: 'session' })
    expect(readToken(store)).toBe('session')
    clearToken(store)
    expect(readToken(store)).toBeNull()
  })

  it('reads no token from a malformed or empty entry', () => {
    const store = storage()
    store.setItem(TOKEN_KEY, '{not json')
    expect(readToken(store)).toBeNull()
    store.setItem(TOKEN_KEY, JSON.stringify({ token: '' }))
    expect(readToken(store)).toBeNull()
  })
})
