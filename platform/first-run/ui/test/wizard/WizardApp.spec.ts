// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { backend, type StoredCheckpoint } from '../support/wizardBackend.ts'

vi.mock('@wippy-fe/proxy', async () => (await import('../support/wizardBackend.ts')).proxyModule())
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: App } = await import('../../src/wizard/WizardApp.vue')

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
  backend.reset()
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

  it('puts focus on the step field so the owner types straight away', async () => {
    await open()
    expect(heading()).toBe('Name your workspace')
    expect(document.activeElement?.id).toBe('fr-workspace')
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
    expect(backend.calls.filter(c => c.url.startsWith('/api/v1/first-run/') && c.method !== 'GET')).toEqual([])
    expect(backend.calls).toContainEqual({ method: 'POST', url: '/api/v1/keeper/hub/dependencies/uninstall', body: { component: 'kickside/first-run' } })
    const cleared = backend.calls.findIndex(c => c.method === 'PUT' && c.url === '/api/v1/profile')
    expect(backend.calls[cleared]?.body).toEqual({ namespace: 'kickside.first-run', key: 'checkpoint', value: null })
    expect(cleared).toBeGreaterThan(backend.calls.findIndex(c => c.url === '/api/v1/keeper/hub/dependencies/uninstall'))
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
    expect(backend.calls.some(c => c.url === '/api/v1/profile')).toBe(false)
    expect(wrapper!.findAll('button').some(b => b.text() === 'Retry')).toBe(true)
    expect(backend.navigations).toEqual([])
    backend.state.uninstallFails = false
    await clickText('Retry')
    expect(backend.navigations).toEqual(['/'])
  })

  it('keeps the checkpoint when removal fails, so a reload resumes at Ready', async () => {
    const progress: StoredCheckpoint = { skipped: ['branding', 'models', 'instruments', 'agent'], roots: ['example/crm'], setups: [] }
    backend.state.appearance.title = true
    backend.state.checkpoint = progress
    backend.state.installed = ['kickside/first-run', 'example/crm']
    backend.state.uninstallFails = true
    await open()
    await clickText('Enter workspace')
    expect(wrapper!.text()).toContain('Setup is still installed')
    expect(backend.calls.some(c => c.method === 'DELETE')).toBe(false)
    expect(backend.state.checkpoint).toEqual(progress)
    wrapper!.unmount()
    await open()
    expect(heading()).toBe('Your workspace is ready')
    expect(wrapper!.text()).toContain('1 module installed')
  })

  it('offers Skip when model setup cannot load and records the skip', async () => {
    backend.state.appearance.title = true
    backend.state.checkpoint = { skipped: ['branding'], roots: [], setups: [] }
    backend.state.modelSetupFails = true
    await open()
    expect(heading()).toBe('Connect an AI model')
    expect(wrapper!.text()).toContain('Model setup could not load')
    await clickText('Skip for now')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/first-run/checkpoint', body: { skipped: ['branding', 'models'], roots: [], setups: {} } })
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
    expect(wrapper!.text()).toContain('PNG, JPG up to 2 MB')
    expect(wrapper!.get('input[type="file"]').attributes('accept')).toBe('image/png,.png,image/jpeg,.jpg,.jpeg')
    await click('[data-primary]')
    expect(backend.calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { layout: 'horizontal' } })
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
