import { computed, ref, type Ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { keeperHub, type HubAuthStatus, type HubDependency, type HubListDependenciesResponse, type HubModuleListItem, type HubOrg } from '../keeper-hub.ts'
import { isInstallableCatalogModule, moduleComponent, moduleIsPrivate, moduleLabel } from '../lib.ts'
import { availableRecommendationModules, isSetupOfferedModule, configuredComponentContext, groupRecommendations, installedModuleKeys, searchTokens } from '../recommendations.ts'
import { ONBOARDING_PROFILE_TYPE, normalizeOnboardingProfiles, profileComponents, type OnboardingProfile } from '../onboardingProfiles.ts'
import { administratorComponents, type InstalledState } from '../onboardingSelection.ts'
import { extractCatalogTags, filterModulesByTags } from '../tagCatalog.ts'

// The registry list endpoint answers at most this many entries per page.
const PROFILE_PAGE = 100

interface OnboardingCatalogOptions {
  hub: ReturnType<typeof keeperHub>
  prompt: Ref<string>
  browseQuery: Ref<string>
  selectedTags?: Ref<string[]>
}

export type ComponentAvailability = 'checking' | 'available' | 'unavailable'

// The setup step renders from the declared profiles alone. The installed graph
// and the Hub catalog load in the background; the review reads them to mark
// what is installed and to flag a package the catalog cannot provide.
export function useOnboardingCatalog({ hub, prompt, browseQuery, selectedTags }: OnboardingCatalogOptions) {
  const activeTags = selectedTags ?? ref<string[]>([])
  const profilesLoading = ref(true)
  const profileError = ref('')
  const error = ref('')
  const catalogReady = ref(false)
  const catalogError = ref('')
  const installedKnown = ref(false)
  const profiles = ref<OnboardingProfile[]>([])
  const candidates = ref<HubModuleListItem[]>([])
  const installed = ref(new Set<string>())
  const installedDependencies = ref<HubListDependenciesResponse['dependencies']>([])
  const installedModules = ref<NonNullable<HubListDependenciesResponse['modules']>>([])
  const organizations = ref<HubOrg[]>([])
  let background: Promise<void> = Promise.resolve()

  const tokens = computed(() => searchTokens(prompt.value, new Set()))
  const browseTokens = computed(() => searchTokens(browseQuery.value, new Set()))
  const excluded = computed(() => administratorComponents(profiles.value))
  const declared = computed(() => {
    const out = new Map<string, boolean>()
    for (const profile of profiles.value) {
      if (profile.placement === 'administrator') continue
      for (const pkg of profileComponents(profile)) {
        const key = pkg.component.toLowerCase()
        out.set(key, (out.get(key) || false) || profile.publicOnly)
      }
    }
    return out
  })
  const available = computed(() => availableRecommendationModules(candidates.value, installed.value)
    .filter(module => isSetupOfferedModule(module) && !excluded.value.has(candidateKey(module))))
  const availableIds = computed(() => new Set(available.value.map(candidateKey)))
  const publicComponentIds = computed(() => new Set(candidates.value
    .filter(module => module.visibility === 'public' && !moduleIsPrivate(module)
      && isInstallableCatalogModule(module) && (!module.status || module.status === 'published')
      && !!module.latest_version)
    .map(candidateKey)))
  // Generic discovery excludes application catalog rows. A declared profile is
  // an application-owned contract: its exact roots stay selectable even when a
  // catalog row carries stale type metadata, but a public-only declaration
  // needs a public release.
  const selectableCandidates = computed(() => candidates.value.filter(module => {
    const key = candidateKey(module)
    if (excluded.value.has(key)) return false
    if (declared.value.has(key)) return !declared.value.get(key) || publicComponentIds.value.has(key)
    return availableIds.value.has(key)
  }))
  const selectableIds = computed(() => new Set(selectableCandidates.value.map(candidateKey)))
  const catalogTags = computed(() => extractCatalogTags(available.value))
  const catalogGroups = computed(() => groupRecommendations(available.value, [], organizations.value))
  const matchingGroups = computed(() => groupRecommendations(available.value, tokens.value, organizations.value))
  const browseCandidates = computed(() => filterModulesByTags(available.value, activeTags.value))
  const browseGroups = computed(() => groupRecommendations(browseCandidates.value, browseTokens.value, organizations.value))
  const browseResultCount = computed(() => browseGroups.value.reduce((total, group) => total + group.modules.length, 0))
  const workspaceComponents = computed(() => configuredComponentContext(
    installedDependencies.value,
    installedModules.value,
    candidates.value,
  ))
  const installedState = computed<InstalledState>(() => ({ known: installedKnown.value, keys: installed.value }))

function apiMessage(cause: unknown, fallback: string): string {
  const body = (cause as { response?: { data?: { error?: unknown } } })?.response?.data
  if (typeof body?.error === 'string' && body.error) return body.error
  if (cause instanceof Error && cause.message) return cause.message
  return fallback
}

function candidateKey(module: HubModuleListItem): string {
  return moduleComponent(module).toLowerCase()
}

function candidateById(id: string): HubModuleListItem | null {
  const key = id.toLowerCase()
  return selectableCandidates.value.find(module => candidateKey(module) === key) || null
}

function declaredTitle(id: string): string {
  const key = id.toLowerCase()
  for (const profile of profiles.value) {
    const pkg = profileComponents(profile).find(row => row.component.toLowerCase() === key)
    if (pkg?.title) return pkg.title
  }
  return ''
}

function queuedLabel(id: string): string {
  const title = declaredTitle(id)
  if (title) return title
  const module = candidateById(id)
  return module ? moduleLabel(module) : id.split('/').pop() || id
}

function availability(id: string): ComponentAvailability {
  const key = id.toLowerCase()
  if (installedKnown.value && installed.value.has(key)) return 'available'
  if (!catalogReady.value) return 'checking'
  return selectableIds.value.has(key) ? 'available' : 'unavailable'
}

function mergeCandidates(rows: HubModuleListItem[]) {
  const byKey = new Map(candidates.value.map(module => [candidateKey(module), module]))
  for (const module of rows) {
    const key = candidateKey(module)
    if (key && !byKey.has(key)) byKey.set(key, module)
  }
  candidates.value = Array.from(byKey.values())
}

async function loadInstalled() {
  const result = await hub.listDependencies({ includeEntries: false, includeMigrations: false })
  installedDependencies.value = result.dependencies || []
  installedModules.value = result.modules || []
  installed.value = installedModuleKeys(
    (result.dependencies || []) as (HubDependency & { installed?: boolean })[],
    result.modules || [],
  )
  installedKnown.value = true
}

// The registry list pages profile IDs; each full declaration comes from the
// single-entry read.
async function profileIds(): Promise<string[]> {
  const ids: string[] = []
  for (let offset = 0; ; offset += PROFILE_PAGE) {
    const { data } = await api.get<{ entries?: unknown[]; has_more?: boolean }>('/api/v1/keeper/registry/entries', {
      params: { kind: 'registry.entry', 'meta.type': ONBOARDING_PROFILE_TYPE, limit: PROFILE_PAGE, offset },
    })
    for (const raw of Array.isArray(data?.entries) ? data.entries : []) {
      const id = raw && typeof raw === 'object' ? (raw as { id?: unknown }).id : undefined
      if (typeof id === 'string' && id) ids.push(id)
    }
    if (data?.has_more !== true) return ids
  }
}

async function loadProfiles() {
  try {
    const ids = await profileIds()
    const unreadable: string[] = []
    const hydrated = await Promise.all(ids.map(async id => {
      try {
        const { data: detail } = await api.get<{ entry?: unknown }>('/api/v1/keeper/registry/entry', { params: { id } })
        if (detail?.entry) return detail.entry
      } catch {
        // Reported below with the other unreadable declarations.
      }
      unreadable.push(id)
      return null
    }))
    profiles.value = normalizeOnboardingProfiles(hydrated.filter(Boolean))
    if (unreadable.length) profileError.value = `Some setup offers could not be read: ${unreadable.sort().join(', ')}.`
    else profileError.value = profiles.value.length ? '' : 'No setup offers are declared. You can still browse the catalog.'
  } catch (cause) {
    profiles.value = []
    profileError.value = apiMessage(cause, 'Setup offers could not be loaded. You can still browse the catalog.')
  }
}

async function loadPrivateOrganizations(status: HubAuthStatus) {
  organizations.value = status.authenticated && status.expired !== true ? (status.orgs || []) : []
  const rows = await Promise.all(organizations.value
    .map(org => String(org.name || '').trim())
    .filter(Boolean)
    .map(org => hub.fetchAllByKeyword(org).catch(() => [])))
  for (const modules of rows) mergeCandidates(modules)
}

// Look up exact declared roots the keyword browse did not return. Public-only
// declarations need a public catalog match even when a private row is known.
async function loadDeclaredCandidates() {
  const known = new Set(candidates.value.map(candidateKey))
  const missing: Array<[string, boolean]> = []
  for (const [component, publicOnly] of declared.value) {
    if (publicOnly ? !publicComponentIds.value.has(component) : !known.has(component)) missing.push([component, publicOnly])
  }
  const rows = await Promise.all(missing.map(([component, publicOnly]) => {
    const query = component.split('/').pop() || component
    return hub.browseModules({ query, pageSize: 100, ...(publicOnly ? { visibility: 'public' } : {}) })
      .then(result => (result.items || []).filter(module => candidateKey(module) === component))
      .catch(() => [])
  }))
  for (const modules of rows) mergeCandidates(modules)
}

async function loadCatalog(official: Promise<HubModuleListItem[]>, auth: Promise<HubAuthStatus>) {
  mergeCandidates(await official)
  await loadPrivateOrganizations(await auth)
  await loadDeclaredCandidates()
}

// Only the profile declarations are on the critical path. Everything the Hub
// answers starts at the same time and settles after first paint.
async function load() {
  profilesLoading.value = true
  catalogReady.value = false
  catalogError.value = ''
  candidates.value = []
  const official = hub.fetchAllByKeyword(['kickside', 'kickside-plugin'])
  const auth = hub.authStatus().catch(() => ({ success: true, authenticated: false } as HubAuthStatus))
  const installedLoad = loadInstalled().catch(cause => {
    catalogError.value = apiMessage(cause, 'Installed modules could not be read.')
  })
  const profilesLoad = loadProfiles().finally(() => { profilesLoading.value = false })
  background = Promise.all([profilesLoad, installedLoad])
    .then(() => loadCatalog(official, auth))
    .catch(cause => {
      catalogError.value = apiMessage(cause, 'The Hub catalog could not be read.')
    })
    .finally(() => { catalogReady.value = true })
  await profilesLoad
}

function whenCatalogReady(): Promise<void> {
  return background
}

  return {
    profilesLoading, profileError, error, catalogReady, catalogError, installedKnown, profiles,
    candidates, installed, installedState, installedDependencies, installedModules, organizations,
    tokens, browseTokens, available, selectableCandidates, catalogTags, catalogGroups,
    matchingGroups, browseGroups, browseResultCount, workspaceComponents,
    apiMessage, candidateKey, candidateById, queuedLabel, availability, mergeCandidates,
    loadInstalled, load, whenCatalogReady,
  }
}
