// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The browser session the application uses: the sign-in page, the application
// shell and this page share one stored token.
export const TOKEN_KEY = '@wippy_token_info'

export function readToken(): string | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY)
    if (!raw) return null
    const token = (JSON.parse(raw) as { token?: unknown }).token
    return typeof token === 'string' && token ? token : null
  } catch {
    return null
  }
}

export function storeToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ token }))
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

type Listener = () => void
const expiredListeners = new Set<Listener>()

// onSessionExpired notifies when an authenticated request answers 401.
export function onSessionExpired(listener: Listener): () => void {
  expiredListeners.add(listener)
  return () => expiredListeners.delete(listener)
}

export function notifySessionExpired(): void {
  for (const listener of expiredListeners) listener()
}
