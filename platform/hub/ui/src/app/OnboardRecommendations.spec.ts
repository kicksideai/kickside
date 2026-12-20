// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { config, enableAutoUnmount, flushPromises as flushDom, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { ONBOARDING_PROFILE_TYPE } from '../onboardingProfiles.ts'
import OnboardRecommendations from './OnboardRecommendations.vue'

const fixture = vi.hoisted(() => ({
  get: vi.fn(), emit: vi.fn(),
  hub: {} as Record<string, ReturnType<typeof vi.fn>>,
}))

// @wippy-fe/proxy throws outside the Wippy host; the setup step reads its declarations through api.get.
vi.mock('@wippy-fe/proxy', () => ({ api: { get: fixture.get }, host: {}, on: vi.fn(() => () => {}), loadByTagName: vi.fn(() => Promise.resolve()) }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => ({ value: {} }), useEvents: () => fixture.emit, useHostVisibilityRefresh: () => ({ value: true }) }))
vi.mock('../keeper-hub.ts', async importOriginal => ({ ...await importOriginal<typeof import('../keeper-hub.ts')>(), keeperHub: () => fixture.hub }))

config.global.plugins.push(PrimeVuePlugin)
enableAutoUnmount(afterEach)
async function settle() { await flushDom(); await vi.advanceTimersByTimeAsync(300); await flushDom() }
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const declaration = (id: string, fields: Record<string, unknown>) => ({
  id, meta: { type: ONBOARDING_PROFILE_TYPE }, profile: id, placement: 'offer', title: id, description: `${id} offer`, icon: 'tabler:package', order: 10, ...fields,
})
const profiles = [
  declaration('track', { title: 'Track work', order: 10, selected: true,
    packages: [{ component: 'kickside/work', title: 'Work', parameters: [{ name: 'example.work:target_db', value: 'app:db' }] }, { component: 'kickside/inbox', title: 'Inbox' }],
    addons: [{ component: 'kickside/reports', title: 'Reports' }],
    choose_one: [{ id: 'board', title: 'Board', description: 'One board', options: [{ component: 'kickside/kanban', title: 'Kanban' }, { component: 'kickside/gantt', title: 'Gantt' }] }] }),
  declaration('write', { title: 'Write documents', order: 20, packages: [{ component: 'kickside/docs', title: 'Docs' }] }),
  declaration('gone', { title: 'Retired offer', order: 30, packages: [{ component: 'kickside/retired', title: 'Retired' }] }),
  declaration('core', { title: 'Core', placement: 'included', order: 40, packages: [{ component: 'kickside/core' }] }),
  declaration('hubspot', { title: 'HubSpot', placement: 'connection', group: 'CRM apps', needs_account: true, order: 50,
    packages: [{ component: 'kickside/hubspot', title: 'HubSpot' }] }),
]
const community = { full_name: 'butschster/bridge-telegram', display_name: 'Bridge', description: 'needs kickside/cron', visibility: 'public', latest_version: '0.3.1', status: 'published', type: 'library', keywords: ['bridge'] }
const catalog = ['work', 'inbox', 'reports', 'kanban', 'gantt', 'docs', 'core', 'hubspot', 'notes', 'journal'].map(name => ({
  full_name: `kickside/${name}`, display_name: name, description: `${name} package`, visibility: 'public', latest_version: '1.0.0', status: 'published', type: 'plugin', keywords: [name],
})).concat([community as never])

function seed(options: { installed?: string[]; catalogError?: Error; failInstall?: string[] } = {}) {
  vi.clearAllMocks()
  fixture.emit.mockReset()
  // The included core package is already installed on a setup step the administrator reaches.
  const installedNow = new Set(['kickside/core', ...(options.installed || [])])
  fixture.get.mockImplementation(async (url: string, { params }: { params: { id?: string } }) => url.endsWith('/entries')
    ? { data: { entries: profiles.map(({ id, meta }) => ({ id, meta })) } }
    : { data: { entry: profiles.find(entry => entry.id === params.id) } })
  Object.assign(fixture.hub, {
    listDependencies: vi.fn(async () => ({ dependencies: [], modules: [...installedNow].map(name => ({ name, version: '1.0.0', is_root: true })) })),
    authStatus: vi.fn(async () => ({ success: true, authenticated: false })),
    fetchAllByKeyword: vi.fn(async () => { if (options.catalogError) throw options.catalogError; return catalog }),
    browseModules: vi.fn(async ({ query }: { query: string }) => ({ items: catalog.filter(module => module.full_name === `kickside/${query}`) })),
    securityProjectionStatus: vi.fn(async () => ({ current: true })),
    planInstall: vi.fn(async (args: { component: string; parameters?: unknown[] }) => ({
      success: true, applicable: true, requirements: [],
      install_payload: { component: args.component, migration_policy: 'up', ...(args.parameters ? { parameters: args.parameters } : {}) },
    })),
    install: vi.fn(async (payload: { component: string }) => {
      if (options.failInstall?.includes(payload.component)) throw new Error('Install refused')
      installedNow.add(payload.component)
      return { success: true }
    }),
    installedRequiredSetups: vi.fn(async () => ({ success: true, setups: [] })),
    requiredSetupStatus: vi.fn(), applyRequiredSetup: vi.fn(),
  })
}

async function open() {
  const w = mount(OnboardRecommendations)
  await settle()
  return w
}
const buttons = (w: VueWrapper) => w.findAll('button')
const named = (w: VueWrapper, text: string) => buttons(w).find(b => b.text().includes(text))!
const action = (w: VueWrapper) => w.find('.obm-review-action')
const installs = () => fixture.hub.install.mock.calls.map(([payload]) => (payload as { component: string }).component)
const done = () => fixture.emit.mock.calls.filter(([name]) => name === 'done').map(([, payload]) => payload)

describe('Hub setup step: choosing modules', () => {
  beforeEach(() => seed())

  it('preselects the declared offers, lets the administrator deselect, and installs nothing until confirmed', async () => {
    const w = await open()
    const track = w.findAll('.obm-offer-head').find(b => b.text().includes('Track work'))!
    const write = w.findAll('.obm-offer-head').find(b => b.text().includes('Write documents'))!
    expect(track.attributes('aria-pressed')).toBe('true')
    expect(write.attributes('aria-pressed')).toBe('false')
    expect(w.find('.obm-review-summary').text()).toBe('2 packages will install')
    await track.trigger('click')
    expect(track.attributes('aria-pressed')).toBe('false')
    expect(w.find('.obm-review-summary').text()).toBe('Nothing new to install')
    await write.trigger('click')
    expect(w.findAll('.obm-review-list li').map(row => row.text())).toEqual(['Docs'])
    expect(fixture.hub.planInstall).not.toHaveBeenCalled()
    expect(installs()).toEqual([])
    expect(w.find('.obm-review-foot').text()).toContain('Nothing installs until you confirm.')
  })

  it('does not queue a package the catalog cannot provide and does not reinstall an installed one', async () => {
    seed({ installed: ['kickside/work'] })
    const w = await open()
    await w.findAll('.obm-offer-head').find(b => b.text().includes('Retired offer'))!.trigger('click')
    const missing = w.find('[aria-label="Not available"]')
    expect(missing.text()).toContain('kickside/retired will not install')
    const queued = w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())
    expect(queued).toEqual(['Inbox'])
    await action(w).trigger('click')
    await settle()
    expect(installs()).toEqual(['kickside/inbox'])
  })

  it('adds an add-on and the chosen option of a choice group, and drops them again', async () => {
    const w = await open()
    const list = () => w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())
    expect(list()).toEqual(['Work', 'Inbox'])
    await w.find('.obm-addon input').setValue(true)
    expect(list()).toContain('Reports')
    await w.find('input[type="radio"][value="kickside/gantt"]').setValue(true)
    expect(list()).toEqual(['Work', 'Inbox', 'Reports', 'Gantt'])
    await w.find('.obm-choice-option.is-later input').setValue(true)
    expect(list()).not.toContain('Gantt')
    await w.find('.obm-addon input').setValue(false)
    expect(list()).toEqual(['Work', 'Inbox'])
  })

  it('does not offer a community module that setup cannot install', async () => {
    const w = await open()
    await named(w, 'Browse everything').trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('9 available')
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).not.toContain('butschster/bridge-telegram')
  })

  it('adds connection apps and catalog packages to the same reviewed list', async () => {
    const w = await open()
    await w.find('[aria-label="Add HubSpot"]').trigger('click')
    expect(w.find('[aria-label="Remove HubSpot"]').text()).toContain('Added')
    await named(w, 'Browse everything').trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('9 available')
    await w.find('[aria-label="Add notes"]').trigger('click')
    expect(w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())).toEqual(['Work', 'Inbox', 'HubSpot', 'notes'])
    await w.find('input[type="search"]').setValue('journal')
    await settle()
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).toEqual(['kickside/journal'])
    await w.find('input[type="search"]').setValue('')
    await settle()
    await w.find('[aria-label="Remove notes"]').trigger('click')
    expect(w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())).toEqual(['Work', 'Inbox', 'HubSpot'])
  })
})

describe('Hub setup step: one selection across tabs', () => {
  beforeEach(() => seed())

  it('shows a module chosen under an offer as selected in Browse everything and leaves its removal to the offer', async () => {
    const w = await open()
    await named(w, 'Browse everything').trigger('click')
    const row = w.find('[aria-label="Remove work"]')
    expect(row.text()).toContain('Selected')
    expect(row.attributes('disabled')).toBeDefined()
    await w.findAll('.obm-offer-head').find(b => b.text().includes('Track work'))!.trigger('click')
    expect(w.find('[aria-label="Add work"]').text()).toContain('Add')
    expect(w.find('[aria-label="Add work"]').attributes('disabled')).toBeUndefined()
  })
})

describe('Hub setup step: installing', () => {
  beforeEach(() => seed())

  it('plans each package with its declared bindings, installs exactly what was planned, in order, then continues', async () => {
    const w = await open()
    expect(action(w).text()).toContain('Install 2 packages')
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.planInstall.mock.calls.map(([args]) => args)).toEqual([
      { component: 'kickside/work', migration_policy: 'up', parameters: [{ name: 'example.work:target_db', value: 'app:db' }] },
      { component: 'kickside/inbox', migration_policy: 'up' },
    ])
    expect(installs()).toEqual(['kickside/work', 'kickside/inbox'])
    expect(fixture.hub.install.mock.calls[0][0]).toEqual({ component: 'kickside/work', migration_policy: 'up', parameters: [{ name: 'example.work:target_db', value: 'app:db' }] })
    expect(w.findAll('[aria-label="Install progress"] li').map(row => row.text().replace(/\s+/g, ' ').trim())).toEqual(['Work Installed', 'Inbox Installed'])
    expect(w.find('.obm-review-summary').text()).toBe('2 of 2 installed')
    expect(action(w).text()).toContain('Continue')
    await action(w).trigger('click')
    expect(done()).toEqual([{ status: 'completed', installed_count: 2, profile: 'track', profiles: ['track'] }])
  })

  it('keeps going after a failed package and retries only the failed one', async () => {
    seed({ failInstall: ['kickside/work'] })
    const w = await open()
    await action(w).trigger('click')
    await settle()
    // The refused package was attempted first; the queue went on to the next one.
    expect(installs()).toEqual(['kickside/work', 'kickside/inbox'])
    const rows = w.findAll('[aria-label="Install progress"] li').map(row => row.text().replace(/\s+/g, ' ').trim())
    expect(rows).toEqual(['Work Install refusedFailed', 'Inbox Installed'])
    expect(action(w).text()).toContain('Retry failed')
    fixture.hub.install.mockImplementation(async (payload: { component: string }) => ({ success: true, component: payload.component }))
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.planInstall.mock.calls.map(([args]) => (args as { component: string }).component)).toEqual(['kickside/work', 'kickside/inbox', 'kickside/work'])
    expect(w.findAll('[aria-label="Install progress"] li').map(row => row.text().replace(/\s+/g, ' ').trim())).toEqual(['Work Installed', 'Inbox Installed'])
  })

  it('finishes as skipped when nothing is chosen and nothing was installed', async () => {
    const w = await open()
    await w.findAll('.obm-offer-head').find(b => b.text().includes('Track work'))!.trigger('click')
    expect(action(w).text()).toContain('Continue')
    await action(w).trigger('click')
    expect(done()).toEqual([{ status: 'skipped', installed_count: 0 }])
    expect(fixture.hub.install).not.toHaveBeenCalled()
  })
})

describe('Hub setup step: recommendations', () => {
  beforeEach(() => seed())

  async function recommend(w: VueWrapper, need = 'track notes and journal entries') {
    await named(w, 'Browse everything').trigger('click')
    await w.find('#obm-need').setValue(need)
    await named(w, 'Recommend').trigger('click')
    await settle()
  }

  it('adds only recommendations that exist in the live catalog and still waits for the explicit install', async () => {
    fixture.emit.mockImplementation((name: string, payload: { accept: () => void; respond: (value: unknown) => void }) => {
      if (name !== 'instrumentRecommendations') return
      payload.accept()
      payload.respond({ success: true, component_ids: ['kickside/notes', 'kickside/invented', 'KICKSIDE/JOURNAL'] })
    })
    const w = await open()
    await recommend(w)
    expect(w.find('.obm-recommendation-result').text()).toContain('2 packages added to your selection')
    expect(w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())).toEqual(['Work', 'Inbox', 'notes', 'journal'])
    expect(fixture.hub.install).not.toHaveBeenCalled()
    const request = fixture.emit.mock.calls.find(([name]) => name === 'instrumentRecommendations')![1] as { candidate_ids: string[] }
    expect(request.candidate_ids).toContain('kickside/notes')
    expect(request.candidate_ids).not.toContain('kickside/invented')
  })

  it('reports an unavailable assistant and offers the catalog match, which adds packages only on request', async () => {
    const w = await open()
    await recommend(w)
    const notice = w.find('.obm-recommendation-result')
    expect(notice.classes()).toContain('is-warning')
    expect(notice.text()).toContain('No configured AI model is available for this onboarding session.')
    expect(w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())).toEqual(['Work', 'Inbox'])
    await named(w, 'Match catalog instead').trigger('click')
    expect(w.find('.obm-recommendation-result').classes()).toContain('is-info')
    expect(w.find('.obm-recommendation-result').text()).toContain('matched from catalog metadata')
    const queued = w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())
    expect(queued.slice(0, 2)).toEqual(['Work', 'Inbox'])
    expect(queued.slice(2).sort()).toEqual(['journal', 'notes'])
    expect(fixture.hub.install).not.toHaveBeenCalled()
  })

  it('drops the catalog match notice once the matched packages leave the selection', async () => {
    const w = await open()
    await recommend(w)
    await named(w, 'Match catalog instead').trigger('click')
    expect(w.find('.obm-recommendation-result').text()).toContain('2 packages matched from catalog metadata')
    await w.find('[aria-label^="Remove notes"]').trigger('click')
    expect(w.find('.obm-recommendation-result').text()).toContain('1 package matched from catalog metadata')
    await w.find('[aria-label^="Remove journal"]').trigger('click')
    expect(w.findAll('[aria-label="Packages that will install"] li').map(row => row.text())).toEqual(['Work', 'Inbox'])
    expect(w.find('.obm-recommendation-result').exists()).toBe(false)
  })

  it('shows a typed assistant failure without changing the selection', async () => {
    fixture.emit.mockImplementation((name: string, payload: { accept: () => void; respond: (value: unknown) => void }) => {
      if (name !== 'instrumentRecommendations') return
      payload.accept()
      payload.respond({ success: false, code: 'MODEL_UNAVAILABLE', error: 'Model is offline' })
    })
    const w = await open()
    await recommend(w)
    expect(w.find('.obm-recommendation-result').text()).toContain('Model is offline')
    expect(w.findAll('[aria-label="Packages that will install"] li')).toHaveLength(2)
  })
})

describe('Hub setup step: catalog problems', () => {
  it('says the catalog could not be read and queues nothing the catalog has not confirmed', async () => {
    seed({ catalogError: new Error('Hub is unreachable') })
    const w = await open()
    expect(w.find('.obm-review-note.is-warn').text()).toContain('Hub is unreachable')
    expect(w.find('[aria-label="Not available"]').exists()).toBe(true)
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.install).not.toHaveBeenCalled()
  })
})
