// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Shared by the sign-in page and browser setup: the browser session they share,
// and the password an account signed in through a hosted handoff sets before it
// signs in again, because the change revokes the handoff session.

export const TOKEN_KEY = '@wippy_token_info'

// readToken returns the stored session token, or null when none is stored.
export function readToken(storage = localStorage) {
  try {
    const token = JSON.parse(storage.getItem(TOKEN_KEY) || 'null')?.token
    return typeof token === 'string' && token ? token : null
  } catch {
    return null
  }
}

export function storeToken(token, storage = localStorage) {
  storage.setItem(TOKEN_KEY, JSON.stringify({ token }))
}

export function clearToken(storage = localStorage) {
  storage.removeItem(TOKEN_KEY)
}

async function json(response) {
  return response.json().catch(() => ({}))
}

// setInitialPassword returns { ok: true, token } with the new session stored, or
// { ok: false, error } when Users refuses the password and the handoff session
// stays valid, or { ok: false, signedOut: true } when the password is saved but
// the new sign-in fails. Network failures reject.
export async function setInitialPassword({ token, email, password }, { fetchImpl = fetch, storage = localStorage } = {}) {
  const saved = await fetchImpl('/api/v1/user/me', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ password }),
  })
  const result = await json(saved)
  if (!saved.ok || !result.success) {
    return { ok: false, error: result.error || 'The password could not be saved. Try again.' }
  }
  const login = await fetchImpl('/api/public/user/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const session = await json(login)
  if (!login.ok || !session.success || !session.token) {
    clearToken(storage)
    return { ok: false, signedOut: true }
  }
  storeToken(session.token, storage)
  return { ok: true, token: session.token }
}
