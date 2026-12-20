// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// An in-memory instance behind the owner's session: Appearance settings,
// Keeper inventory, registry and MCP tokens, and the Hub's required setup.
// A spec mocks '@wippy-fe/proxy' with proxyModule() and drives `backend.state`.
export const PROFILE_TYPE = 'kickside.hub:onboarding_profile'

export interface Profile { id: string; title: string; placement: 'included' | 'offer' | 'connection'; packages: string[] }
export interface Setup { title: string; ready: boolean }
export interface Token { label?: string }

export interface BackendState {
  me: { id: string; email: string; full_name: string; current_password_required: boolean }
  nav: { title: string; logo_url: string; layout: string }
  appearance: { title: boolean; logo: boolean; layout: boolean }
  profiles: Profile[]
  // Required setup the Hub reports, by the requirement that binds it.
  setups: Record<string, Setup>
  installed: string[]
  tokens: Token[]
  modelReady: boolean
  // Model capabilities at least one model carries, as Models' list read filters them.
  modelCapabilities: string[]
  // Reads that answer 403.
  forbidden: string[]
  // Routes no installed module serves: they answer 404.
  absent: string[]
  // First-run: setup continues on this instance.
  setupOpen: boolean
  // First-run's stored setup progress: the owner went through the module picker.
  modulesReviewed: boolean
  // Profile entries whose detail read fails.
  unreadableProfiles: string[]
  finishFails: boolean
  keeperApplying: boolean
  // Element tags that cannot load.
  failingTags: string[]
}

export interface Call { method: string; url: string; body?: unknown }

function initialState(): BackendState {
  return {
    me: { id: 'owner-1', email: 'owner@example.com', full_name: 'Owner', current_password_required: true },
    nav: { title: 'KickSide', logo_url: '', layout: 'vertical' },
    appearance: { title: false, logo: false, layout: false },
    profiles: [],
    setups: {},
    installed: [],
    tokens: [],
    modelReady: false,
    modelCapabilities: [],
    forbidden: [],
    absent: [],
    setupOpen: true,
    modulesReviewed: false,
    unreadableProfiles: [],
    finishFails: false,
    keeperApplying: false,
    failingTags: [],
  }
}

export const backend = {
  state: initialState(),
  calls: [] as Call[],
  navigations: [] as string[],
  loaded: [] as string[],
  navHeld: false,
  releaseNav: null as null | (() => void),
  reset() {
    this.navHeld = false
    this.releaseNav = null
    this.state = initialState()
    this.calls.length = 0
    this.navigations.length = 0
    this.loaded.length = 0
  },
}

interface Reply { data: unknown; status: number }

function reply(data: unknown): Promise<Reply> { return Promise.resolve({ data, status: 200 }) }

function refuse(message: string, status: number, data: unknown = {}): Promise<never> {
  return Promise.reject(Object.assign(new Error(message), { response: { status, data } }))
}

function profileEntry(profile: Profile) {
  return {
    id: profile.id, kind: 'registry.entry', meta: { type: PROFILE_TYPE },
    data: { profile: profile.id, title: profile.title, placement: profile.placement, packages: profile.packages },
  }
}

const PAGE_LIMIT = 100

// What first-run's server answers on GET /first-run/setup: the facts from
// each owner and the item states it works out from them.
function serverState(s: BackendState) {
  const included = [...new Set(s.profiles.filter(p => p.placement === 'included').flatMap(p => p.packages.map(c => c.toLowerCase())))]
  const installed = new Set(s.installed.map(c => c.toLowerCase()))
  const pending_setups = Object.entries(s.setups).filter(([, setup]) => !setup.ready).map(([requirement, setup]) => ({ requirement, title: setup.title }))
  const facts = {
    appearance: { ...s.appearance },
    model_ready: !s.absent.includes('/api/v1/models/readiness') && s.modelReady,
    included: included.length,
    included_installed: included.filter(c => installed.has(c)).length,
    pending_setups,
    agent_tokens: s.tokens.length,
    modules_reviewed: s.modulesReviewed,
  }
  const state: Record<string, string> = {
    workspace: facts.appearance.title ? 'done' : 'optional',
    branding: facts.appearance.logo || facts.appearance.layout ? 'done' : 'optional',
    models: facts.model_ready ? 'done' : 'optional',
    instruments: pending_setups.length ? 'attention' : facts.modules_reviewed && facts.included_installed === facts.included ? 'done' : 'optional',
    agent: facts.agent_tokens > 0 ? 'done' : 'optional',
  }
  const items = ['workspace', 'branding', 'models', 'instruments', 'agent'].map(id => ({ id, state: state[id] }))
  return { items, remaining: items.filter(item => item.state !== 'done').length, facts }
}

function route(method: string, url: string, body?: unknown, params: Record<string, unknown> = {}): Promise<Reply> {
  backend.calls.push({ method, url, body })
  const s = backend.state
  if (s.forbidden.includes(url) && url === '/api/v1/first-run/setup') return refuse('Request failed with status code 403', 403)
  if (s.forbidden.includes(url)) return refuse('Request failed with status code 403', 403, { success: false, code: 'FORBIDDEN', error: `${url} is not allowed for this account.` })
  if (s.absent.includes(url)) return refuse('Request failed with status code 404', 404, { success: false, error: `No route matches ${url}` })
  if (url === '/api/v1/user/me') return reply({ success: true, user: s.me })
  if (url === '/api/v1/first-run/setup') {
    if (!s.setupOpen) return reply({ success: true, open: false })
    if (s.unreadableProfiles.length) return refuse('Request failed with status code 500', 500, { success: false, error: 'The registry could not read the entry.' })
    return reply({ success: true, open: true, ...serverState(s) })
  }
  if (url === '/api/v1/settings' && method === 'PUT') {
    const { namespace, key, value } = body as { namespace: string; key: string; value: boolean }
    if (namespace === 'kickside.first-run' && key === 'modules_reviewed') s.modulesReviewed = value
    return reply({ success: true })
  }
  if (url === '/api/v1/nav/list') {
    const overridden = [
      ...(s.appearance.title ? ['title'] : []),
      ...(s.appearance.logo ? ['logo_url'] : []),
      ...(s.appearance.layout ? ['layout'] : []),
    ]
    const answer = { success: true, config: { ...s.nav }, overridden }
    if (backend.navHeld) {
      return new Promise(resolve => {
        const previous = backend.releaseNav
        backend.releaseNav = () => { previous?.(); resolve({ data: answer, status: 200 }) }
      })
    }
    return reply(answer)
  }
  if (url === '/api/v1/nav/config') {
    const fields = body as { title?: string; logo_url?: string; layout?: string }
    Object.assign(s.nav, fields)
    if (fields.title !== undefined) s.appearance.title = true
    if (fields.layout !== undefined) s.appearance.layout = true
    return reply({ success: true })
  }
  if (url === '/api/v1/keeper/hub/dependencies') {
    const roots = s.installed.filter(component => !params.component || component === params.component)
    return reply({ success: true, modules: [], dependencies: roots.map(component => ({
      id: component, component, namespace: 'app.deps', name: component, version: '1.0.0', installed: true,
    })) })
  }
  if (url === '/api/v1/keeper/mcp/tokens' && method === 'POST') {
    s.tokens.push({})
    return reply({ success: true, token: { token: `token-${s.tokens.length}` } })
  }
  if (url === '/api/v1/models/readiness') return reply({ success: true, ready: s.modelReady })
  if (url === '/api/v1/models/list') {
    const count = s.modelCapabilities.includes(String(params.capability)) ? 1 : 0
    return reply({ success: true, count, models: [] })
  }
  if (url === '/api/v1/keeper/mcp/tokens') return reply({ success: true, count: s.tokens.length, tokens: s.tokens })
  if (url === '/api/v1/keeper/mcp/scopes') return reply({ success: true, config: { url: 'https://example.test/mcp' } })
  if (url === '/api/v1/keeper/registry/entries') {
    const all = params['meta.type'] === PROFILE_TYPE ? s.profiles.map(p => ({ id: p.id, kind: 'registry.entry', meta_type: PROFILE_TYPE })) : []
    const offset = Number(params.offset || 0)
    const limit = Math.min(Number(params.limit || PAGE_LIMIT), PAGE_LIMIT)
    return reply({ success: true, entries: all.slice(offset, offset + limit), has_more: offset + limit < all.length })
  }
  if (url === '/api/v1/keeper/registry/entry') {
    const profile = s.profiles.find(p => p.id === params.id)
    if (!profile || s.unreadableProfiles.includes(profile.id)) return refuse('Request failed with status code 500', 500, { success: false, error: 'The registry could not read the entry.' })
    return reply({ success: true, entry: profileEntry(profile) })
  }
  if (url === '/api/v1/hub/required-setups') {
    return reply({ success: true, setups: Object.entries(s.setups).map(([requirement, setup]) => ({
      requirement, module: requirement.split(':')[0], descriptor: requirement, title: setup.title, ready: setup.ready, status: setup.ready ? 'ready' : 'pending',
    })) })
  }
  if (url === '/api/v1/first-run/recommendations') return reply({ success: true, component_ids: ['example/crm'] })
  if (url === '/api/v1/keeper/hub/dependencies/uninstall') {
    if (s.keeperApplying) return refuse('Request failed with status code 500', 500, {
      success: false,
      code: 'UNINSTALL_APPLY_FAILED',
      error: 'dependency migrations were rolled back but registry uninstall failed',
      details: {
        apply_error: {
          kind: 'Conflict',
          code: 'CONFLICT',
          message: 'registry publish failed: Operation already in progress: apply_changes\n\nAdditional Info: Please try again later',
        },
      },
    })
    const { component } = body as { component: string }
    s.installed = s.installed.filter(installed => installed !== component)
    return reply({ success: true })
  }
  if (url === '/api/v1/first-run/finish') {
    if (s.finishFails) return Promise.reject(new Error('Network Error'))
    const outcome = s.setupOpen ? 'completed' : 'already_closed'
    s.setupOpen = false
    return reply({ success: true, outcome })
  }
  return refuse(`unexpected ${method} ${url}`, 404)
}

// The '@wippy-fe/proxy' surface the wizard uses, answered by this backend.
export function proxyModule() {
  return {
    api: {
      get: (url: string, config?: { params?: Record<string, unknown> }) => route('GET', url, undefined, config?.params),
      post: (url: string, body?: unknown) => route('POST', url, body),
      put: (url: string, body?: unknown) => route('PUT', url, body),
      delete: (url: string) => route('DELETE', url),
    },
    host: { navigate: (path: string) => { backend.navigations.push(path) } },
    loadByTagName: async (tag: string) => {
      backend.loaded.push(tag)
      if (backend.state.failingTags.includes(tag)) throw new Error(`${tag} did not load`)
    },
  }
}

// The setup page navigation, recorded instead of leaving the test document.
export function setupPageModule() {
  return { openSetupPage: () => { backend.navigations.push('page:/setup') } }
}
