// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'

// An in-memory instance behind the owner's session: Appearance settings, the
// first-run checkpoint, Keeper inventory and the Hub catalog.
const backend = vi.hoisted(() => ({
  state: {} as Record<string, any>,
  calls: [] as { method: string; url: string; body?: unknown }[],
  navigations: [] as string[],
  loaded: [] as string[],
}))

function reset() {
  backend.calls.length = 0
  backend.navigations.length = 0
  backend.loaded.length = 0
  backend.state = {
    me: { id: 'owner-1', email: 'owner@example.com', full_name: 'Owner', current_password_required: true },
    nav: { title: 'KickSide', logo_url: '', layout: 'vertical' },
    appearance: { title: false, logo: false, layout: false },
    checkpoint: { skipped: [], roots: [], setups: [] },
    installed: [] as string[],
    tokens: 0,
    uninstallFails: false,
  }
}

function reply(data: unknown) { return Promise.resolve({ data, status: 200 }) }

vi.mock('@wippy-fe/proxy', () => {
  const route = (method: string, url: string, body?: any) => {
    backend.calls.push({ method, url, body })
    const s = backend.state
    if (url === '/api/v1/user/me') return reply({ success: true, user: s.me })
    if (url === '/api/v1/first-run/state' && s.notOwner) return Promise.reject(Object.assign(new Error('only the workspace owner continues setup'), { response: { status: 403, data: { code: 'NOT_OWNER' } } }))
    if (url === '/api/v1/first-run/state') return reply({ success: true, checkpoint: s.checkpoint, appearance: s.appearance })
    if (url === '/api/v1/first-run/checkpoint' && method === 'PUT') { s.checkpoint = body; return reply({ success: true, checkpoint: body }) }
    if (url === '/api/v1/first-run/checkpoint' && method === 'DELETE') { s.checkpoint = { skipped: [], roots: [], setups: [] }; return reply({ success: true }) }
    if (url === '/api/v1/nav/list') return reply({ success: true, config: s.nav })
    if (url === '/api/v1/nav/config') {
      Object.assign(s.nav, body)
      if (body.title !== undefined) s.appearance.title = true
      if (body.layout !== undefined) s.appearance.layout = true
      return reply({ success: true })
    }
    if (url === '/api/v1/models/admin') {
      const ready = s.modelReady
      return reply({ success: true, adapters: [], presets: [],
        profiles: ready ? [{ id: 'p', provider_id: 'wippy.llm.openai_compat:provider', name: 'P', enabled: true, status: 'healthy' }] : [],
        models: ready ? [{ name: 'm', provider_id: 'wippy.llm.openai_compat:provider', provider_profile_id: 'p', source: 'discovered', enabled: true, capabilities: ['generate'] }] : [] })
    }
    if (url === '/api/v1/models/classes') return reply({ success: true, classes: s.modelReady ? [{ name: 'fast', declared: true, capability: 'generate', models: [{ name: 'm' }] }] : [] })
    if (url === '/api/v1/keeper/hub/dependencies') return reply({ success: true, dependencies: s.installed.map((component: string) => ({ id: component, component, namespace: 'app.deps', name: component, version: '1.0.0', installed: true })), modules: [] })
    if (url === '/api/v1/keeper/mcp/tokens') return reply({ success: true, count: s.tokens, tokens: [] })
    if (url === '/api/v1/keeper/registry/entries') return reply({ success: true, entries: [] })
    if (url === '/api/v1/keeper/hub/browse') return reply({ success: true, items: [], total: 0 })
    if (url === '/api/v1/hub/auth') return reply({ success: true, authenticated: false })
    if (url === '/api/v1/hub/first-boot') return reply({ success: true, configured: false, modules: [] })
    if (url === '/api/v1/keeper/hub/dependencies/uninstall') {
      if (s.uninstallFails) return Promise.reject(new Error('Network Error'))
      s.installed = s.installed.filter((c: string) => c !== 'kickside/first-run')
      return reply({ success: true })
    }
    return Promise.reject(Object.assign(new Error(`unexpected ${method} ${url}`), { response: { status: 404, data: {} } }))
  }
  return {
    api: {
      get: (url: string) => route('GET', url),
      post: (url: string, body?: unknown) => route('POST', url, body),
      put: (url: string, body?: unknown) => route('PUT', url, body),
      delete: (url: string) => route('DELETE', url),
    },
    host: { navigate: (path: string) => { backend.navigations.push(path) } },
    loadByTagName: async (tag: string) => { backend.loaded.push(tag) },
  }
})
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: App } = await import('./WizardApp.vue')

let wrapper: VueWrapper | null = null

async function open() {
  wrapper = mount(App, { attachTo: document.body })
  await settle()
  return wrapper
}

function heading() { return wrapper!.get('h1').text() }
async function settle() { for (let i = 0; i < 6; i++) await flushPromises() }
async function click(selector: string) { await wrapper!.get(selector).trigger('click'); await settle() }
async function clickText(text: string) {
  const button = wrapper!.findAll('button').find(b => b.text().trim() === text)
  if (!button) throw new Error(`no button ${text}: ${wrapper!.text()}`)
  await button.trigger('click')
  await settle()
}

// The Models element reports its outcome the way the real one does.
async function modelSetupReports(configured: boolean) {
  const element = wrapper!.element.querySelector('kickside-model-setup')
  if (!element) throw new Error('model setup element is not mounted')
  element.dispatchEvent(new CustomEvent('done', { detail: { status: configured ? 'completed' : 'skipped', model_configured: configured } }))
  await settle()
}

beforeEach(() => {
  reset()
  Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true })
})
afterEach(() => { wrapper?.unmount(); wrapper = null })

describe('setup wizard', () => {
  it('walks workspace, logo and layout, model, modules, agent and done in order', async () => {
    await open()
    expect(heading()).toBe('Name your workspace')
    expect(wrapper!.findAll('.fr-step-label').map(s => s.text())).toEqual(['Your account', 'Workspace', 'Logo and layout', 'AI model', 'Modules', 'External agent', 'Ready'])
    await wrapper!.get('#fr-workspace').setValue('Rivera Studio')
    expect(wrapper!.get('.fr-identity-name').text()).toBe('Rivera Studio')
    await click('[data-primary]')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { title: 'Rivera Studio' } })
    expect(heading()).toBe('Add your logo and choose a layout')
    await clickText('Skip for now')
    expect(heading()).toBe('Connect an AI model')
    expect(backend.loaded).toEqual(['kickside-model-setup'])
    await modelSetupReports(false)
    expect(heading()).toBe('Choose your modules')
    await clickText('Continue')
    expect(heading()).toBe('Connect an external agent')
    await clickText('Skip for now')
    expect(heading()).toBe('Your workspace is ready')
    expect(backend.state.checkpoint.skipped).toEqual(['branding', 'models', 'instruments', 'agent'])
  })

  it('resumes on the first unfinished step after a reload', async () => {
    backend.state.appearance.title = true
    backend.state.checkpoint = { skipped: ['branding'], roots: [], setups: [] }
    await open()
    expect(heading()).toBe('Connect an AI model')
    wrapper!.unmount()
    backend.state.checkpoint = { skipped: ['branding', 'models', 'instruments'], roots: [], setups: [] }
    await open()
    expect(heading()).toBe('Connect an external agent')
  })

  it('keeps Back and the rail to steps already reached', async () => {
    backend.state.appearance.title = true
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    await clickText('Back')
    expect(heading()).toBe('Name your workspace')
    const models = wrapper!.findAll('.fr-step').find(s => s.text().includes('AI model'))!
    expect(models.attributes('disabled')).toBeDefined()
  })

  it('removes first-run through Keeper on Enter workspace and opens the app', async () => {
    backend.state.appearance.title = true
    backend.state.checkpoint = { skipped: ['branding', 'models', 'instruments', 'agent'], roots: [], setups: [] }
    backend.state.installed = ['kickside/first-run']
    await open()
    expect(heading()).toBe('Your workspace is ready')
    await clickText('Enter workspace')
    const urls = backend.calls.map(c => `${c.method} ${c.url}`)
    expect(urls.indexOf('DELETE /api/v1/first-run/checkpoint')).toBeLessThan(urls.indexOf('POST /api/v1/keeper/hub/dependencies/uninstall'))
    expect(backend.calls).toContainEqual({ method: 'POST', url: '/api/v1/keeper/hub/dependencies/uninstall', body: { component: 'kickside/first-run' } })
    expect(backend.navigations).toEqual(['/'])
  })

  it('offers Retry when the uninstall response is lost and first-run remains', async () => {
    backend.state.appearance.title = true
    backend.state.checkpoint = { skipped: ['branding', 'models', 'instruments', 'agent'], roots: [], setups: [] }
    backend.state.installed = ['kickside/first-run']
    backend.state.uninstallFails = true
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.text()).toContain('Setup is still installed')
    expect(wrapper!.findAll('button').some(b => b.text() === 'Retry')).toBe(true)
    expect(backend.navigations).toEqual([])
    backend.state.uninstallFails = false
    await clickText('Retry')
    expect(backend.navigations).toEqual(['/'])
  })

  it('opens the workspace in the same tab on Finish later', async () => {
    await open()
    await wrapper!.get('.fr-rail-foot .fr-link').trigger('click')
    expect(backend.navigations).toEqual(['/'])
  })

  it('completes the model step when Models reports a configured model', async () => {
    backend.state.appearance.title = true
    backend.state.checkpoint = { skipped: ['branding'], roots: [], setups: [] }
    await open()
    expect(heading()).toBe('Connect an AI model')
    backend.state.modelReady = true
    await modelSetupReports(true)
    expect(heading()).toBe('Choose your modules')
  })

  it('tells another administrator that setup belongs to the owner', async () => {
    backend.state.notOwner = true
    await open()
    expect(heading()).toBe('Setup belongs to the workspace owner')
  })
})
