// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { OnboardingProfile, OnboardingProfileAddon, OnboardingProfileParameter } from './onboardingProfiles.ts'

// What the administrator picked on the setup Modules step. Component keys are
// lower-cased; `extras` keeps the canonical ids chosen from the catalog.
export interface OnboardingSelection {
  offers: string[]
  addons: Record<string, string[]>
  choices: Record<string, Record<string, string>>
  connections: string[]
  extras: string[]
}

// The installed graph is read after first paint; until then nothing is known
// to be installed or missing.
export interface InstalledState {
  known: boolean
  keys: ReadonlySet<string>
}

// Null means the capability could not be checked. An absent key is still pending.
export type ModelCapabilities = Readonly<Partial<Record<string, boolean | null>>>

export type AddonGate =
  | { available: true }
  | { available: false; capability: string; reason: 'checking' | 'missing' | 'unchecked' }

export type PlannedSource = 'included' | 'offer' | 'addon' | 'choice' | 'connection' | 'extra'

export interface PlannedPackage {
  component: string
  title?: string
  parameters?: OnboardingProfileParameter[]
  source: PlannedSource
  profile?: string
}

export type OfferState = 'installed' | 'selected' | 'add'

const key = (component: string) => component.trim().toLowerCase()

function withToggled(list: readonly string[], value: string): string[] {
  return list.includes(value) ? list.filter(item => item !== value) : [...list, value]
}

export function emptySelection(): OnboardingSelection {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] }
}

export function initialSelection(profiles: readonly OnboardingProfile[]): OnboardingSelection {
  return {
    ...emptySelection(),
    offers: profiles.filter(profile => profile.placement === 'offer' && profile.selected).map(profile => profile.id),
  }
}

export function toggleOffer(selection: OnboardingSelection, id: string): OnboardingSelection {
  return { ...selection, offers: withToggled(selection.offers, id) }
}

export function toggleAddon(selection: OnboardingSelection, profileId: string, component: string): OnboardingSelection {
  return {
    ...selection,
    addons: { ...selection.addons, [profileId]: withToggled(selection.addons[profileId] || [], key(component)) },
  }
}

// `null` clears the group: the administrator chooses the provider later.
export function chooseOption(
  selection: OnboardingSelection,
  profileId: string,
  groupId: string,
  component: string | null,
): OnboardingSelection {
  const groups = { ...(selection.choices[profileId] || {}) }
  if (component) groups[groupId] = key(component)
  else delete groups[groupId]
  return { ...selection, choices: { ...selection.choices, [profileId]: groups } }
}

export function toggleConnection(selection: OnboardingSelection, component: string): OnboardingSelection {
  return { ...selection, connections: withToggled(selection.connections, key(component)) }
}

export function toggleExtra(selection: OnboardingSelection, component: string): OnboardingSelection {
  const id = component.trim()
  const exists = selection.extras.some(item => key(item) === key(id))
  return {
    ...selection,
    extras: exists ? selection.extras.filter(item => key(item) !== key(id)) : [...selection.extras, id],
  }
}

export function addExtras(selection: OnboardingSelection, components: readonly string[]): OnboardingSelection {
  const extras = [...selection.extras]
  const seen = new Set(extras.map(key))
  for (const component of components) {
    const id = component.trim()
    if (!id || seen.has(key(id))) continue
    seen.add(key(id))
    extras.push(id)
  }
  return { ...selection, extras }
}

export function addonGate(addon: OnboardingProfileAddon, capabilities: ModelCapabilities): AddonGate {
  if (!addon.needsModel || capabilities[addon.needsModel] === true) return { available: true }
  const result = capabilities[addon.needsModel]
  const reason = result === undefined ? 'checking' : result === null ? 'unchecked' : 'missing'
  return { available: false, capability: addon.needsModel, reason }
}

export function addonOn(selection: OnboardingSelection, profileId: string, component: string): boolean {
  return (selection.addons[profileId] || []).includes(key(component))
}

export function chosenOption(selection: OnboardingSelection, profileId: string, groupId: string): string | null {
  return selection.choices[profileId]?.[groupId] || null
}

export function isInstalled(installed: InstalledState, component: string): boolean {
  return installed.known && installed.keys.has(key(component))
}

// An offer whose packages are all installed reads as installed, selected or
// not; selecting it still opens its add-ons.
export function offerState(profile: OnboardingProfile, selection: OnboardingSelection, installed: InstalledState): OfferState {
  if (profile.packages.length && profile.packages.every(pkg => isInstalled(installed, pkg.component))) return 'installed'
  return selection.offers.includes(profile.id) ? 'selected' : 'add'
}

// The ordered, de-duplicated install list the review shows and the queue runs:
// missing base packages, then each selected offer with its switched-on add-ons
// and chosen provider, then connected apps, then catalog picks.
export function plannedPackages(
  profiles: readonly OnboardingProfile[],
  selection: OnboardingSelection,
  installed: InstalledState,
  capabilities: ModelCapabilities,
): PlannedPackage[] {
  const out: PlannedPackage[] = []
  const seen = new Set<string>()
  const push = (row: PlannedPackage) => {
    const id = key(row.component)
    if (!id || seen.has(id) || isInstalled(installed, row.component)) return
    seen.add(id)
    out.push(row)
  }
  const from = (pkg: { component: string; title?: string; parameters?: OnboardingProfileParameter[] }, source: PlannedSource, profile: string) =>
    ({ component: pkg.component, ...(pkg.title ? { title: pkg.title } : {}), ...(pkg.parameters?.length ? { parameters: pkg.parameters } : {}), source, profile })

  if (installed.known) {
    for (const profile of profiles) {
      if (profile.placement !== 'included') continue
      for (const pkg of profile.packages) push(from(pkg, 'included', profile.id))
    }
  }
  for (const profile of profiles) {
    if (profile.placement !== 'offer' || !selection.offers.includes(profile.id)) continue
    for (const pkg of profile.packages) push(from(pkg, 'offer', profile.id))
    for (const addon of profile.addons) {
      if (addonOn(selection, profile.id, addon.component) && addonGate(addon, capabilities).available) {
        push(from(addon, 'addon', profile.id))
      }
    }
    for (const group of profile.chooseOne) {
      const chosen = chosenOption(selection, profile.id, group.id)
      const option = group.options.find(item => key(item.component) === chosen)
      if (option) push(from(option, 'choice', profile.id))
    }
  }
  for (const profile of profiles) {
    if (profile.placement !== 'connection') continue
    for (const pkg of profile.packages) {
      if (selection.connections.includes(key(pkg.component))) push(from(pkg, 'connection', profile.id))
    }
  }
  for (const component of selection.extras) push({ component, source: 'extra' })
  return out
}

// Profile ids reported to the host: selected offers and connection groups with
// at least one app picked.
export function selectedProfileIds(profiles: readonly OnboardingProfile[], selection: OnboardingSelection): string[] {
  return profiles
    .filter(profile => (profile.placement === 'offer' && selection.offers.includes(profile.id))
      || (profile.placement === 'connection' && profile.packages.some(pkg => selection.connections.includes(key(pkg.component)))))
    .map(profile => profile.id)
}

// Components the setup step never offers in Browse everything.
export function administratorComponents(profiles: readonly OnboardingProfile[]): Set<string> {
  return new Set(profiles
    .filter(profile => profile.placement === 'administrator')
    .flatMap(profile => profile.packages.map(pkg => key(pkg.component))))
}
