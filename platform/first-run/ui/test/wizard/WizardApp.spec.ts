// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { backend } from '../support/wizardBackend.ts'

vi.mock('@wippy-fe/proxy', async () => (await import('../support/wizardBackend.ts')).proxyModule())
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: App } = await import('../../src/wizard/WizardApp.vue')

const SKIPPED_KEY = 'kickside.first-run.skipped:owner-1'
const CRM = 'example/crm'
const CRM_SETUP = 'example.crm:required_setup'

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

// The Models element reports its outcome the way the real one does.
async function modelSetupReports(configured: boolean) {
  const element = wrapper!.element.querySelector('kickside-model-setup')
  if (!element) throw new Error('model setup element is not mounted')
  element.dispatchEvent(new CustomEvent('done', { detail: { status: configured ? 'completed' : 'skipped', model_configured: configured } }))
  await settle()
}

function includeCrm() {
  backend.state.profiles = [{ id: 'base', title: 'Base', required: true, packages: [CRM] }]
}

beforeEach(() => {
  backend.reset()
  window.localStorage.clear()
  Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true })
})
afterEach(() => { wrapper?.unmount(); wrapper = null; vi.restoreAllMocks() })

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
    expect(storedSkips()).toEqual(['branding', 'models', 'agent'])
    expect(backend.calls.filter(c => c.url.startsWith('/api/v1/first-run/') && c.method !== 'GET')).toEqual([])
  })

  it('opens the steps only after the workspace identity is read', async () => {
    backend.state.nav.title = 'Acme'
    backend.navHeld = true
    await open()
    expect(wrapper!.find('#fr-workspace').exists()).toBe(false)
    expect(wrapper!.text()).toContain('Loading your workspace')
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
    expect(heading()).toBe('Connect an external agent')
    backend.state.tokens = 1
    await reload()
    expect(heading()).toBe('Your workspace is ready')
    expect(['Workspace', 'Logo and layout', 'AI model', 'Modules', 'External agent'].map(railState).every(c => c.includes('done'))).toBe(true)
    expect(window.localStorage.getItem(SKIPPED_KEY)).toBeNull()
  })

  it('remembers skips per signed-in user in this browser', async () => {
    backend.state.appearance.title = true
    await open()
    await clickText('Skip for now')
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
    await clickText('Skip for now')
    expect(heading()).toBe('Connect an AI model')
    await reload()
    expect(heading()).toBe('Add your logo and choose a layout')
  })

  it('keeps the modules step open until the included modules are installed and their setup is ready', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    await open()
    expect(heading()).toBe('Choose your modules')
    backend.state.installed = [CRM]
    backend.state.setups = { [CRM_SETUP]: { title: 'Connect the CRM', ready: false, applyFails: true } }
    await reload()
    expect(heading()).toBe('Choose your modules')
    expect(wrapper!.text()).toContain('Connect the CRM')
    await clickText('Finish setup')
    expect(wrapper!.text()).toContain('The provider rejected the setup.')
    expect(heading()).toBe('Choose your modules')
    backend.state.setups[CRM_SETUP].applyFails = false
    await clickText('Finish setup')
    expect(backend.calls).toContainEqual({ method: 'POST', url: '/api/v1/hub/required-setup', body: { descriptor: CRM_SETUP } })
    expect(wrapper!.text()).not.toContain('Connect the CRM')
    await clickText('Continue')
    expect(heading()).toBe('Connect an external agent')
    expect(railState('Modules')).toContain('done')
    expect(storedSkips()).toBeNull()
  })

  it('lets the owner skip required setup that does not finish', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    backend.state.installed = [CRM]
    backend.state.setups = { [CRM_SETUP]: { title: 'Connect the CRM', ready: false, applyFails: true } }
    await open()
    await clickText('Finish setup')
    expect(wrapper!.text()).toContain('Run the setup again, or skip it for now.')
    await clickText('Skip for now')
    expect(heading()).toBe('Connect an external agent')
    expect(storedSkips()).toEqual(['instruments'])
    expect(railState('Modules')).toContain('skipped')
  })

  it('moves one step for a repeated Continue while it checks the facts', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    includeCrm()
    await open()
    expect(heading()).toBe('Choose your modules')
    const next = button('Continue')
    await next.trigger('click')
    await next.trigger('click')
    await settle()
    expect(heading()).toBe('Connect an external agent')
  })

  it('keeps an issued token when the owner goes Back and returns', async () => {
    backend.state.appearance = { title: true, logo: false, layout: true }
    backend.state.modelReady = true
    await open()
    expect(heading()).toBe('Connect an external agent')
    await clickText('Issue a token')
    expect(wrapper!.text()).toContain('token-1')
    await clickText('Back')
    expect(heading()).toBe('Choose your modules')
    await clickText('Continue')
    expect(heading()).toBe('Connect an external agent')
    expect(wrapper!.text()).toContain('token-1')
  })

  it('keeps Back and the rail to steps already reached', async () => {
    backend.state.appearance.title = true
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    await clickText('Back')
    expect(heading()).toBe('Name your workspace')
    expect(document.activeElement?.id).toBe('fr-workspace')
    const models = wrapper!.findAll('.fr-step').find(s => s.text().includes('AI model'))!
    expect(models.attributes('disabled')).toBeDefined()
  })

  it('removes first-run through Keeper on Enter workspace and opens the app', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding', 'models', 'instruments', 'agent']))
    backend.state.installed = ['kickside/first-run']
    await open()
    expect(heading()).toBe('Your workspace is ready')
    await clickText('Enter workspace')
    expect(backend.calls.filter(c => c.method !== 'GET')).toEqual([
      { method: 'POST', url: '/api/v1/keeper/hub/dependencies/uninstall', body: { component: 'kickside/first-run' } },
    ])
    expect(backend.navigations).toEqual(['/'])
  })

  it('offers Retry when the uninstall response is lost and first-run remains', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding', 'models', 'instruments', 'agent']))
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

  it('resumes at Ready from facts when removal fails and the page reloads', async () => {
    includeCrm()
    backend.state.appearance = { title: true, logo: true, layout: true }
    backend.state.modelReady = true
    backend.state.tokens = 1
    backend.state.installed = ['kickside/first-run', CRM]
    backend.state.uninstallFails = true
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.text()).toContain('Setup is still installed')
    await reload()
    expect(heading()).toBe('Your workspace is ready')
    expect(wrapper!.text()).toContain('1 included module installed')
  })

  it('offers Skip when model setup cannot load and records the skip', async () => {
    backend.state.appearance.title = true
    window.localStorage.setItem(SKIPPED_KEY, JSON.stringify(['branding']))
    backend.state.modelSetupFails = true
    await open()
    expect(heading()).toBe('Connect an AI model')
    expect(wrapper!.text()).toContain('Model setup could not load')
    await clickText('Skip for now')
    expect(storedSkips()).toEqual(['branding', 'models'])
    expect(heading()).toBe('Choose your modules')
  })

  it('chooses the layout with native radios and shows the upload limits Appearance reports', async () => {
    backend.state.appearance.title = true
    await open()
    expect(heading()).toBe('Add your logo and choose a layout')
    const radios = wrapper!.findAll<HTMLInputElement>('input[type="radio"]')
    expect(radios.map(r => r.element.value)).toEqual(['vertical', 'horizontal'])
    expect(new Set(radios.map(r => r.attributes('name'))).size).toBe(1)
    expect(radios[0].element.checked).toBe(true)
    await radios[1].setValue(true)
    expect(radios[1].element.checked).toBe(true)
    expect(wrapper!.text()).toContain('PNG, JPG · up to 2 MB.')
    expect(wrapper!.get('input[type="file"]').attributes('accept')).toBe('image/png,.png,image/jpeg,.jpg,.jpeg')
    await click('[data-primary]')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { layout: 'horizontal' } })
    expect(heading()).toBe('Connect an AI model')
    expect(railState('Logo and layout')).toContain('done')
  })

  it('checks a chosen logo against the limits Appearance reports before uploading', async () => {
    backend.state.appearance.title = true
    backend.state.logoUpload = { ...backend.state.logoUpload, max_bytes: 1024 * 1024 }
    await open()
    const input = wrapper!.get<HTMLInputElement>('input[type="file"]')
    const choose = async (file: File) => {
      Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
      await input.trigger('change')
      await settle()
    }
    await choose(new File([new Uint8Array(1024 * 1024 + 1)], 'logo.png', { type: 'image/png' }))
    expect(wrapper!.text()).toContain('Choose an image up to 1 MB.')
    await choose(new File(['<svg/>'], 'logo.svg', { type: 'image/svg+xml' }))
    expect(wrapper!.text()).toContain('Choose a PNG, JPG image.')
    expect(backend.calls.some(c => c.url === '/api/v1/nav/logo')).toBe(false)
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

  it('tells another administrator that setup belongs to the owner', async () => {
    backend.state.notOwner = true
    await open()
    expect(heading()).toBe('Setup belongs to the workspace owner')
  })
})
