// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// An in-memory instance behind the owner's session: Appearance settings, the
// first-run checkpoint, Models, Keeper inventory and the Hub catalog. A spec
// mocks '@wippy-fe/proxy' with proxyModule() and drives `backend.state`.

export interface StoredCheckpoint {
  skipped: string[]
  roots: string[]
  setups: Record<string, string[]> | []
}

export interface LogoUpload {
  max_bytes: number
  formats: { label: string; mime: string; extensions: string[] }[]
}

export interface BackendState {
  me: { id: string; email: string; full_name: string; current_password_required: boolean }
  nav: { title: string; logo_url: string; layout: string }
  logoUpload: LogoUpload
  appearance: { title: boolean; logo: boolean; layout: boolean }
  checkpoint: StoredCheckpoint
  installed: string[]
  tokens: number
  modelReady: boolean
  notOwner: boolean
  uninstallFails: boolean
  modelSetupFails: boolean
}

export interface Call { method: string; url: string; body?: unknown }

export const LOGO_UPLOAD: LogoUpload = {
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
    checkpoint: { skipped: [], roots: [], setups: [] },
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
  reset() {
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

function route(method: string, url: string, body?: unknown): Promise<Reply> {
  backend.calls.push({ method, url, body })
  const s = backend.state
  if (url === '/api/v1/user/me') return reply({ success: true, user: s.me })
  if (url === '/api/v1/first-run/state' && s.notOwner) return refuse('only the workspace owner continues setup', 403, { code: 'NOT_OWNER' })
  if (url === '/api/v1/first-run/state') return reply({ success: true, checkpoint: s.checkpoint, appearance: s.appearance })
  if (url === '/api/v1/first-run/checkpoint' && method === 'PUT') {
    s.checkpoint = body as StoredCheckpoint
    return reply({ success: true, checkpoint: body })
  }
  if (url === '/api/v1/profile' && method === 'PUT') {
    const field = body as { namespace?: string; key?: string; value?: unknown }
    if (field.namespace === 'kickside.first-run' && field.key === 'checkpoint' && field.value === null) {
      s.checkpoint = { skipped: [], roots: [], setups: [] }
    }
    return reply({ success: true })
  }
  if (url === '/api/v1/nav/list') return reply({ success: true, config: s.nav, logo_upload: s.logoUpload })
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
  if (url === '/api/v1/keeper/mcp/tokens') return reply({ success: true, count: s.tokens, tokens: [] })
  if (url === '/api/v1/keeper/registry/entries') return reply({ success: true, entries: [] })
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
      get: (url: string) => route('GET', url),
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
