// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import { backend } from '../support/wizardBackend.ts'

vi.mock('@wippy-fe/proxy', async () => (await import('../support/wizardBackend.ts')).proxyModule())
vi.mock('../../src/wizard/setupPage.ts', async () => (await import('../support/wizardBackend.ts')).setupPageModule())
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: App } = await import('../../src/wizard/WizardApp.vue')

const SKIPPED_KEY = 'kickside.first-run.skipped:owner-1'
const CRM = 'example/crm'
const CRM_SETUP = 'example.crm:required_setup'
const BRANDING = 'kickside-appearance-branding'
const MODEL_SETUP = 'kickside-model-setup'
const MODULES = 'kickside-onboard-modules'

let wrapper: VueWrapper | null = null

async function open() {
  wrapper = mount(App, { attachTo: document.body })
  await settle()
  return wrapper
}

async function reload() {
  wrapper!.unmount()
  await open()
}

function heading() { return wrapper!.get('h1').text() }
async function settle() { for (let i = 0; i < 8; i++) await flushPromises() }
async function click(selector: string) { await wrapper!.get(selector).trigger('click'); await settle() }
function button(text: string) {
  const found = wrapper!.findAll('button').find(b => b.text().trim() === text)
  if (!found) throw new Error(`no button ${text}: ${wrapper!.text()}`)
  return found
}
async function clickText(text: string) {
  await button(text).trigger('click')
  await settle()
}
function railState(label: string) {
  return wrapper!.findAll('.fr-step').find(s => s.text().includes(label))!.classes()
}
function storedSkips(): unknown {
  return JSON.parse(window.localStorage.getItem(SKIPPED_KEY) || 'null')
}

// A module's element reports an event the way the real one does.
async function elementReports(tag: string, event: string, detail?: unknown) {
  const element = wrapper!.element.querySelector(tag)
  if (!element) throw new Error(`${tag} is not mounted: ${wrapper!.text()}`)
  element.dispatchEvent(new CustomEvent(event, { detail }))
  await settle()
}

async function modelSetupReports(configured: boolean) {
  await elementReports(MODEL_SETUP, 'done', { status: configured ? 'completed' : 'skipped', model_configured: configured })
}

function includeCrm() {
  backend.state.profiles = [{ id: 'base', title: 'Base', placement: 'included', packages: [CRM] }]
}

beforeEach(() => {
  backend.reset()
  window.localStorage.clear()
  Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true })
})
afterEach(() => { wrapper?.unmount(); wrapper = null; vi.restoreAllMocks() })

describe('setup wizard', () => {
  it('shows the Finish setup splash again after the owner leaves setup unfinished', async () => {
    await open()
    expect(backend.calls).toContainEqual({ method: 'DELETE', url: '/api/v1/ui/splash/first_run_setup/seen', body: undefined })
  })

  it('walks workspace, logo and layout, model, modules, agent and done in order', async () => {
    await open()
    expect(heading()).toBe('Name your workspace')
    expect(wrapper!.findAll('.fr-step-label').map(s => s.text())).toEqual(['Your account', 'Workspace', 'Logo and layout', 'AI model', 'Modules', 'External agent', 'Ready'])
    await wrapper!.get('#fr-workspace').setValue('Rivera Studio')
    expect(wrapper!.get('.fr-identity-name').text()).toBe('Rivera Studio')
    await click('[data-primary]')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { title: 'Rivera Studio' } })
    expect(heading()).toBe('Add your logo and choose a layout')
    await elementReports(BRANDING, 'skip')
    expect(heading()).toBe('Connect an AI model')
    await modelSetupReports(false)
    expect(heading()).toBe('Choose your modules')
    await elementReports(MODULES, 'done', { status: 'completed', installed_count: 0 })
    expect(heading()).toBe('Connect an external agent')
    await clickText('Skip for now')
    expect(heading()).toBe('Your workspace is ready')
    expect(backend.loaded).toEqual([BRANDING, MODEL_SETUP, MODULES])
    expect(storedSkips()).toEqual(['branding', 'models', 'instruments', 'agent'])
    expect(backend.calls.filter(c => c.url.startsWith('/api/v1/first-run/') && c.method !== 'GET')).toEqual([])
  })

  it.each([
    ['shows the API error', Object.assign(new Error('Request failed'), {
      response: { status: 422, data: { error: { message: 'Choose a different workspace name.' } } },
    }), 'Choose a different workspace name.'],
    ['shows the exception message', new Error('Connection reset by peer'), 'Connection reset by peer'],
    ['shows the fallback when there is no message', { response: { status: 422, data: {} } },
      'The workspace name could not be saved. Try again.'],
  ])('%s when saving the workspace name', async (_scenario, cause, message) => {
    await open()
    vi.spyOn(api, 'put').mockRejectedValueOnce(cause)
    await wrapper!.get('#fr-workspace').setValue('Rivera Studio')
    await click('[data-primary]')
    expect(wrapper!.get('[role="alert"]').text()).toContain(message)
  })

  it('opens the steps only after the workspace identity is read', async () => {
    backend.state.nav.title = 'Acme'
    backend.navHeld = true
    await open()
    expect(wrapper!.find('#fr-workspace').exists()).toBe(false)
    expect(wrapper!.find('[role="status"]').exists()).toBe(true)
    backend.navHeld = false
    backend.releaseNav!()
    await settle()
    expect((wrapper!.get('#fr-workspace').element as HTMLInputElement).value).toBe('Acme')
  })

  it('puts focus on the step field so the owner types straight away', async () => {
    await open()
    expect(heading()).toBe('Name your workspace')
    expect(document.activeElement?.id).toBe('fr-workspace')
  })

  it('resumes each step from the facts its owner reports after a reload', async () => {
    includeCrm()
    await open()
    expect(heading()).toBe('Name your workspace')
    backend.state.appearance.title = true
    await reload()
    expect(heading()).toBe('Add your logo and choose a layout')
    backend.state.appearance.layout = true
    await reload()
    expect(heading()).toBe('Connect an AI model')
    backend.state.modelReady = true
    await reload()
    expect(heading()).toBe('Choose your modules')
    backend.state.installed = [CRM]
    await reload()
    expect(heading()).toBe('Choose your modules')
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['instruments']))
    await reload()
    expect(heading()).toBe('Connect an external agent')
    backend.state.tokens = [{}]
    await reload()
    expect(heading()).toBe('Your workspace is ready')
    expect(['Workspace', 'Logo and layout', 'AI model', 'Modules', 'External agent'].map(railState).every(c => c.includes('done'))).toBe(true)
    expect(storedSkips()).toEqual(['instruments'])
  })

  it('remembers skips per signed-in user in this browser', async () => {
    backend.state.appearance.title = true
    await open()
    await elementReports(BRANDING, 'skip')
    expect(heading()).toBe('Connect an AI model')
    expect(storedSkips()).toEqual(['branding'])
    await reload()
    expect(heading()).toBe('Connect an AI model')
    expect(railState('Logo and layout')).toContain('skipped')
    backend.state.me.id = 'owner-2'
    await reload()
    expect(heading()).toBe('Add your logo and choose a layout')
  })

  it('lets the owner skip for the session when the browser refuses storage', async () => {
    backend.state.appearance.title = true
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new DOMException('storage is disabled', 'SecurityError') })
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    await elementReports(BRANDING, 'skip')
    expect(heading()).toBe('Connect an AI model')
    await reload()
    expect(heading()).toBe('Add your logo and choose a layout')
  })

  it('completes the logo and layout step when Appearance reports a saved change and previews each edit', async () => {
    backend.state.appearance.title = true
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    await elementReports(BRANDING, 'change', { logo_url: '/logo.png', layout: 'horizontal' })
    expect(wrapper!.find('.fr-identity img').attributes('src')).toBe('/logo.png')
    backend.state.nav.logo_url = '/logo.png'
    backend.state.appearance.logo = true
    await elementReports(BRANDING, 'done', { changed: true })
    expect(heading()).toBe('Connect an AI model')
    expect(railState('Logo and layout')).toContain('done')
  })

  it('keeps the modules step open until the included modules are installed and the Hub reports their setup ready', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    await open()
    expect(heading()).toBe('Choose your modules')
    backend.state.installed = [CRM]
    backend.state.setups = { [CRM_SETUP]: { title: 'Connect the CRM', ready: false } }
    await reload()
    expect(heading()).toBe('Choose your modules')
    await elementReports(MODULES, 'done', { status: 'completed', installed_count: 1 })
    expect(heading()).toBe('Connect an external agent')
    expect(railState('Modules')).toContain('skipped')
    expect(storedSkips()).toEqual(['instruments'])
    backend.state.setups[CRM_SETUP].ready = true
    await reload()
    expect(railState('Modules')).toContain('done')
  })

  it('moves one step for a repeated done while it checks the facts', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    includeCrm()
    await open()
    expect(heading()).toBe('Choose your modules')
    const element = wrapper!.element.querySelector(MODULES)!
    element.dispatchEvent(new CustomEvent('done', { detail: { status: 'completed' } }))
    element.dispatchEvent(new CustomEvent('done', { detail: { status: 'completed' } }))
    await settle()
    expect(heading()).toBe('Connect an external agent')
  })

  it('answers the module picker\'s recommendation request through the setup endpoint once a model is ready', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    includeCrm()
    await open()
    const respond = vi.fn()
    const accept = vi.fn()
    await elementReports(MODULES, 'instrumentRecommendations', { need: 'Track leads', candidates: [{ component: CRM }], workspace_context: { configured_components: [] }, accept, respond })
    expect(accept).toHaveBeenCalled()
    expect(backend.calls).toContainEqual({ method: 'POST', url: '/api/v1/first-run/recommendations', body: { need: 'Track leads', candidates: [{ component: CRM }], workspace_context: { configured_components: [] } } })
    expect(respond).toHaveBeenCalledWith({ success: true, component_ids: [CRM] })
  })

  it("answers the module picker's model capability request from Models' list read", async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    backend.state.modelCapabilities = ['vision']
    includeCrm()
    await open()
    const respond = vi.fn()
    const accept = vi.fn()
    await elementReports(MODULES, 'instrumentModelCapabilities', { capabilities: ['vision', 'audio'], accept, respond })
    expect(accept).toHaveBeenCalled()
    expect(backend.calls).toContainEqual({ method: 'GET', url: '/api/v1/models/list', body: undefined })
    expect(respond).toHaveBeenCalledWith({ vision: true, audio: false })
  })

  it('keeps an issued token when the owner goes Back and returns', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['instruments']))
    await open()
    expect(heading()).toBe('Connect an external agent')
    await clickText('Issue a token')
    expect(wrapper!.text()).toContain('token-1')
    await clickText('Back')
    expect(heading()).toBe('Choose your modules')
    await elementReports(MODULES, 'done', { status: 'completed' })
    expect(heading()).toBe('Connect an external agent')
    expect(wrapper!.text()).toContain('token-1')
  })

  it('says the step is optional, gives a Claude Code command and holds Continue until the token is confirmed saved', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['instruments']))
    await open()
    expect(wrapper!.text()).toContain('Optional.')
    await clickText('Issue a token')
    expect(wrapper!.text()).toContain('claude mcp add --transport http kickside https://example.test/mcp --header "Authorization: Bearer token-1"')
    const next = () => wrapper!.get('[data-primary]').attributes('disabled')
    expect(next()).toBeDefined()
    await wrapper!.get('input[type="checkbox"]').setValue(true)
    expect(next()).toBeUndefined()
    await clickText('Cursor')
    expect(wrapper!.text()).toContain('.cursor/mcp.json')
  })

  it('completes the agent step from the issued token count', async () => {
    backend.state.appearance = { title: true, logo: true, layout: true }
    backend.state.modelReady = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['instruments']))
    await open()
    expect(heading()).toBe('Connect an external agent')
    backend.state.tokens.push({})
    await reload()
    expect(heading()).toBe('Your workspace is ready')
    expect(wrapper!.text()).toContain('1 agent token issued')
  })

  it('keeps Back and the rail to steps already reached', async () => {
    backend.state.appearance.title = true
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    await elementReports(BRANDING, 'back')
    expect(heading()).toBe('Name your workspace')
    expect(document.activeElement?.id).toBe('fr-workspace')
    const models = wrapper!.findAll('.fr-step').find(s => s.text().includes('AI model'))!
    expect(models.attributes('disabled')).toBeDefined()
  })

  it('closes setup and uninstalls first-run through Keeper on Enter workspace', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding', 'models', 'instruments', 'agent']))
    backend.state.installed = ['kickside/first-run']
    await open()
    expect(heading()).toBe('Your workspace is ready')
    backend.calls.length = 0
    await clickText('Enter workspace')
    expect(backend.calls.filter(c => c.method !== 'GET')).toEqual([
      { method: 'POST', url: '/api/v1/first-run/finish', body: undefined },
      { method: 'POST', url: '/api/v1/keeper/hub/dependencies/uninstall', body: { component: 'kickside/first-run' } },
    ])
    expect(backend.state.setupOpen).toBe(false)
    expect(backend.state.installed).toEqual([])
    expect(backend.navigations).toEqual(['/'])
  })

  it('shows that Keeper is applying changes and retries removal after setup closes', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding', 'models', 'instruments', 'agent']))
    backend.state.installed = ['kickside/first-run']
    backend.state.keeperApplying = true
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.get('[role=alert]').text()).toContain('Keeper is applying registry changes.')
    expect(backend.navigations).toEqual([])
    expect(backend.state.setupOpen).toBe(false)
    expect(backend.state.installed).toEqual(['kickside/first-run'])

    backend.state.keeperApplying = false
    await clickText('Retry')
    expect(backend.state.installed).toEqual([])
    expect(backend.navigations).toEqual(['/'])
  })

  it('offers Retry when completion fails and setup is still open', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding', 'models', 'instruments', 'agent']))
    backend.state.installed = ['kickside/first-run']
    backend.state.finishFails = true
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.text()).toContain('You can retry or open the workspace.')
    expect(wrapper!.findAll('button').some(b => b.text() === 'Retry')).toBe(true)
    expect(backend.navigations).toEqual([])
    backend.state.finishFails = false
    await clickText('Retry')
    expect(backend.navigations).toEqual(['/'])
  })

  it('resumes at Ready from facts when completion fails and the page reloads', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: true, layout: true }
    backend.state.modelReady = true
    backend.state.tokens = [{}]
    backend.state.installed = ['kickside/first-run', CRM]
    backend.state.finishFails = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['instruments']))
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.text()).toContain('You can retry or open the workspace.')
    await reload()
    expect(heading()).toBe('Your workspace is ready')
    expect(wrapper!.text()).toContain('1 built-in module that comes with every workspace is installed')
    expect(wrapper!.text()).toContain('KickSide runs only while the terminal that started it stays open')
    expect(wrapper!.text()).toContain('wippy run kickside/kickside -c --profile quickstart')
  })

  it('offers Skip when model setup cannot load and records the skip', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding']))
    backend.state.failingTags = [MODEL_SETUP]
    await open()
    expect(heading()).toBe('Connect an AI model')
    expect(wrapper!.text()).toContain('Model setup could not load')
    await clickText('Skip for now')
    expect(storedSkips()).toEqual(['branding', 'models'])
    expect(heading()).toBe('Choose your modules')
  })

  it('offers Skip when the module picker cannot load', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    includeCrm()
    backend.state.failingTags = [MODULES]
    await open()
    expect(wrapper!.text()).toContain('The module picker could not load')
    await clickText('Skip for now')
    expect(heading()).toBe('Connect an external agent')
    expect(storedSkips()).toEqual(['instruments'])
  })

  it('opens the workspace in the same tab on Finish later', async () => {
    await open()
    await wrapper!.get('.fr-rail-foot .fr-link').trigger('click')
    expect(backend.navigations).toEqual(['/'])
  })

  it('completes the model step when Models reports a configured model', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding']))
    await open()
    expect(heading()).toBe('Connect an AI model')
    backend.state.modelReady = true
    await modelSetupReports(true)
    expect(heading()).toBe('Choose your modules')
  })

  it('continues setup for any account the setup endpoints admit', async () => {
    backend.state.me = { ...backend.state.me, id: 'admin-2', email: 'admin@example.com' }
    await open()
    expect(heading()).toBe('Name your workspace')
  })

  it('sends an administrator of an established instance to the workspace', async () => {
    backend.state.setupOpen = false
    await open()
    expect(backend.navigations).toEqual(['/'])
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
    expect(backend.calls.some(c => c.url === '/api/v1/ui/splash/first_run_setup/seen')).toBe(false)
  })

  it('starts without the Models module and lets the owner skip the model step', async () => {
    backend.state.absent = ['/api/v1/models/readiness']
    backend.state.failingTags = ['kickside-model-setup']
    backend.state.appearance = { title: true, logo: false, layout: true }
    await open()
    expect(heading()).toBe('Connect an AI model')
    await clickText('Skip for now')
    expect(heading()).toBe('Choose your modules')
  })

  it('shows the request message and stops when the setup state read is refused', async () => {
    backend.state.forbidden = ['/api/v1/first-run/setup']
    await open()
    expect(heading()).toBe('Setup could not load')
    expect(wrapper!.text()).toContain('Request failed with status code 403')
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
  })

  it('keeps the step with the refusal when a step re-read answers 403', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding']))
    await open()
    expect(heading()).toBe('Connect an AI model')
    backend.state.forbidden = ['/api/v1/models/readiness']
    await modelSetupReports(true)
    expect(heading()).toBe('Connect an AI model')
    expect(wrapper!.text()).toContain('/api/v1/models/readiness is not allowed for this account.')
  })

  it('shows a later read\'s refusal as that read\'s error', async () => {
    backend.state.forbidden = ['/api/v1/keeper/mcp/tokens']
    await open()
    expect(heading()).toBe('Setup could not load')
    expect(wrapper!.text()).toContain('/api/v1/keeper/mcp/tokens is not allowed for this account.')
  })

  it('sends an owner still on the generated password to the password step on resume', async () => {
    backend.state.me.current_password_required = false
    await open()
    expect(backend.navigations).toEqual(['page:/setup'])
    expect(wrapper!.text()).toContain('Set your password first')
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
  })

  it('shows an error instead of completing the modules step when a profile cannot be read', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    backend.state.unreadableProfiles = ['base']
    await open()
    expect(heading()).toBe('Setup could not load')
    expect(wrapper!.text()).toContain('The registry could not read the entry.')
  })

  it('derives the included modules from every included profile, past one page and any display limit', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    backend.state.profiles = Array.from({ length: 130 }, (_, i) => ({
      id: `profile-${String(i).padStart(3, '0')}`, title: `Profile ${i}`, placement: i === 129 ? 'included' : 'offer', packages: i === 129 ? [CRM] : [],
    }))
    await open()
    expect(heading()).toBe('Choose your modules')
    expect(backend.calls.filter(c => c.url === '/api/v1/keeper/registry/entries')).toHaveLength(2)
    backend.state.installed = [CRM]
    await reload()
    expect(heading()).toBe('Choose your modules')
    await elementReports(MODULES, 'done', { status: 'completed', installed_count: 1 })
    expect(heading()).toBe('Connect an external agent')
  })
})
