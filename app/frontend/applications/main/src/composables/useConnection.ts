// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import type { ProxyApiInstance } from '../types'

// Whether KickSide stopped answering this page. The navigation decides it (useSurfaces.ts):
// a read without an answer sets it, the next answered navigation clears it.
export const connectionLost = ref(false)

const UPSTREAM_DOWN_STATUSES = new Set([502, 504])

/**
 * A request that got no answer from KickSide itself: either a network failure
 * with no HTTP response, or a reverse-proxy upstream failure (502 Bad Gateway
 * or 504 Gateway Timeout). Application errors (including 503 while KickSide is
 * unavailable or installing modules) carry an answer from the application.
 */
export function gotNoAnswer(cause: unknown): boolean {
  const failure = cause as { code?: string; response?: { status?: number } } | null
  if (!failure) return false
  if (failure.code === 'ERR_NETWORK' && !failure.response) return true
  const status = failure.response?.status
  return typeof status === 'number' && UPSTREAM_DOWN_STATUSES.has(status)
}

/**
 * Call `check` when a request of the page or of a surface in it gets no answer. One request can fail
 * by itself, a refused upload for example, so the navigation is asked before the page says anything.
 */
export function watchConnection(api: ProxyApiInstance['api'], check: () => void): () => void {
  const watcher = api.interceptors.response.use(undefined, (cause: unknown) => {
    if (!connectionLost.value && gotNoAnswer(cause)) check()
    return Promise.reject(cause)
  })
  return () => api.interceptors.response.eject(watcher)
}
