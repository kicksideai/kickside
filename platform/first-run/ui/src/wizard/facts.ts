// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The facts setup progress derives from, each read from the HTTP API of the
// module that owns it. A read that fails rejects: an unreadable fact is never
// an empty or completed one.
import { ApiResponseError, apiErrorResponse } from '../../../../ui/ui/src/apiMessage.ts'
import type { PendingSetup } from './steps.ts'

export interface FactResponse<T> { status: number; data: T }

export interface FactApi {
  get: <T = unknown>(url: string, config?: { params?: Record<string, unknown> }) => Promise<FactResponse<T>>
}

// The Hub's onboarding profile declaration type.
export const PROFILE_TYPE = 'kickside.hub:onboarding_profile'

const PAGE = 100
const COMPONENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i

interface Refusal { success?: boolean }

function answered<T extends Refusal>(response: FactResponse<T>, what: string): T {
  const { data } = response
  if (!data || typeof data !== 'object') throw new Error(`${what} returned no answer.`)
  if (data.success === false) throw new ApiResponseError(response, `${what} could not be read.`)
  return data
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

async function profileIds(api: FactApi): Promise<string[]> {
  const ids = new Set<string>()
  for (let offset = 0; ; offset += PAGE) {
    const response = await api.get<Refusal & { entries?: { id?: unknown }[]; has_more?: boolean }>('/api/v1/keeper/registry/entries', {
      params: { kind: 'registry.entry', 'meta.type': PROFILE_TYPE, limit: PAGE, offset },
    })
    const page = answered(response, 'The onboarding profile list')
    for (const entry of page.entries || []) {
      if (typeof entry.id === 'string' && entry.id) ids.add(entry.id)
    }
    if (!page.has_more) return [...ids]
  }
}

function includedPackages(entry: unknown): string[] {
  const row = record(entry)
  const meta = record(row.meta)
  const payload = { ...record(row.data), ...row }
  if (meta.type !== PROFILE_TYPE || meta.private === true || payload.enabled === false || payload.placement !== 'included') return []
  const packages = Array.isArray(payload.packages) ? payload.packages : []
  return packages.flatMap(raw => {
    const component = typeof raw === 'string' ? raw : record(raw).component
    return typeof component === 'string' && COMPONENT_ID.test(component.trim()) ? [component.trim().toLowerCase()] : []
  })
}

// readIncludedComponents lists the packages of every onboarding profile the
// registry places as included in every workspace, lower case.
export async function readIncludedComponents(api: FactApi): Promise<string[]> {
  const entries = await Promise.all((await profileIds(api)).map(async id => {
    const response = await api.get<Refusal & { entry?: unknown }>('/api/v1/keeper/registry/entry', { params: { id } })
    const detail = answered(response, `The onboarding profile ${id}`)
    if (!detail.entry) throw new Error(`The onboarding profile ${id} could not be read.`)
    return detail.entry
  }))
  return [...new Set(entries.flatMap(includedPackages))]
}

interface Inventory extends Refusal {
  dependencies?: { component?: unknown; installed?: boolean }[]
  modules?: { name?: unknown; installed?: boolean }[]
}

// readInstalled lists the components Keeper's inventory reports installed,
// lower case.
export async function readInstalled(api: FactApi): Promise<Set<string>> {
  const response = await api.get<Inventory>('/api/v1/keeper/hub/dependencies', { params: { entries: '0', migrations: '0' } })
  const inventory = answered(response, 'The installed modules')
  const keys = new Set<string>()
  for (const dependency of inventory.dependencies || []) {
    if (dependency.installed !== false && typeof dependency.component === 'string') keys.add(dependency.component.toLowerCase())
  }
  for (const module of inventory.modules || []) {
    if (module.installed !== false && typeof module.name === 'string') keys.add(module.name.toLowerCase())
  }
  return keys
}

interface InstalledSetup { requirement?: unknown; title?: unknown; ready?: unknown }

// readPendingSetups lists the required setup of installed modules that the Hub
// reports as not ready.
export async function readPendingSetups(api: FactApi): Promise<PendingSetup[]> {
  const response = await api.get<Refusal & { setups?: InstalledSetup[] }>('/api/v1/hub/required-setups')
  const answer = answered(response, 'The required setup status')
  if (!Array.isArray(answer.setups)) throw new Error('The required setup status returned no list.')
  return answer.setups
    .filter(setup => setup.ready !== true)
    .map(setup => ({ requirement: String(setup.requirement), title: String(setup.title || setup.requirement) }))
}

// readAgentTokens reads how many MCP tokens Keeper has issued. Keeper's
// listing does not yet say which are still active (wippyai/keeper#191 adds
// that), so a revoked or expired token still counts here.
export async function readAgentTokens(api: FactApi): Promise<number> {
  const response = await api.get<Refusal & { count?: number }>('/api/v1/keeper/mcp/tokens')
  const answer = answered(response, 'The agent tokens')
  if (typeof answer.count !== 'number') throw new Error('The agent tokens returned no count.')
  return answer.count
}

// readModelReady asks Models whether `class:fast` resolves to a model that can
// run. Models is optional: where it is not installed no route answers, and no
// model can run.
export async function readModelReady(api: FactApi): Promise<boolean> {
  let response: FactResponse<Refusal & { ready?: boolean }>
  try {
    response = await api.get<Refusal & { ready?: boolean }>('/api/v1/models/readiness')
  } catch (cause) {
    if (apiErrorResponse(cause)?.status === 404) return false
    throw cause
  }
  const answer = answered(response, 'The model setup')
  if (typeof answer.ready !== 'boolean') throw new Error('The model setup returned no readiness.')
  return answer.ready
}
