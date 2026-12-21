// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The facts setup progress derives from, each read from the HTTP API of the
// module that owns it. A read that fails rejects: an unreadable fact is never
// an empty or completed one.
import type { InstallRunFact, PendingSetup } from './items.ts'

export interface FactApi {
  get: <T = unknown>(url: string, config?: { params?: Record<string, unknown> }) => Promise<{ data: T }>
}

// The Hub's onboarding profile declaration type.
export const PROFILE_TYPE = 'kickside.hub:onboarding_profile'

const PAGE = 100
const COMPONENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i

interface Refusal { success?: boolean; error?: string }

function answered<T extends Refusal>(data: T, what: string): T {
  if (!data || typeof data !== 'object') throw new Error(`${what} returned no answer.`)
  if (data.success === false) throw new Error(data.error || `${what} could not be read.`)
  return data
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

async function profileIds(api: FactApi): Promise<string[]> {
  const ids = new Set<string>()
  for (let offset = 0; ; offset += PAGE) {
    const { data } = await api.get<Refusal & { entries?: { id?: unknown }[]; has_more?: boolean }>('/api/v1/keeper/registry/entries', {
      params: { kind: 'registry.entry', 'meta.type': PROFILE_TYPE, limit: PAGE, offset },
    })
    const page = answered(data, 'The onboarding profile list')
    for (const entry of page.entries || []) {
      if (typeof entry.id === 'string' && entry.id) ids.add(entry.id)
    }
    if (!page.has_more) return [...ids]
  }
}

function list(value: unknown): unknown[] { return Array.isArray(value) ? value : [] }

function componentIds(packages: unknown[]): string[] {
  return packages.flatMap(raw => {
    const component = typeof raw === 'string' ? raw : record(raw).component
    return typeof component === 'string' && COMPONENT_ID.test(component.trim()) ? [component.trim().toLowerCase()] : []
  })
}

// Lower-case component IDs of the onboarding profiles.
export interface ProfileComponents {
  // Every workspace includes them.
  included: string[]
  // The module picker offers them: packages, add-ons and provider choices.
  offered: string[]
}

function profileComponents(entry: unknown): ProfileComponents {
  const row = record(entry)
  const meta = record(row.meta)
  const payload = { ...record(row.data), ...row }
  if (meta.type !== PROFILE_TYPE || meta.private === true || payload.enabled === false) return { included: [], offered: [] }
  const packages = componentIds(list(payload.packages))
  if (payload.placement === 'included') return { included: packages, offered: [] }
  const choices = list(payload.choose_one).flatMap(group => list(record(group).options))
  return { included: [], offered: [...packages, ...componentIds([...list(payload.addons), ...choices])] }
}

// readProfileComponents lists the packages of every onboarding profile the
// registry declares. A package every workspace includes is not an offer.
export async function readProfileComponents(api: FactApi): Promise<ProfileComponents> {
  const entries = await Promise.all((await profileIds(api)).map(async id => {
    const { data } = await api.get<Refusal & { entry?: unknown }>('/api/v1/keeper/registry/entry', { params: { id } })
    const detail = answered(data, `The onboarding profile ${id}`)
    if (!detail.entry) throw new Error(`The onboarding profile ${id} could not be read.`)
    return detail.entry
  }))
  const profiles = entries.map(profileComponents)
  const included = new Set(profiles.flatMap(profile => profile.included))
  const offered = new Set(profiles.flatMap(profile => profile.offered).filter(component => !included.has(component)))
  return { included: [...included], offered: [...offered] }
}

interface Inventory extends Refusal {
  dependencies?: { component?: unknown; installed?: boolean }[]
  modules?: { name?: unknown; installed?: boolean }[]
}

// readInstalled lists the components Keeper's inventory reports installed,
// lower case.
export async function readInstalled(api: FactApi): Promise<Set<string>> {
  const { data } = await api.get<Inventory>('/api/v1/keeper/hub/dependencies', { params: { entries: '0', migrations: '0' } })
  const inventory = answered(data, 'The installed modules')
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
  const { data } = await api.get<Refusal & { setups?: InstalledSetup[] }>('/api/v1/hub/required-setups')
  const answer = answered(data, 'The required setup status')
  if (!Array.isArray(answer.setups)) throw new Error('The required setup status returned no list.')
  return answer.setups
    .filter(setup => setup.ready !== true)
    .map(setup => ({ requirement: String(setup.requirement), title: String(setup.title || setup.requirement) }))
}

interface InstallRunAnswer extends Refusal {
  id?: string
  status?: string
  active?: boolean
  modules?: { component?: unknown; status?: unknown }[]
}

// readInstallRun reads the latest module install run the Hub executes: it keeps going after setup is left,
// so the Modules item shows it again on return.
export async function readInstallRun(api: FactApi): Promise<InstallRunFact> {
  const { data } = await api.get<InstallRunAnswer>('/api/v1/hub/install-run')
  const answer = answered(data, 'The module install status')
  const modules = (Array.isArray(answer.modules) ? answer.modules : [])
    .map(module => ({ component: String(module.component).toLowerCase(), status: String(module.status) }))
  const state = answer.status === 'running' ? (answer.active === true ? 'running' : 'interrupted')
    : answer.status === 'completed' || answer.status === 'failed' ? answer.status : 'none'
  return { ...(typeof answer.id === 'string' ? { id: answer.id } : {}), state, modules }
}

// readAgentTokens reads how many MCP tokens Keeper has issued. Keeper's
// listing does not yet say which are still active (wippyai/keeper#191 adds
// that), so a revoked or expired token still counts here.
export async function readAgentTokens(api: FactApi): Promise<number> {
  const { data } = await api.get<Refusal & { count?: number }>('/api/v1/keeper/mcp/tokens')
  const answer = answered(data, 'The agent tokens')
  if (typeof answer.count !== 'number') throw new Error('The agent tokens returned no count.')
  return answer.count
}

// readModelReady asks Models whether `class:fast` resolves to a model that can
// run. Models is optional: where it is not installed no route answers, and no
// model can run.
export async function readModelReady(api: FactApi): Promise<boolean> {
  let data: Refusal & { ready?: boolean }
  try {
    data = (await api.get<Refusal & { ready?: boolean }>('/api/v1/models/readiness')).data
  } catch (cause) {
    const status = (cause as { response?: { status?: number } } | null)?.response?.status
    if (status === 404) return false
    throw cause
  }
  const answer = answered(data, 'The model setup')
  if (typeof answer.ready !== 'boolean') throw new Error('The model setup returned no readiness.')
  return answer.ready
}
