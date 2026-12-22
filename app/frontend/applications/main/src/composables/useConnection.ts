// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import type { ProxyApiInstance } from '../types'

// Whether KickSide stopped answering this page. The navigation decides it (useSurfaces.ts):
// a read without an answer sets it, the next answered navigation clears it.
export const connectionLost = ref(false)

/** A request that got no answer at all. An error of a running KickSide carries its response. */
export function gotNoAnswer(cause: unknown): boolean {
  const failure = cause as { code?: string; response?: unknown } | null
  return failure?.code === 'ERR_NETWORK' && !failure.response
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
