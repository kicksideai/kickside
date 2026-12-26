// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

interface AutoRegisterComponentEntry {
  wippy?: {
    tagName?: string
  }
}

interface ComponentsListResponse {
  success?: boolean
  components?: AutoRegisterComponentEntry[]
}

export interface AutoRegisterApi {
  get: (
    url: string,
    config?: { params?: Record<string, unknown> },
  ) => Promise<{ data?: ComponentsListResponse }>
}

export interface AutoRegisterLoader {
  loadByTagName: (tag: string) => Promise<void>
}

export interface AutoRegisterOptions {
  isDefined?: (tag: string) => boolean
}

const defaultIsDefined = (tag: string): boolean =>
  typeof customElements !== 'undefined' && Boolean(customElements.get(tag))

/**
 * Syncs components declared with `auto_register: true` after modules are
 * installed or updated live (without reloading the page). Calling
 * `loadByTagName` loads the bundle, defines the custom element in this realm,
 * and registers its declared props in the host proxy's sanitizer allowlist so
 * isolated chat artifacts (such as `<kickside-run-state>`) render immediately.
 */
export function createAutoRegisterSync(
  api: AutoRegisterApi,
  loader: AutoRegisterLoader,
  options: AutoRegisterOptions = {},
) {
  const isDefined = options.isDefined ?? defaultIsDefined
  let inflight: Promise<void> | null = null
  let rerun = false

  async function runOnce(): Promise<void> {
    let response: { data?: ComponentsListResponse } | undefined
    try {
      response = await api.get('/api/v1/views/components/list', {
        params: { auto_register: true },
      })
    } catch {
      return
    }
    const components = response?.data?.success ? response.data.components : undefined
    if (!Array.isArray(components) || components.length === 0) return

    const tags = new Set<string>()
    for (const entry of components) {
      const tag = entry?.wippy?.tagName?.trim()
      if (tag && !isDefined(tag)) tags.add(tag)
    }
    if (tags.size === 0) return

    await Promise.allSettled(
      Array.from(tags, async (tag) => {
        if (!isDefined(tag)) await loader.loadByTagName(tag)
      }),
    )
  }

  function sync(): Promise<void> {
    if (inflight) {
      rerun = true
      return inflight
    }
    inflight = (async () => {
      try {
        do {
          rerun = false
          await runOnce()
        } while (rerun)
      } finally {
        inflight = null
      }
    })()
    return inflight
  }

  return { sync }
}
