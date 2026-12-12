// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import type { SetupConfig } from '../../src/config.ts'

vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null }, addCollection: () => true }))

const { default: StandaloneApp } = await import('../../src/standalone/StandaloneApp.vue')
// The session key the sign-in page, the shell and Users' served helper share.
const TOKEN_KEY = '@wippy_token_info'

let wrapper: VueWrapper | null = null
let replace: ReturnType<typeof vi.fn>
let accountReply: { status: number; body: unknown }
let passwordSaves: unknown[]
let me: { status: number; body: unknown }
let bootstrap: { status: number; body: unknown }

const CONFIG: SetupConfig = { wizardPath: '/setup/continue' }
const BOOTSTRAP = {
  local: { state: 'pending', local_setup: true },
  exposed: { state: 'pending', local_setup: false },
  sealed: { state: 'sealed', local_setup: false },
}

async function open(mode: keyof typeof BOOTSTRAP | Record<string, unknown>) {
  bootstrap = { status: 200, body: typeof mode === 'string' ? { success: true, ...BOOTSTRAP[mode] } : mode }
  wrapper = mount(StandaloneApp, { props: { config: CONFIG }, attachTo: document.body })
  // Boot first loads Users' served session helper.
  await vi.waitFor(() => { if (wrapper!.find('[role="status"]').exists() && !replace.mock.calls.length) throw new Error('loading') })
  for (let i = 0; i < 6; i++) await flushPromises()
}

function heading() { return wrapper!.get('h1').text() }

beforeEach(() => {
  replace = vi.fn()
  me = { status: 200, body: { user: { email: 'owner@example.com', current_password_required: true } } }
  accountReply = { status: 200, body: { success: true, token: 'new-session' } }
  passwordSaves = []
  Object.defineProperty(window, 'location', { value: { ...window.location, pathname: '/setup', replace, reload: vi.fn() }, writable: true })
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    if (url === '/api/v1/user/me' && init?.method === 'PUT') {
      passwordSaves.push({ authorization: (init.headers as Record<string, string>).Authorization, body: JSON.parse(String(init.body)) })
      return { ok: true, status: 200, json: async () => ({ success: true }) }
    }
    if (url === '/api/v1/user/me') return { ok: me.status === 200, status: me.status, json: async () => me.body }
    if (url === '/api/public/user/token') return { ok: true, status: 200, json: async () => ({ success: true, token: 'fresh-session' }) }
    if (url === '/api/public/user/bootstrap') {
      return { ok: bootstrap.status === 200, status: bootstrap.status, json: async () => bootstrap.body }
    }
    if (url === '/api/public/user/setup/account') {
      expect(JSON.parse(String(init?.body))).toEqual({ full_name: 'Owner', email: 'owner@example.com', password: 'owner-password' })
      return { ok: accountReply.status < 300, status: accountReply.status, json: async () => accountReply.body }
    }
    throw new Error('unexpected ' + url)
  }))
})
afterEach(() => { wrapper?.unmount(); wrapper = null; localStorage.clear(); vi.unstubAllGlobals() })

describe('setup page', () => {
  it('creates the owner on a local instance and continues in the workspace wizard', async () => {
    await open('local')
    expect(heading()).toBe('Create your administrator account')
    expect(wrapper!.text()).toContain('This is a local account, stored only in this installation. It owns the workspace: you sign in with it and can invite your team later.')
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

  async function submitAccount() {
    await wrapper!.get('#fr-name').setValue('Owner')
    await wrapper!.get('#fr-email').setValue('owner@example.com')
    await wrapper!.get('#fr-password').setValue('owner-password')
    await wrapper!.get('#fr-confirm').setValue('owner-password')
    await wrapper!.get('[data-primary]').trigger('click')
    for (let i = 0; i < 6; i++) await flushPromises()
  }

  function refusal(code: string, kind: string) {
    return { success: false, error: code, kind, retryable: false, details: { code } }
  }

  it('says the account exists and offers sign-in when no session came with it', async () => {
    accountReply = { status: 201, body: refusal('account_created', 'INTERNAL') }
    await open('local')
    await submitAccount()
    expect(heading()).toBe('Your account is ready')
    expect(wrapper!.get('a.kx-btn-primary').attributes('href')).toBe('/login')
    expect(wrapper!.text()).not.toContain('could not be created')
    expect(replace).not.toHaveBeenCalled()
  })

  it('sends a visitor to sign in when the instance was set up meanwhile', async () => {
    accountReply = { status: 403, body: refusal('already_set_up', 'PERMISSION_DENIED') }
    await open('local')
    await submitAccount()
    expect(heading()).toBe('This workspace is set up')
  })

  it('explains host-only setup when the request is not from this machine', async () => {
    accountReply = { status: 403, body: refusal('invalid_proof', 'PERMISSION_DENIED') }
    await open('local')
    await submitAccount()
    expect(heading()).toBe('Set up KickSide from its own machine')
  })

  it('asks for valid details when the account is refused as invalid', async () => {
    accountReply = { status: 400, body: { success: false, error: 'invalid email', kind: 'INVALID', retryable: false, details: {} } }
    await open('local')
    await submitAccount()
    expect(wrapper!.text()).toContain('Enter your name, a valid email and a password of 8 to 128 characters.')
  })

  it('puts focus on the first account field', async () => {
    await open('local')
    expect(document.activeElement?.id).toBe('fr-name')
  })

  it('explains host-only setup when Users does not open local setup to this browser', async () => {
    await open('exposed')
    expect(heading()).toBe('Set up KickSide from its own machine')
    expect(wrapper!.find('#fr-name').exists()).toBe(false)
  })

  it('continues at the configured origin before reading any session', async () => {
    localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: 'owner-session' }))
    await open({ success: true, state: 'pending', local_setup: false, setup_origin: 'http://localhost:8085' })
    expect(replace).toHaveBeenCalledWith('http://localhost:8085/setup')
    expect(replace).toHaveBeenCalledTimes(1)
    expect(vi.mocked(fetch).mock.calls.map(([url]) => url)).toEqual(['/api/public/user/bootstrap'])
  })

  it('offers a retry when the bootstrap state cannot be read', async () => {
    bootstrap = { status: 503, body: {} }
    wrapper = mount(StandaloneApp, { props: { config: CONFIG }, attachTo: document.body })
    await vi.waitFor(() => { if (wrapper!.find('[role="status"]').exists()) throw new Error('loading') })
    expect(heading()).toBe('Setup could not load')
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
    await open('sealed')
    expect(heading()).toBe('Set your password')
    expect(wrapper!.findAll('.fr-step-label')[0].text()).toBe('Your password')
    await wrapper!.get('#fr-new-password').setValue('owner-password')
    await wrapper!.get('#fr-new-confirm').setValue('owner-password')
    await wrapper!.get('[data-primary]').trigger('click')
    for (let i = 0; i < 6; i++) await flushPromises()
    expect(passwordSaves).toEqual([{ authorization: 'Bearer handoff-session', body: { password: 'owner-password' } }])
    expect(JSON.parse(localStorage.getItem(TOKEN_KEY)!)).toEqual({ token: 'fresh-session' })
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
