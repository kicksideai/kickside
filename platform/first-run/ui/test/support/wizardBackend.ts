// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// An in-memory instance behind the owner's session: Appearance settings,
// Models, Keeper inventory and registry, the Hub catalog and required setup.
// A spec mocks '@wippy-fe/proxy' with proxyModule() and drives `backend.state`.
import type { LogoUploadLimits } from '@appearance/logoUpload.ts'

export const PROFILE_TYPE = 'kickside.hub:onboarding_profile'
export const SETUP_TYPE = 'kickside.hub.required_setup'

export interface Profile { id: string; title: string; required: boolean; packages: string[] }
export interface Setup { title: string; ready: boolean; applyFails: boolean }

export interface BackendState {
  me: { id: string; email: string; full_name: string; current_password_required: boolean }
  nav: { title: string; logo_url: string; layout: string }
  logoUpload: LogoUploadLimits
  appearance: { title: boolean; logo: boolean; layout: boolean }
  profiles: Profile[]
  setups: Record<string, Setup>
  installed: string[]
  tokens: number
  modelReady: boolean
  notOwner: boolean
  uninstallFails: boolean
  modelSetupFails: boolean
}

export interface Call { method: string; url: string; body?: unknown }

export const LOGO_UPLOAD: LogoUploadLimits = {
  max_bytes: 2 * 1024 * 1024,
  formats: [
    { label: 'PNG', mime: 'image/png', extensions: ['png'] },
    { label: 'JPG', mime: 'image/jpeg', extensions: ['jpg', 'jpeg'] },
  ],
}

function initialState(): BackendState {
  return {
    me: { id: 'owner-1', email: 'owner@example.com', full_name: 'Owner', current_password_required: true },
    nav: { title: 'KickSide', logo_url: '', layout: 'vertical' },
    logoUpload: LOGO_UPLOAD,
    appearance: { title: false, logo: false, layout: false },
    profiles: [],
    setups: {},
    installed: [],
    tokens: 0,
    modelReady: false,
    notOwner: false,
    uninstallFails: false,
    modelSetupFails: false,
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
    data: { profile: profile.id, title: profile.title, required: profile.required, packages: profile.packages },
  }
}

function setupStatus(descriptor: string, setup: Setup) {
  return { success: true, descriptor, contract: 'example.setup:contract', title: setup.title, ready: setup.ready, status: setup.ready ? 'ready' : 'pending' }
}

function route(method: string, url: string, body?: unknown, params: Record<string, unknown> = {}): Promise<Reply> {
  backend.calls.push({ method, url, body })
  const s = backend.state
  if (url === '/api/v1/user/me') return reply({ success: true, user: s.me })
  if (url === '/api/v1/first-run/state' && s.notOwner) return refuse('only the workspace owner continues setup', 403, { code: 'NOT_OWNER' })
  if (url === '/api/v1/first-run/state') return reply({ success: true, appearance: s.appearance })
  if (url === '/api/v1/nav/list') {
    const answer = { success: true, config: { ...s.nav }, logo_upload: s.logoUpload }
    if (backend.navHeld) return new Promise(resolve => { backend.releaseNav = () => resolve({ data: answer, status: 200 }) })
    return reply(answer)
  }
  if (url === '/api/v1/nav/config') {
    const fields = body as { title?: string; logo_url?: string; layout?: string }
    Object.assign(s.nav, fields)
    if (fields.title !== undefined) s.appearance.title = true
    if (fields.layout !== undefined) s.appearance.layout = true
    return reply({ success: true })
  }
  if (url === '/api/v1/models/admin') {
    const provider = 'example.llm:provider'
    return reply({
      success: true, adapters: [], presets: [],
      profiles: s.modelReady ? [{ id: 'p', provider_id: provider, name: 'P', enabled: true, status: 'healthy' }] : [],
      models: s.modelReady ? [{ name: 'm', provider_id: provider, provider_profile_id: 'p', source: 'discovered', enabled: true, capabilities: ['generate'] }] : [],
    })
  }
  if (url === '/api/v1/models/classes') {
    return reply({ success: true, classes: s.modelReady ? [{ name: 'fast', declared: true, capability: 'generate', models: [{ name: 'm' }] }] : [] })
  }
  if (url === '/api/v1/keeper/hub/dependencies') {
    return reply({ success: true, modules: [], dependencies: s.installed.map(component => ({
      id: component, component, namespace: 'app.deps', name: component, version: '1.0.0', installed: true,
    })) })
  }
  if (url === '/api/v1/keeper/mcp/tokens' && method === 'POST') {
    s.tokens++
    return reply({ success: true, token: { token: `token-${s.tokens}` } })
  }
  if (url === '/api/v1/keeper/mcp/tokens') return reply({ success: true, count: s.tokens, tokens: [] })
  if (url === '/api/v1/keeper/mcp/scopes') return reply({ success: true, config: { url: 'https://example.test/mcp' } })
  if (url === '/api/v1/keeper/registry/entries') {
    const entries = params['meta.type'] === PROFILE_TYPE ? s.profiles.map(p => ({ id: p.id, kind: 'registry.entry', meta_type: PROFILE_TYPE }))
      : params['meta.type'] === SETUP_TYPE ? Object.keys(s.setups).map(id => ({ id, kind: 'registry.entry', meta_type: SETUP_TYPE }))
        : []
    return reply({ success: true, entries, has_more: false })
  }
  if (url === '/api/v1/keeper/registry/entry') {
    const profile = s.profiles.find(p => p.id === params.id)
    return profile ? reply({ success: true, entry: profileEntry(profile) }) : refuse('not found', 404)
  }
  if (url === '/api/v1/hub/required-setup' && method === 'GET') {
    const descriptor = String(params.descriptor)
    const setup = s.setups[descriptor]
    return setup ? reply(setupStatus(descriptor, setup)) : refuse('not found', 404, { success: false, code: 'SETUP_DESCRIPTOR_NOT_FOUND' })
  }
  if (url === '/api/v1/hub/required-setup' && method === 'POST') {
    const descriptor = String((body as { descriptor?: string }).descriptor)
    const setup = s.setups[descriptor]
    if (!setup || setup.applyFails) return refuse('setup failed', 500, { success: false, code: 'SETUP_FAILED', error: 'The provider rejected the setup.' })
    setup.ready = true
    return reply(setupStatus(descriptor, setup))
  }
  if (url === '/api/v1/keeper/hub/browse') return reply({ success: true, items: [], total: 0 })
  if (url === '/api/v1/hub/auth') return reply({ success: true, authenticated: false })
  if (url === '/api/v1/hub/first-boot') return reply({ success: true, configured: false, modules: [] })
  if (url === '/api/v1/keeper/hub/dependencies/uninstall') {
    if (s.uninstallFails) return Promise.reject(new Error('Network Error'))
    s.installed = s.installed.filter(component => component !== 'kickside/first-run')
    return reply({ success: true })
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
      if (backend.state.modelSetupFails) throw new Error(`${tag} did not load`)
    },
  }
}
