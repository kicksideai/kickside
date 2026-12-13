// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
const MODELS_ENDPOINT = '/api/v1/models/list'
const CAPABILITY = /^[a-z0-9][a-z0-9._-]{0,39}$/i
const MAX_CAPABILITIES = 8

interface ApiLike {
  get: (url: string, config?: { params?: Record<string, string>; signal?: AbortSignal }) => Promise<{ data?: unknown }>
}

export interface ModelCapabilityRequest {
  capabilities?: unknown
  signal?: AbortSignal
  accept?: () => void
  respond?: (result: unknown) => void
}

function requested(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return Array.from(new Set(value
    .filter((name): name is string => typeof name === 'string' && CAPABILITY.test(name))
    .slice(0, MAX_CAPABILITIES)))
}

// The Hub's module picker asks its host which model capabilities exist with an
// instrumentModelCapabilities event. Setup answers from the Models discovery
// read: a capability is available when at least one model carries it. A null
// answer means the read could not establish availability.
export async function handleModelCapabilityRequest(api: ApiLike, detail: ModelCapabilityRequest): Promise<void> {
  if (typeof detail.respond !== 'function') return
  const names = requested(detail.capabilities)
  if (!names.length) {
    detail.respond({})
    return
  }
  detail.accept?.()
  const rows = await Promise.all(names.map(async name => {
    try {
      const { data } = await api.get(MODELS_ENDPOINT, { params: { capability: name }, signal: detail.signal })
      const result = data as { success?: unknown; count?: unknown } | null | undefined
      const count = result?.count
      return [name, result?.success !== false && typeof count === 'number' && Number.isInteger(count) && count >= 0
        ? count > 0 : null] as const
    } catch {
      return [name, null] as const
    }
  }))
  detail.respond(Object.fromEntries(rows))
}
