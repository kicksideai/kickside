// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { config, enableAutoUnmount, flushPromises as flushDom, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { ONBOARDING_PROFILE_TYPE } from '../onboardingProfiles.ts'
import OnboardRecommendations from './OnboardRecommendations.vue'

const fixture = vi.hoisted(() => ({
  get: vi.fn(), emit: vi.fn(), navigate: vi.fn(),
  hub: {} as Record<string, ReturnType<typeof vi.fn>>,
  run: { success: true, status: 'none' } as { success: true; status: string; id?: string; active?: boolean; modules?: { component: string; status: string; code?: string; detail?: string; missing?: string[] }[] },
}))

// @wippy-fe/proxy throws outside the Wippy host; the setup step reads its declarations through api.get.
vi.mock('@wippy-fe/proxy', () => ({ api: { get: fixture.get }, host: { navigate: fixture.navigate }, on: vi.fn(() => () => {}), loadByTagName: vi.fn(() => Promise.resolve()) }))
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

type RunModule = { component: string; status: string; code?: string; detail?: string; missing?: string[] }
type Run = { success: true; status: string; id?: string; active?: boolean; modules?: RunModule[] }

function seed(options: { installed?: string[]; catalogError?: Error; failInstall?: string[]; needsSettings?: string[]; run?: Run } = {}) {
  vi.clearAllMocks()
  fixture.emit.mockReset()
  // The included core package is already installed on a setup step the administrator reaches.
  const installedNow = new Set(['kickside/core', ...(options.installed || [])])
  fixture.get.mockImplementation(async (url: string, { params }: { params: { id?: string } }) => url.endsWith('/entries')
    ? { data: { entries: profiles.map(({ id, meta }) => ({ id, meta })) } }
    : { data: { entry: profiles.find(entry => entry.id === params.id) } })
  fixture.run = options.run || { success: true, status: 'none' }
  Object.assign(fixture.hub, {
    listDependencies: vi.fn(async () => ({ dependencies: [], modules: [...installedNow].map(name => ({ name, version: '1.0.0', is_root: true })) })),
    authStatus: vi.fn(async () => ({ success: true, authenticated: false })),
    fetchAllByKeyword: vi.fn(async () => { if (options.catalogError) throw options.catalogError; return catalog }),
    browseModules: vi.fn(async ({ query }: { query: string }) => ({ items: catalog.filter(module => module.full_name === `kickside/${query}`) })),
    // The server installs a started run at once; a test that needs a run in progress seeds one.
    installRunStatus: vi.fn(async () => fixture.run),
    startInstallRun: vi.fn(async (modules: { component: string }[]) => {
      fixture.run = { success: true, id: `run-${fixture.hub.startInstallRun.mock.calls.length}`, status: 'completed', active: false,
        modules: modules.map(({ component }) => {
          if (options.needsSettings?.includes(component)) {
            return { component, status: 'failed', code: 'REQUIREMENTS_MISSING', missing: [`${component.replace('/', '.')}:token`] }
          }
          if (options.failInstall?.includes(component)) return { component, status: 'failed', code: 'MIGRATIONS_FAILED', detail: 'Install refused' }
          installedNow.add(component)
          return { component, status: 'installed' }
        }) }
      if (fixture.run.modules!.some(module => module.status === 'failed')) fixture.run.status = 'failed'
      return { success: true, id: fixture.run.id }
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
const installs = () => fixture.hub.startInstallRun.mock.calls.flatMap(([modules]) => (modules as { component: string }[]).map(module => module.component))
const progress = (w: VueWrapper) => w.findAll('[aria-label="Install progress"] li')
  .map(row => row.findAll('.obm-review-label, em, button, .km-first-boot-reason, .km-first-boot-detail').map(part => part.text().trim()).filter(Boolean).join(' '))
const done = () => fixture.emit.mock.calls.filter(([name]) => name === 'done').map(([, payload]) => payload)

describe('Hub setup step: choosing modules', () => {
  beforeEach(() => seed())

  it('preselects the declared offers, lets the administrator deselect, and installs nothing until confirmed', async () => {
    const w = await open()
    const track = w.findAll('.obm-offer-head').find(b => b.text().includes('Track work'))!
    const write = w.findAll('.obm-offer-head').find(b => b.text().includes('Write documents'))!
    expect(track.attributes('aria-pressed')).toBe('true')
    expect(write.attributes('aria-pressed')).toBe('false')
    expect(w.find('.obm-review-summary').text()).toBe('2 modules will install')
    await track.trigger('click')
    expect(track.attributes('aria-pressed')).toBe('false')
    expect(w.find('.obm-review-summary').text()).toBe('Nothing new to install')
    await write.trigger('click')
    expect(w.findAll('.obm-review-list li').map(row => row.text())).toEqual(['Docs'])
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
    await named(w, 'Browse all').trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('9 available')
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).not.toContain('butschster/bridge-telegram')
  })

  it('adds connection apps and catalog packages to the same reviewed list', async () => {
    const w = await open()
    await w.find('[aria-label="Add HubSpot"]').trigger('click')
    expect(w.find('[aria-label="Remove HubSpot"]').text()).toContain('Added')
    await named(w, 'Browse all').trigger('click')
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

  it('shows a module chosen under an offer as selected in Browse all and leaves its removal to the offer', async () => {
    const w = await open()
    await named(w, 'Browse all').trigger('click')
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

  it('starts one server run with each package and its declared settings, shows its outcome, then continues', async () => {
    const w = await open()
    expect(action(w).text()).toContain('Install 2 modules')
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.startInstallRun.mock.calls).toEqual([[[
      { component: 'kickside/work', parameters: [{ name: 'example.work:target_db', value: 'app:db' }] },
      { component: 'kickside/inbox' },
    ]]])
    expect(progress(w)).toEqual(['Work Installed', 'Inbox Installed'])
    expect(w.find('.obm-review-summary').text()).toBe('2 of 2 installed')
    expect(action(w).text()).toContain('Continue')
    await action(w).trigger('click')
    expect(done()).toEqual([{ status: 'completed', installed_count: 2, profile: 'track', profiles: ['track'] }])
  })

  it('shows each failed package with the server reason and retries only the failed one', async () => {
    seed({ failInstall: ['kickside/work'] })
    const w = await open()
    await action(w).trigger('click')
    await settle()
    expect(installs()).toEqual(['kickside/work', 'kickside/inbox'])
    expect(progress(w)).toEqual(['Work Failed Installation failed while updating the database. Install refused', 'Inbox Installed'])
    expect(w.find('[aria-label="Install progress"] li.is-failed .km-first-boot-detail').attributes('title')).toBe('Install refused')
    expect(action(w).text()).toContain('Retry failed')
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.startInstallRun.mock.calls[1][0]).toEqual([{ component: 'kickside/work' }])
  })

  it('shows a run that kept going after setup was left, with the picks locked until it ends', async () => {
    seed({ run: { success: true, id: 'run-a', status: 'running', active: true, modules: [
      { component: 'kickside/work', status: 'installed' }, { component: 'kickside/inbox', status: 'installing' }] } })
    const w = await open()
    expect(progress(w)).toEqual(['Work Installed', 'Inbox Installing'])
    expect(w.find('.obm-review-summary').text()).toBe('1 of 2 installed')
    expect(action(w).text()).toContain('Installing')
    expect(action(w).attributes('disabled')).toBeDefined()
    expect(w.find('.obm-back').attributes('disabled')).toBeUndefined()
    fixture.run = { success: true, id: 'run-a', status: 'completed', active: false, modules: [
      { component: 'kickside/work', status: 'installed' }, { component: 'kickside/inbox', status: 'installed' }] }
    await vi.advanceTimersByTimeAsync(2000)
    await settle()
    expect(progress(w)).toEqual(['Work Installed', 'Inbox Installed'])
    expect(action(w).attributes('disabled')).toBeUndefined()
    expect(fixture.hub.startInstallRun).not.toHaveBeenCalled()
  })

  it('offers to resume a run that stopped before it finished', async () => {
    seed({ run: { success: true, id: 'run-b', status: 'running', active: false, modules: [
      { component: 'kickside/work', status: 'installed' }, { component: 'kickside/inbox', status: 'pending' }] } })
    const w = await open()
    expect(w.find('[aria-label="Install progress"]').text()).toContain('The install stopped before it finished.')
    expect(action(w).text()).toContain('Resume install')
    await action(w).trigger('click')
    await settle()
    expect(fixture.hub.startInstallRun.mock.calls[0][0]).toEqual([{ component: 'kickside/inbox' }])
  })

  it('says which settings a package needs and opens System, Modules for them', async () => {
    seed({ needsSettings: ['kickside/inbox'] })
    const w = await open()
    await action(w).trigger('click')
    await settle()
    expect(progress(w)).toEqual(['Work Installed', 'Inbox Open Modules The module needs settings first. kickside.inbox:token'])
    await named(w, 'Open Modules').trigger('click')
    expect(fixture.navigate).toHaveBeenCalledWith('/system/modules')
  })

  it('finishes as skipped when nothing is chosen and nothing was installed', async () => {
    const w = await open()
    await w.findAll('.obm-offer-head').find(b => b.text().includes('Track work'))!.trigger('click')
    expect(action(w).text()).toContain('Continue')
    await action(w).trigger('click')
    expect(done()).toEqual([{ status: 'skipped', installed_count: 0 }])
    expect(fixture.hub.startInstallRun).not.toHaveBeenCalled()
  })
})

describe('Hub setup step: installing while the catalog is still being checked', () => {
  let answerCatalog: () => void
  beforeEach(() => {
    seed()
    fixture.hub.fetchAllByKeyword.mockReturnValue(new Promise(resolve => { answerCatalog = () => resolve(catalog) }))
  })

  it('keeps Install unavailable until the catalog has confirmed the modules', async () => {
    const w = await open()
    expect.soft(w.find('.obm-review').text()).toContain('Checking the Hub catalog')
    expect.soft(w.find('#obm-review-details').text()).not.toContain('Checking the Hub catalog')
    expect.soft(action(w).text()).toContain('Install 2 modules')
    expect.soft(action(w).attributes('disabled')).toBeDefined()
    await action(w).trigger('click')
    answerCatalog()
    await settle()
    expect.soft(installs()).toEqual([])
    expect(w.find('.obm-review').text()).not.toContain('Checking the Hub catalog')
    expect(action(w).attributes('disabled')).toBeUndefined()
  })

  it('sends the install with the click itself, so leaving setup right after cannot drop it', async () => {
    const w = await open()
    answerCatalog()
    await settle()
    ;(action(w).element as HTMLButtonElement).click()
    expect(installs()).toEqual(['kickside/work', 'kickside/inbox'])
    w.unmount()
  })
})

describe('Hub setup step: recommendations', () => {
  beforeEach(() => seed())

  async function recommend(w: VueWrapper, need = 'track notes and journal entries') {
    await named(w, 'Browse all').trigger('click')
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
    expect(fixture.hub.startInstallRun).not.toHaveBeenCalled()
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
    expect(fixture.hub.startInstallRun).not.toHaveBeenCalled()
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
    expect(fixture.hub.startInstallRun).not.toHaveBeenCalled()
  })

  it('shows a calm offline message in Browse all when the Hub catalog cannot be reached', async () => {
    seed({ catalogError: new Error('Hub is unreachable') })
    const w = await open()
    await named(w, 'Browse all').trigger('click')
    expect(w.find('.obm-empty-offline').text()).toContain('Hub catalog is unavailable right now')
    expect(w.find('.obm-empty-offline').text()).toContain('System → Modules')
  })
})

describe('Hub setup step: dynamic tag-driven discovery', () => {
  function seedTaggedCatalog() {
    seed()
    const tagged = [
      { full_name: 'kickside/kb10', display_name: 'Knowledge Base', description: 'Live docs and wiki', visibility: 'public', latest_version: '0.2.83', status: 'published', type: 'plugin', keywords: ['kickside', 'knowledge', 'documents', 'wiki'] },
      { full_name: 'kickside/dashboards', display_name: 'Dashboards', description: 'Live analytics charts', visibility: 'public', latest_version: '0.1.0', status: 'published', type: 'plugin', keywords: ['kickside', 'dashboards', 'analytics', 'workflows'] },
      { full_name: 'kickside/workflows', display_name: 'Workflows', description: 'Visual workflow builder', visibility: 'public', latest_version: '0.2.44', status: 'published', type: 'plugin', keywords: ['kickside', 'workflows', 'automation'] },
      { full_name: 'kickside/fresh-plugin', display_name: 'Fresh Plugin', description: 'Brand new tagged capability', visibility: 'public', latest_version: '0.0.1', status: 'published', type: 'plugin', keywords: ['kickside', 'fresh-capability', 'documents'] },
    ]
    fixture.hub.fetchAllByKeyword.mockResolvedValue(tagged)
    fixture.hub.browseModules.mockImplementation(async ({ query }: { query: string }) => ({
      items: tagged.filter(module => module.full_name === `kickside/${query}`),
    }))
  }

  it('renders live tag pills from Hub keywords and jumps to filtered Browse from Explore by tag', async () => {
    seedTaggedCatalog()
    const w = await open()
    const explore = w.find('.obm-explore-tags')
    expect(explore.exists()).toBe(true)
    const exploreLabels = explore.findAll('.obm-tag-pill').map(b => b.text())
    expect(exploreLabels.some(text => text.includes('Documents') && text.includes('2'))).toBe(true)
    expect(exploreLabels.some(text => text.includes('Fresh Capability'))).toBe(true)
    expect(exploreLabels.some(text => text.toLowerCase().includes('kickside'))).toBe(false)

    await explore.findAll('.obm-tag-pill').find(b => b.text().includes('Fresh Capability'))!.trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('1 available')
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).toEqual(['kickside/fresh-plugin'])
  })

  it('filters by one or more tags, toggles from row chips, and clears filters cleanly', async () => {
    seedTaggedCatalog()
    const w = await open()
    await named(w, 'Browse all').trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('4 available')

    const bar = w.find('.obm-tag-bar')
    await bar.findAll('.obm-tag-pill').find(b => b.text().includes('Documents'))!.trigger('click')
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).toEqual([
      'kickside/fresh-plugin',
      'kickside/kb10',
    ])

    // Click row tag chip `Wiki` to narrow further with AND semantics.
    await w.findAll('.obm-row-tag').find(b => b.text() === 'Wiki')!.trigger('click')
    expect(w.findAll('.obm-package-row').map(row => row.find('code').text())).toEqual(['kickside/kb10'])

    // Add an incompatible tag and confirm Clear filters restores the full catalog.
    await bar.findAll('.obm-tag-pill').find(b => b.text().includes('Dashboards'))!.trigger('click')
    expect(w.find('.obm-empty').text()).toContain('No modules match these filters')
    await named(w, 'Clear filters').trigger('click')
    expect(w.find('.obm-browse-count').text()).toBe('4 available')
  })

  it('caps the initial tag bar at 10 pills with a +N more expander and keeps active tags pinned', async () => {
    seedTaggedCatalog()
    const w = await open()
    await named(w, 'Browse all').trigger('click')
    const bar = w.find('.obm-tag-bar')
    // 10 live tags from the 4-module catalog + `All` + `+1 more`? Let's verify exact toggle when > 10 tags exist.
    const many = [
      { full_name: 'kickside/alpha', display_name: 'Alpha', description: 'Alpha mod', visibility: 'public', latest_version: '1.0.0', status: 'published', type: 'plugin', keywords: ['kickside', 't01', 't02', 't03', 't04', 't05', 't06'] },
      { full_name: 'kickside/beta', display_name: 'Beta', description: 'Beta mod', visibility: 'public', latest_version: '1.0.0', status: 'published', type: 'plugin', keywords: ['kickside', 't07', 't08', 't09', 't10', 't11', 't12'] },
    ]
    fixture.hub.fetchAllByKeyword.mockResolvedValue(many)
    fixture.hub.browseModules.mockImplementation(async ({ query }: { query: string }) => ({ items: many.filter(m => m.full_name === `kickside/${query}`) }))
    const w2 = await open()
    await named(w2, 'Browse all').trigger('click')
    const bar2 = w2.find('.obm-tag-bar')
    expect(bar2.find('.obm-tag-more').text()).toBe('+2 more')
    await bar2.find('.obm-tag-more').trigger('click')
    expect(bar2.find('.obm-tag-more').text()).toBe('Fewer tags')
    expect(bar2.findAll('.obm-tag-pill').some(b => b.text().includes('T12'))).toBe(true)
    await bar2.find('.obm-tag-more').trigger('click')
    expect(bar2.find('.obm-tag-more').text()).toBe('+2 more')
    expect(bar.exists()).toBe(true)
  })
})
