// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import type { SetupConfig } from '../../src/config.ts'

const helper = vi.hoisted(() => ({ setInitialPassword: vi.fn() }))
vi.mock('../../src/standalone/passwordSetup.ts', () => helper)
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: StandaloneApp } = await import('../../src/standalone/StandaloneApp.vue')
const { TOKEN_KEY } = await import('../../src/standalone/session.ts')

let wrapper: VueWrapper | null = null
let replace: ReturnType<typeof vi.fn>
let accountCreatedWithoutSession = false
let me: { status: number; body: unknown }

function config(mode: SetupConfig['mode']): SetupConfig {
  return { mode, accountApi: '/api/public/setup', wizardPath: '/setup/continue' }
}

async function open(mode: SetupConfig['mode']) {
  wrapper = mount(StandaloneApp, { props: { config: config(mode) }, attachTo: document.body })
  for (let i = 0; i < 6; i++) await flushPromises()
}

function heading() { return wrapper!.get('h1').text() }

beforeEach(() => {
  replace = vi.fn()
  me = { status: 200, body: { user: { email: 'owner@example.com', current_password_required: true } } }
  Object.defineProperty(window, 'location', { value: { ...window.location, replace, reload: vi.fn() }, writable: true })
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (url === '/api/v1/user/me') return { ok: me.status === 200, status: me.status, json: async () => me.body }
    if (url === '/api/public/setup/account') {
      expect(JSON.parse(String(init?.body))).toEqual({ full_name: 'Owner', email: 'owner@example.com', password: 'owner-password' })
      if (accountCreatedWithoutSession) return { ok: true, status: 201, json: async () => ({ success: false, error: 'account_created' }) }
      return { ok: true, status: 200, json: async () => ({ success: true, token: 'new-session' }) }
    }
    throw new Error('unexpected ' + url)
  }))
})
afterEach(() => { wrapper?.unmount(); wrapper = null; localStorage.clear(); vi.unstubAllGlobals(); accountCreatedWithoutSession = false })

describe('setup page', () => {
  it('creates the owner on a local instance and continues in the workspace wizard', async () => {
    await open('local')
    expect(heading()).toBe('Create your administrator account')
    await wrapper!.get('#fr-name').setValue('Owner')
    await wrapper!.get('#fr-email').setValue('owner@example.com')
    await wrapper!.get('#fr-password').setValue('owner-password')
    await wrapper!.get('#fr-confirm').setValue('owner-password')
    await wrapper!.get('[data-primary]').trigger('click')
    for (let i = 0; i < 6; i++) await flushPromises()
    expect(JSON.parse(localStorage.getItem(TOKEN_KEY)!)).toEqual({ token: 'new-session' })
    expect(replace).toHaveBeenCalledWith('/setup/continue')
    expect(wrapper!.get('[data-primary]').attributes('aria-busy')).toBe('true')
  })

  it('says the account exists and offers sign-in when no session came with it', async () => {
    accountCreatedWithoutSession = true
    await open('local')
    await wrapper!.get('#fr-name').setValue('Owner')
    await wrapper!.get('#fr-email').setValue('owner@example.com')
    await wrapper!.get('#fr-password').setValue('owner-password')
    await wrapper!.get('#fr-confirm').setValue('owner-password')
    await wrapper!.get('[data-primary]').trigger('click')
    for (let i = 0; i < 6; i++) await flushPromises()
    expect(heading()).toBe('Your account is ready')
    expect(wrapper!.get('a.kx-btn-primary').attributes('href')).toBe('/login')
    expect(wrapper!.text()).not.toContain('could not be created')
    expect(replace).not.toHaveBeenCalled()
  })

  it('puts focus on the first account field', async () => {
    await open('local')
    expect(document.activeElement?.id).toBe('fr-name')
  })

  it('sends an anonymous visitor of a set-up instance to sign in', async () => {
    await open('sealed')
    expect(heading()).toBe('This workspace is set up')
    expect(wrapper!.get('a.kx-btn').attributes('href')).toBe('/login')
  })

  it('continues a signed-in owner in the workspace wizard', async () => {
    localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: 'owner-session' }))
    await open('sealed')
    expect(replace).toHaveBeenCalledWith('/setup/continue')
  })

  it('asks a hosted owner for a password, then continues with the new session', async () => {
    localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: 'handoff-session' }))
    me = { status: 200, body: { user: { email: 'owner@example.com', current_password_required: false } } }
    helper.setInitialPassword.mockResolvedValue({ ok: true, token: 'fresh-session' })
    await open('sealed')
    expect(heading()).toBe('Set your password')
    expect(wrapper!.findAll('.fr-step-label')[0].text()).toBe('Your password')
    await wrapper!.get('#fr-new-password').setValue('owner-password')
    await wrapper!.get('#fr-new-confirm').setValue('owner-password')
    await wrapper!.get('[data-primary]').trigger('click')
    for (let i = 0; i < 6; i++) await flushPromises()
    expect(helper.setInitialPassword).toHaveBeenCalledWith({ token: 'handoff-session', email: 'owner@example.com', password: 'owner-password' })
    expect(replace).toHaveBeenCalledWith('/setup/continue')
  })

  it('drops an expired session and offers sign-in', async () => {
    localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: 'expired' }))
    me = { status: 401, body: {} }
    await open('sealed')
    expect(heading()).toBe('This workspace is set up')
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull()
  })
})
