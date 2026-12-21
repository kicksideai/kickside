// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readAgentTokens, readInstallRun, readModelReady, readPendingSetups, readProfileComponents } from '../../src/wizard/facts.ts'

function api(answers: Record<string, unknown>) {
  return { get: async <T>(url: string) => ({ status: 200, data: answers[url] as T }) }
}

const PROFILE = 'kickside.hub:onboarding_profile'

function profiles(entries: Record<string, unknown>[]) {
  return {
    get: async <T>(url: string, config?: { params?: Record<string, unknown> }) => {
      if (url === '/api/v1/keeper/registry/entries') {
        return { status: 200, data: { success: true, entries: entries.map(entry => ({ id: entry.id })), has_more: false } as T }
      }
      const entry = entries.find(row => row.id === config?.params?.id)
      return { status: 200, data: { success: true, entry } as T }
    },
  }
}

describe('setup facts', () => {
  it('lists the required setup the Hub reports as not ready, including a missing bound descriptor', async () => {
    const pending = await readPendingSetups(api({ '/api/v1/hub/required-setups': { success: true, setups: [
      { requirement: 'acme.crm:required_setup', title: 'Connect the CRM', ready: false, status: 'pending' },
      { requirement: 'beta.mail:required_setup', title: 'beta.mail:setup', ready: false, status: 'missing', code: 'SETUP_DESCRIPTOR_NOT_FOUND' },
      { requirement: 'gamma.docs:required_setup', title: 'Docs', ready: true, status: 'ready' },
    ] } }))
    expect(pending).toEqual([
      { requirement: 'acme.crm:required_setup', title: 'Connect the CRM' },
      { requirement: 'beta.mail:required_setup', title: 'beta.mail:setup' },
    ])
  })

  it.each([
    ['Hub is unavailable.', 'Hub is unavailable.'],
    [undefined, 'The required setup status could not be read.'],
  ])('rejects a refused required setup read with error %s', async (error, message) => {
    const answers = { '/api/v1/hub/required-setups': { success: false, error } }
    await expect(readPendingSetups(api(answers))).rejects.toThrow(message)
  })

  it('lists the packages every workspace includes and the ones the module picker offers', async () => {
    const components = await readProfileComponents(profiles([
      { id: 'app:base', meta: { type: PROFILE }, placement: 'included', packages: [{ component: 'Acme/Knowledge' }, 'acme/memory'] },
      { id: 'app:crm', meta: { type: PROFILE }, placement: 'offer', selected: true, packages: [{ component: 'acme/crm' }],
        addons: [{ component: 'Acme/Search' }, { component: 'acme/memory' }], choose_one: [{ id: 'mail', options: [{ component: 'acme/ses' }] }] },
      { id: 'app:chat', meta: { type: PROFILE }, placement: 'connection', packages: [{ component: 'acme/slack' }] },
      { id: 'app:hidden', meta: { type: PROFILE, private: true }, placement: 'included', packages: [{ component: 'acme/secret' }] },
      { id: 'app:off', meta: { type: PROFILE }, placement: 'included', enabled: false, packages: [{ component: 'acme/off' }] },
    ]))
    expect(components).toEqual({ included: ['acme/knowledge', 'acme/memory'], offered: ['acme/crm', 'acme/search', 'acme/ses', 'acme/slack'] })
  })

  it("reads Models' fast-model readiness", async () => {
    expect(await readModelReady(api({ '/api/v1/models/readiness': { success: true, ready: true, fast: { model: 'm1' } } }))).toBe(true)
    expect(await readModelReady(api({ '/api/v1/models/readiness': { success: true, ready: false } }))).toBe(false)
  })

  it('reports no ready model when Models is not installed', async () => {
    const absent = { get: async () => { throw Object.assign(new Error('Request failed with status code 404'), { response: { status: 404, data: { success: false } } }) } }
    expect(await readModelReady(absent)).toBe(false)
    const failing = { get: async () => { throw Object.assign(new Error('Request failed with status code 500'), { response: { status: 500, data: { success: false } } }) } }
    await expect(readModelReady(failing)).rejects.toThrow('500')
  })

  it('rejects a readiness answer that is refused or carries no readiness', async () => {
    await expect(readModelReady(api({ '/api/v1/models/readiness': { success: false, error: 'Models is unavailable.' } }))).rejects.toThrow('Models is unavailable.')
    await expect(readModelReady(api({ '/api/v1/models/readiness': { success: true } }))).rejects.toThrow('no readiness')
  })

  it("reads the issued token count Keeper reports", async () => {
    expect(await readAgentTokens(api({ '/api/v1/keeper/mcp/tokens': { success: true, count: 3, tokens: [] } }))).toBe(3)
  })

  it('rejects a token answer without a count', async () => {
    await expect(readAgentTokens(api({ '/api/v1/keeper/mcp/tokens': { success: true, tokens: [] } }))).rejects.toThrow('no count')
  })

  it("reads the Hub's install run, and a running run without its worker as stopped", async () => {
    const modules = [{ component: 'Acme/One', status: 'installed' }, { component: 'acme/two', status: 'installing' }]
    const read = (answer: unknown) => readInstallRun(api({ '/api/v1/hub/install-run': answer }))
    expect(await read({ success: true, status: 'none' })).toEqual({ state: 'none', modules: [] })
    expect(await read({ success: true, id: 'r', status: 'running', active: true, modules })).toEqual({ id: 'r', state: 'running',
      modules: [{ component: 'acme/one', status: 'installed' }, { component: 'acme/two', status: 'installing' }] })
    expect((await read({ success: true, id: 'r', status: 'running', active: false, modules })).state).toBe('interrupted')
    expect((await read({ success: true, id: 'r', status: 'failed', active: false, modules })).state).toBe('failed')
    await expect(read({ success: false, error: 'administrator access required' })).rejects.toThrow('administrator access required')
  })
})
