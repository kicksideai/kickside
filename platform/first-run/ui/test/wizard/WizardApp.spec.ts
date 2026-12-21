// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import { backend } from '../support/wizardBackend.ts'

vi.mock('@wippy-fe/proxy', async () => (await import('../support/wizardBackend.ts')).proxyModule())
vi.mock('../../src/wizard/setupPage.ts', async () => (await import('../support/wizardBackend.ts')).setupPageModule())
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: App } = await import('../../src/wizard/WizardApp.vue')

const CRM = 'example/crm'
const CRM_SETUP = 'example.crm:required_setup'
const BRANDING = 'kickside-appearance-branding'
const MODEL_SETUP = 'kickside-model-setup'
const MODULES = 'kickside-onboard-modules'
const LABELS = ['Workspace name', 'Logo and layout', 'AI model', 'Modules', 'External agent']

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
function item(label: string) {
  const found = wrapper!.findAll('.fr-item').find(i => i.get('.fr-item-label').text() === label)
  if (!found) throw new Error(`no item ${label}: ${wrapper!.text()}`)
  return found
}
async function openItem(label: string) {
  await item(label).get('.fr-item-head').trigger('click')
  await settle()
}
function state(label: string) { return item(label).attributes('data-state') }
function expanded(label: string) { return item(label).get('.fr-item-head').attributes('aria-expanded') === 'true' }
function details() { return Object.fromEntries(LABELS.map(label => [label, item(label).get('.fr-item-detail').text()])) }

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
afterEach(() => { wrapper?.unmount(); wrapper = null; vi.restoreAllMocks(); vi.useRealTimers() })

describe('setup checklist', () => {
  it('leaves the welcome dialog as the owner answered it: opening the checklist clears no splash record', async () => {
    await open()
    expect(backend.calls.some(c => c.method === 'DELETE')).toBe(false)
  })

  it('is one page: a checklist of five optional items, no step sequence', async () => {
    await open()
    expect(wrapper!.get('h1').text()).toBe('Finish setting up your workspace')
    expect(wrapper!.findAll('h1')).toHaveLength(1)
    expect(wrapper!.findAll('.fr-item-label').map(s => s.text())).toEqual(LABELS)
    expect(wrapper!.find('.fr-rail').exists()).toBe(false)
    expect(wrapper!.find('.fr-step-count').exists()).toBe(false)
    expect(wrapper!.text()).not.toContain('Your account')
    expect(wrapper!.text()).not.toContain('Step 1')
    expect(wrapper!.findAll('.fr-finish button').map(b => b.text())).toEqual(['Back to workspace', 'Skip setup', 'Finish setup'])
  })

  it('shows what each item holds today when nothing was set', async () => {
    includeCrm()
    backend.state.installed = [CRM]
    await open()
    expect(LABELS.map(state)).toEqual(['optional', 'optional', 'optional', 'optional', 'optional'])
    expect(details()).toEqual({
      'Workspace name': 'KickSide',
      'Logo and layout': 'Default mark, sidebar navigation',
      'AI model': 'No model yet. Connect one in System → Models any time.',
      'Modules': '1 built-in module installed. Add more in System → Modules.',
      'External agent': 'None connected. Issue a token in MCP, in the sidebar, any time.',
    })
    expect(LABELS.some(expanded)).toBe(false)
    expect(backend.calls.filter(c => c.method !== 'GET' && !c.url.includes('/splash/'))).toEqual([])
  })

  it('says how many modules are built in and how many the person added', async () => {
    includeCrm()
    backend.state.profiles.push({ id: 'mcp', title: 'Connect your AI tool', placement: 'offer', packages: ['kickside/mcp'] })
    backend.state.installed = [CRM, 'kickside/core', 'kickside/mcp', 'kickside/picked']
    backend.state.installRun = { success: true, status: 'completed', id: 'r1', active: false, modules: [{ component: 'kickside/picked', status: 'installed' }] }
    await open()
    expect(details()['Modules']).toBe('1 built in, 2 added. Add more in System → Modules.')
  })

  it('does not carry the running note: the workspace shows it once', async () => {
    await open()
    expect(wrapper!.text()).not.toContain('Keep KickSide running')
    expect(wrapper!.text()).not.toContain('Ctrl+C')
  })

  it('opens one item at a time and closes it again', async () => {
    await open()
    await openItem('Workspace name')
    expect(expanded('Workspace name')).toBe(true)
    await openItem('AI model')
    expect(expanded('AI model')).toBe(true)
    expect(expanded('Workspace name')).toBe(false)
    await openItem('AI model')
    expect(expanded('AI model')).toBe(false)
  })

  it('saves the workspace name from its item and shows it in the header', async () => {
    await open()
    await openItem('Workspace name')
    expect(item('Workspace name').get('h2').text()).toBe('Name your workspace')
    expect(document.activeElement?.id).toBe('fr-workspace')
    await wrapper!.get('#fr-workspace').setValue('Rivera Studio')
    expect(wrapper!.get('.fr-identity-name').text()).toBe('Rivera Studio')
    await clickText('Save')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { title: 'Rivera Studio' } })
    expect(state('Workspace name')).toBe('done')
    expect(details()['Workspace name']).toBe('Rivera Studio')
    expect(expanded('Workspace name')).toBe(false)
  })

  it('keeps the workspace name field to what the owner typed', async () => {
    await open()
    await openItem('Workspace name')
    await wrapper!.get('#fr-workspace').setValue('   ')
    expect(button('Save').attributes('disabled')).toBeDefined()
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
    await openItem('Workspace name')
    vi.spyOn(api, 'put').mockRejectedValueOnce(cause)
    await wrapper!.get('#fr-workspace').setValue('Rivera Studio')
    await clickText('Save')
    expect(wrapper!.get('[role="alert"]').text()).toContain(message)
    expect(expanded('Workspace name')).toBe(true)
  })

  it('opens the items only after the workspace identity is read', async () => {
    backend.state.nav.title = 'Acme'
    backend.navHeld = true
    await open()
    expect(wrapper!.find('.fr-item').exists()).toBe(false)
    expect(wrapper!.find('[role="status"]').exists()).toBe(true)
    backend.navHeld = false
    backend.releaseNav!()
    await settle()
    await openItem('Workspace name')
    expect((wrapper!.get('#fr-workspace').element as HTMLInputElement).value).toBe('Acme')
  })

  it('reads each item from the facts its owner reports after a reload', async () => {
    includeCrm()
    await open()
    expect(LABELS.map(state)).toEqual(['optional', 'optional', 'optional', 'optional', 'optional'])
    backend.state.appearance.title = true
    backend.state.nav.title = 'Rivera Studio'
    await reload()
    expect(state('Workspace name')).toBe('done')
    backend.state.appearance.layout = true
    await reload()
    expect(state('Logo and layout')).toBe('done')
    backend.state.modelReady = true
    await reload()
    expect(state('AI model')).toBe('done')
    backend.state.installed = [CRM]
    await reload()
    expect(state('Modules')).toBe('optional')
    backend.state.modulesReviewed = true
    await reload()
    expect(state('Modules')).toBe('done')
    backend.state.tokens = [{}]
    await reload()
    expect(LABELS.map(state)).toEqual(['done', 'done', 'done', 'done', 'done'])
    expect(details()['External agent']).toBe('1 agent token issued')
  })

  it('completes logo and layout when Appearance reports a saved change and previews each edit', async () => {
    await open()
    await openItem('Logo and layout')
    expect(item('Logo and layout').get('h2').text()).toBe('Add your logo and choose a layout')
    await elementReports(BRANDING, 'change', { logo_url: '/logo.png', layout: 'horizontal' })
    expect(wrapper!.find('.fr-identity img').attributes('src')).toBe('/logo.png')
    backend.state.nav.logo_url = '/logo.png'
    backend.state.appearance.logo = true
    await elementReports(BRANDING, 'done', { changed: true })
    expect(state('Logo and layout')).toBe('done')
    expect(expanded('Logo and layout')).toBe(false)
    expect(details()['Logo and layout']).toBe('Your logo, sidebar navigation')
  })

  it('shows the saved identity again when the owner leaves logo and layout unchanged', async () => {
    await open()
    await openItem('Logo and layout')
    await elementReports(BRANDING, 'change', { logo_url: '/logo.png', layout: 'horizontal' })
    expect(wrapper!.find('.fr-identity img').exists()).toBe(true)
    await elementReports(BRANDING, 'skip')
    expect(wrapper!.find('.fr-identity img').exists()).toBe(false)
    expect(expanded('Logo and layout')).toBe(false)
    expect(state('Logo and layout')).toBe('optional')
  })

  it('completes the model when Models reports a configured model', async () => {
    await open()
    await openItem('AI model')
    expect(item('AI model').get('h2').text()).toBe('Connect an AI model')
    backend.state.modelReady = true
    await modelSetupReports(true)
    expect(state('AI model')).toBe('done')
    expect(expanded('AI model')).toBe(false)
  })

  it('leaves the model optional when the owner closes Models without one', async () => {
    await open()
    await openItem('AI model')
    await modelSetupReports(false)
    expect(state('AI model')).toBe('optional')
    expect(expanded('AI model')).toBe(false)
  })

  it('offers Close when model setup cannot load, and starts without the Models module', async () => {
    backend.state.absent = ['/api/v1/models/readiness']
    backend.state.failingTags = [MODEL_SETUP]
    await open()
    expect(state('AI model')).toBe('optional')
    await openItem('AI model')
    expect(wrapper!.text()).toContain('Model setup could not load')
    await clickText('Close')
    expect(expanded('AI model')).toBe(false)
  })

  it('offers Close when the module picker cannot load', async () => {
    includeCrm()
    backend.state.failingTags = [MODULES]
    await open()
    await openItem('Modules')
    expect(wrapper!.text()).toContain('The module picker could not load')
    await clickText('Close')
    expect(expanded('Modules')).toBe(false)
  })

  it('marks the modules done once the owner went through the picker, and stores it in the workspace', async () => {
    includeCrm()
    backend.state.installed = [CRM]
    await open()
    expect(state('Modules')).toBe('optional')
    await openItem('Modules')
    await elementReports(MODULES, 'done', { status: 'completed', installed_count: 0 })
    expect(state('Modules')).toBe('done')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/settings', body: { namespace: 'kickside.first-run', key: 'modules_reviewed', value: true } })
    expect(backend.state.modulesReviewed).toBe(true)
    window.localStorage.clear()
    await reload()
    expect(state('Modules')).toBe('done')
  })

  it('keeps the module item open with the error when the progress cannot be stored', async () => {
    includeCrm()
    backend.state.installed = [CRM]
    await open()
    await openItem('Modules')
    vi.spyOn(api, 'put').mockRejectedValueOnce(new Error('Connection reset by peer'))
    await elementReports(MODULES, 'done', { status: 'completed' })
    expect(expanded('Modules')).toBe(true)
    expect(wrapper!.get('[role="alert"]').text()).toContain('Connection reset by peer')
    expect(state('Modules')).toBe('optional')
  })

  it('asks for attention while an installed module has a required setup open', async () => {
    includeCrm()
    backend.state.installed = [CRM]
    backend.state.setups = { [CRM_SETUP]: { title: 'Connect the CRM', ready: false } }
    await open()
    expect(state('Modules')).toBe('attention')
    expect(details().Modules).toBe('1 required setup to finish in System → Modules')
    await openItem('Modules')
    backend.state.setups[CRM_SETUP].ready = true
    await elementReports(MODULES, 'done', { status: 'completed', installed_count: 1 })
    expect(state('Modules')).toBe('done')
    expect(expanded('Modules')).toBe(false)
  })

  it('shows module installs that kept going after setup was left, and holds Finish setup until they end', async () => {
    // Only the poll timer is faked; the promise flushes keep running.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    backend.state.installRun = { success: true, id: 'run-1', status: 'running', active: true, modules: [
      { component: CRM, status: 'installed' }, { component: 'example/docs', status: 'installing' }] }
    await open()
    expect(state('Modules')).toBe('installing')
    expect(item('Modules').find('.fr-item-marker .fr-spin').exists()).toBe(true)
    expect(expanded('Modules')).toBe(true)
    expect(details().Modules).toBe('Installing 1 of 2 modules')
    for (const label of ['Skip setup', 'Finish setup']) expect(button(label).attributes('disabled')).toBeDefined()
    expect(wrapper!.text()).toContain('Modules are still installing.')
    backend.state.installRun = { success: true, id: 'run-1', status: 'failed', active: false, modules: [
      { component: CRM, status: 'installed' }, { component: 'example/docs', status: 'failed', code: 'MIGRATIONS_FAILED' }] }
    backend.state.installed = [CRM]
    await vi.advanceTimersByTimeAsync(2000)
    await settle()
    expect(details().Modules).toBe('1 module failed to install. Open Modules to retry.')
    for (const label of ['Skip setup', 'Finish setup']) expect(button(label).attributes('disabled')).toBeUndefined()
  })

  it('reads the install run again when the module picker announces a change', async () => {
    await open()
    expect(details().Modules).not.toContain('Installing')
    backend.state.installRun = { success: true, id: 'run-2', status: 'running', active: false, modules: [
      { component: CRM, status: 'pending' }] }
    window.dispatchEvent(new CustomEvent('kickside:install-run-changed'))
    await settle()
    expect(details().Modules).toBe('The module install stopped. Open Modules to resume it.')
    expect(state('Modules')).toBe('attention')
  })

  it('reads the modules once for a repeated done while it checks the facts', async () => {
    includeCrm()
    await open()
    await openItem('Modules')
    const element = wrapper!.element.querySelector(MODULES)!
    const reads = () => backend.calls.filter(c => c.url === '/api/v1/hub/required-setups').length
    const before = reads()
    element.dispatchEvent(new CustomEvent('done', { detail: { status: 'completed' } }))
    element.dispatchEvent(new CustomEvent('done', { detail: { status: 'completed' } }))
    await settle()
    expect(reads() - before).toBe(1)
  })

  it('answers the module picker\'s recommendation request through the setup endpoint once a model is ready', async () => {
    backend.state.modelReady = true
    includeCrm()
    await open()
    await openItem('Modules')
    const respond = vi.fn()
    const accept = vi.fn()
    await elementReports(MODULES, 'instrumentRecommendations', { need: 'Track leads', candidates: [{ component: CRM }], workspace_context: { configured_components: [] }, accept, respond })
    expect(accept).toHaveBeenCalled()
    expect(backend.calls).toContainEqual({ method: 'POST', url: '/api/v1/first-run/recommendations', body: { need: 'Track leads', candidates: [{ component: CRM }], workspace_context: { configured_components: [] } } })
    expect(respond).toHaveBeenCalledWith({ success: true, component_ids: [CRM] })
  })

  it("answers the module picker's model capability request from Models' list read", async () => {
    backend.state.modelReady = true
    backend.state.modelCapabilities = ['vision']
    includeCrm()
    await open()
    await openItem('Modules')
    const respond = vi.fn()
    const accept = vi.fn()
    await elementReports(MODULES, 'instrumentModelCapabilities', { capabilities: ['vision', 'audio'], accept, respond })
    expect(accept).toHaveBeenCalled()
    expect(backend.calls).toContainEqual({ method: 'GET', url: '/api/v1/models/list', body: undefined })
    expect(respond).toHaveBeenCalledWith({ vision: true, audio: false })
  })

  it('keeps an issued token when the owner closes the item and opens it again', async () => {
    await open()
    await openItem('External agent')
    await clickText('Issue a token')
    expect(wrapper!.text()).toContain('token-1')
    await openItem('External agent')
    expect(expanded('External agent')).toBe(false)
    await openItem('External agent')
    expect(wrapper!.text()).toContain('token-1')
  })

  it('says the item is optional, gives a Claude Code command and holds Continue until the token is confirmed saved', async () => {
    await open()
    await openItem('External agent')
    expect(wrapper!.text()).toContain('Optional.')
    await clickText('Issue a token')
    expect(wrapper!.text()).toContain('claude mcp add --transport http kickside https://example.test/mcp --header "Authorization: Bearer token-1"')
    const next = () => item('External agent').get('[data-primary]').attributes('disabled')
    expect(next()).toBeDefined()
    await wrapper!.get('input[type="checkbox"]').setValue(true)
    expect(next()).toBeUndefined()
    await clickText('Cursor')
    expect(wrapper!.text()).toContain('.cursor/mcp.json')
    await click('[data-primary]')
    expect(state('External agent')).toBe('done')
    expect(expanded('External agent')).toBe(false)
    expect(details()['External agent']).toBe('1 agent token issued')
  })

  it('closes the agent item without a token on Close', async () => {
    await open()
    await openItem('External agent')
    await clickText('Close')
    expect(expanded('External agent')).toBe(false)
    expect(state('External agent')).toBe('optional')
    expect(backend.state.tokens).toEqual([])
  })

  it('opens the workspace in the same tab on Back to workspace and leaves setup open', async () => {
    await open()
    await clickText('Back to workspace')
    expect(backend.navigations).toEqual(['/'])
    expect(backend.calls.some(c => c.url === '/api/v1/first-run/finish')).toBe(false)
  })

  it.each(['Finish setup', 'Skip setup'])('closes setup and uninstalls first-run through Keeper on %s', async (label) => {
    backend.state.installed = ['kickside/first-run']
    await open()
    backend.calls.length = 0
    await clickText(label)
    expect(backend.calls.filter(c => c.method !== 'GET')).toEqual([
      { method: 'POST', url: '/api/v1/first-run/finish', body: undefined },
      { method: 'POST', url: '/api/v1/keeper/hub/dependencies/uninstall', body: { component: 'kickside/first-run' } },
    ])
    expect(backend.state.setupOpen).toBe(false)
    expect(backend.state.installed).toEqual([])
    expect(backend.navigations).toEqual(['/'])
  })

  it('keeps the items already set up when the rest is skipped', async () => {
    backend.state.installed = ['kickside/first-run']
    backend.state.tokens.push({})
    await open()
    expect(state('External agent')).toBe('done')
    await clickText('Skip setup')
    expect(backend.state.tokens).toHaveLength(1)
    expect(backend.navigations).toEqual(['/'])
  })

  it('shows that Keeper is applying changes and retries removal after setup closes', async () => {
    backend.state.installed = ['kickside/first-run']
    backend.state.keeperApplying = true
    await open()
    await clickText('Finish setup')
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
    backend.state.installed = ['kickside/first-run']
    backend.state.finishFails = true
    await open()
    await clickText('Finish setup')
    expect(wrapper!.text()).toContain('You can retry or open the workspace.')
    expect(wrapper!.findAll('button').some(b => b.text() === 'Retry')).toBe(true)
    expect(backend.navigations).toEqual([])
    backend.state.finishFails = false
    await clickText('Retry')
    expect(backend.navigations).toEqual(['/'])
  })

  it('continues setup for any account the setup endpoints admit', async () => {
    backend.state.me = { ...backend.state.me, id: 'admin-2', email: 'admin@example.com' }
    await open()
    expect(wrapper!.get('h1').text()).toBe('Finish setting up your workspace')
  })

  it('sends an administrator of an established instance to the workspace', async () => {
    backend.state.setupOpen = false
    await open()
    expect(backend.navigations).toEqual(['/'])
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
  })

  it('sends an account without setup access to the workspace and shows it nothing of setup', async () => {
    backend.state.forbidden = ['/api/v1/first-run/setup']
    await open()
    expect(backend.navigations).toEqual(['/'])
    expect(wrapper!.text()).not.toMatch(/set\s?up/i)
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
  })

  it('keeps the item open with the refusal when a re-read answers 403', async () => {
    await open()
    await openItem('AI model')
    backend.state.forbidden = ['/api/v1/models/readiness']
    await modelSetupReports(true)
    expect(expanded('AI model')).toBe(true)
    expect(wrapper!.text()).toContain('/api/v1/models/readiness is not allowed for this account.')
  })

  it('shows a later read\'s refusal as that read\'s error', async () => {
    backend.state.forbidden = ['/api/v1/keeper/mcp/tokens']
    await open()
    expect(wrapper!.get('h1').text()).toBe('Setup could not load')
    expect(wrapper!.text()).toContain('/api/v1/keeper/mcp/tokens is not allowed for this account.')
  })

  it('sends an owner still on the generated password to the password step on resume', async () => {
    backend.state.me.current_password_required = false
    await open()
    expect(backend.navigations).toEqual(['page:/setup'])
    expect(wrapper!.text()).toContain('Set your password first')
    expect(backend.calls.some(c => c.url === '/api/v1/keeper/hub/dependencies')).toBe(false)
  })

  it('shows an error instead of a module state when a profile cannot be read', async () => {
    includeCrm()
    backend.state.unreadableProfiles = ['base']
    await open()
    expect(wrapper!.get('h1').text()).toBe('Setup could not load')
    expect(wrapper!.text()).toContain('The registry could not read the entry.')
  })

  it('derives the included modules from every included profile, past one page and any display limit', async () => {
    backend.state.profiles = Array.from({ length: 130 }, (_, i) => ({
      id: `profile-${String(i).padStart(3, '0')}`, title: `Profile ${i}`, placement: i === 129 ? 'included' : 'offer', packages: i === 129 ? [CRM] : [],
    }))
    await open()
    expect(state('Modules')).toBe('optional')
    expect(backend.calls.filter(c => c.url === '/api/v1/keeper/registry/entries')).toHaveLength(2)
    backend.state.installed = [CRM]
    backend.state.modulesReviewed = true
    await reload()
    expect(state('Modules')).toBe('done')
  })
})
