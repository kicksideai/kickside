import type { HubParameterValue } from './keeper-hub.ts'

export const ONBOARDING_PROFILE_TYPE = 'kickside.hub:onboarding_profile'

const MAX_PROFILES = 32
const MAX_PACKAGES = 24
const MAX_PARAMETERS = 24
const MAX_CHOICE_GROUPS = 4
const COMPONENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i
const TOKEN = /^[a-z0-9][a-z0-9._-]*$/i

// Where a profile appears on the setup Modules step. `within` profiles carry a
// signup journey card whose packages are a choice inside another offer; the
// step does not render them on their own.
export type OnboardingPlacement = 'offer' | 'included' | 'connection' | 'administrator' | 'within'
const DECLARED_PLACEMENTS = new Set<OnboardingPlacement>(['offer', 'included', 'connection', 'administrator'])

export interface OnboardingProfileParameter {
  name: string
  value: HubParameterValue
}

export interface OnboardingProfilePackage {
  component: string
  title?: string
  description?: string
  parameters?: OnboardingProfileParameter[]
}

export interface OnboardingProfileAddon extends OnboardingProfilePackage {
  // A model capability the add-on cannot work without, such as `vision`.
  needsModel?: string
}

export interface OnboardingChoiceGroup {
  id: string
  title: string
  description: string
  options: OnboardingProfilePackage[]
}

export interface OnboardingProfile {
  id: string
  title: string
  description: string
  icon: string
  order: number
  placement: OnboardingPlacement
  within?: string
  group: string
  needsAccount: boolean
  selected: boolean
  publicOnly: boolean
  packages: OnboardingProfilePackage[]
  addons: OnboardingProfileAddon[]
  chooseOne: OnboardingChoiceGroup[]
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {}
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function compareText(left: string, right: string): number {
  const a = left.trim().toLowerCase()
  const b = right.trim().toLowerCase()
  return a < b ? -1 : a > b ? 1 : 0
}

function profilePayload(entry: unknown): Record<string, unknown> {
  const row = record(entry)
  return { ...record(row.data), ...row }
}

// A host option a profile binds carries its own type: a retention count is a
// number and a switch is a boolean, and the install payload must keep them that
// way. Only a blank string is nothing to bind.
function parameterValue(value: unknown): HubParameterValue | null {
  if (typeof value === 'boolean') return value
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  if (Array.isArray(value)) return value
  if (value && typeof value === 'object') return record(value)
  const str = text(value, 500)
  return str ? str : null
}

function normalizeParameters(value: unknown): OnboardingProfileParameter[] {
  if (!Array.isArray(value)) return []
  const out: OnboardingProfileParameter[] = []
  const seen = new Set<string>()
  for (const raw of value.slice(0, MAX_PARAMETERS)) {
    const row = record(raw)
    const name = text(row.name, 200)
    const typed = parameterValue(row.value)
    if (!name || typed === null || seen.has(name)) continue
    seen.add(name)
    out.push({ name, value: typed })
  }
  return out
}

function normalizePackage(raw: unknown): OnboardingProfileAddon | null {
  const row = typeof raw === 'string' ? { component: raw } : record(raw)
  const component = text(row.component, 200)
  if (!COMPONENT_ID.test(component)) return null
  const title = text(row.title, 100)
  const description = text(row.description, 200)
  const needsModel = text(row.needs_model, 40)
  const parameters = normalizeParameters(row.parameters)
  return {
    component,
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(parameters.length ? { parameters } : {}),
    ...(TOKEN.test(needsModel) ? { needsModel } : {}),
  }
}

// Package lists de-duplicate against `seen`, so a component appears once per
// profile whether it is a root, an add-on or a provider option.
function normalizePackages(value: unknown, seen: Set<string>): OnboardingProfileAddon[] {
  if (!Array.isArray(value)) return []
  const out: OnboardingProfileAddon[] = []
  for (const raw of value.slice(0, MAX_PACKAGES)) {
    const pkg = normalizePackage(raw)
    const key = pkg?.component.toLowerCase()
    if (!pkg || !key || seen.has(key)) continue
    seen.add(key)
    out.push(pkg)
  }
  return out
}

function stripModelNeeds(rows: OnboardingProfileAddon[]): OnboardingProfilePackage[] {
  return rows.map(({ needsModel: _needsModel, ...pkg }) => pkg)
}

function normalizeChoiceGroups(value: unknown, seen: Set<string>): OnboardingChoiceGroup[] {
  if (!Array.isArray(value)) return []
  const out: OnboardingChoiceGroup[] = []
  const ids = new Set<string>()
  for (const raw of value.slice(0, MAX_CHOICE_GROUPS)) {
    const row = record(raw)
    const id = text(row.id, 80)
    const title = text(row.title, 100)
    if (!TOKEN.test(id) || !title || ids.has(id)) continue
    const options = stripModelNeeds(normalizePackages(row.options, seen))
    if (options.length < 2) continue
    ids.add(id)
    out.push({ id, title, description: text(row.description, 200), options })
  }
  return out
}

function placementOf(row: Record<string, unknown>): OnboardingPlacement {
  if (text(row.within, 80)) return 'within'
  const declared = text(row.placement, 40) as OnboardingPlacement
  return DECLARED_PLACEMENTS.has(declared) ? declared : 'offer'
}

function signature(profile: OnboardingProfile): string {
  const rows = [...profile.packages, ...profile.addons, ...profile.chooseOne.flatMap(group => group.options)]
  return rows.map(pkg => `${pkg.component}\u0000${pkg.title || ''}\u0000${JSON.stringify(pkg.parameters || [])}`).join('\u0001')
}

// Profiles are registry declarations, not source-module metadata. `meta.type`
// is only the discovery discriminator; every user-facing field and package root
// lives in the entry payload so another module can contribute a profile without
// the Hub inferring ownership from a namespace or `meta.module`.
export function normalizeOnboardingProfiles(entries: unknown): OnboardingProfile[] {
  if (!Array.isArray(entries)) return []
  const normalized: OnboardingProfile[] = []
  for (const raw of entries) {
    const row = profilePayload(raw)
    const meta = record(row.meta)
    if (meta.type !== ONBOARDING_PROFILE_TYPE || meta.private === true || row.enabled === false) continue
    const id = text(row.profile, 80) || text(row.key, 80) || text(row.id, 160)
    const title = text(row.title, 100)
    if (!id || !title) continue
    const placement = placementOf(row)
    const seen = new Set<string>()
    const packages = stripModelNeeds(normalizePackages(row.packages, seen))
    const offer = placement === 'offer'
    const within = text(row.within, 80)
    normalized.push({
      id,
      title,
      description: text(row.description, 280),
      icon: text(row.icon, 100) || 'tabler:packages',
      order: Number.isFinite(Number(row.order)) ? Number(row.order) : 500,
      placement,
      ...(within ? { within } : {}),
      group: text(row.group, 80) || title,
      needsAccount: row.needs_account === true,
      selected: offer && row.selected === true,
      publicOnly: row.public_only === true,
      packages,
      addons: offer ? normalizePackages(row.addons, seen) : [],
      chooseOne: offer ? normalizeChoiceGroups(row.choose_one, seen) : [],
    })
  }
  // Registry list order is not authoritative. Sort duplicate declarations by
  // bounded normalized data before choosing one, then apply a locale-neutral
  // final order so the same snapshot always renders the same profile list.
  normalized.sort((left, right) =>
    compareText(left.id, right.id)
      || left.order - right.order
      || compareText(left.title, right.title)
      || compareText(left.description, right.description)
      || compareText(left.placement, right.placement)
      || Number(right.selected) - Number(left.selected)
      || compareText(signature(left), signature(right)))
  const byId = new Map<string, OnboardingProfile>()
  for (const profile of normalized) {
    const key = profile.id.toLowerCase()
    if (!byId.has(key)) byId.set(key, profile)
  }
  return Array.from(byId.values())
    .sort((left, right) => left.order - right.order
      || compareText(left.title, right.title)
      || compareText(left.id, right.id))
    .slice(0, MAX_PROFILES)
}

// Every installable component a profile declares, in display order.
export function profileComponents(profile: OnboardingProfile): OnboardingProfilePackage[] {
  return [...profile.packages, ...profile.addons, ...profile.chooseOne.flatMap(group => group.options)]
}
