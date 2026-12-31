// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const mocks = vi.hoisted(() => ({
  get: vi.fn(), post: vi.fn(), emit: vi.fn(), props: { basePath: undefined as string | undefined },
  refresh: undefined as (() => Promise<void>) | undefined,
}))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: mocks.get, post: mocks.post } }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: mocks.props }),
  useEvents: () => mocks.emit,
  useHostVisibilityRefresh: (task: () => Promise<void>) => { mocks.refresh = task; void task() },
}))

import Links from './links.vue'

const linked = { provider: 'discord', external_id: '42', display_name: 'ann', created_at: '2026-01-05T12:00:00Z' }
let links: object[]

beforeEach(() => {
  vi.clearAllMocks()
  document.body.innerHTML = ''
  mocks.props = { basePath: '/profile/linked-accounts' }
  links = [linked]
  mocks.get.mockImplementation(async (url: string) =>
    ({ data: url.endsWith('/links') ? { success: true, links } : { success: true, agents: [] } }))
  mocks.post.mockResolvedValue({ data: { success: true, code: 'ABCD2345', expires_in_seconds: 600 } })
})

async function render() {
  // The Dialog listens for Escape once its transition has entered.
  const view = mount(Links, { attachTo: document.body, global: { stubs: { transition: false } } })
  await flushPromises()
  return view
}

it('fills the page without a dialog', async () => {
  const page = await render()
  expect(document.querySelector('[role=dialog]')).toBeNull()
  expect(page.findAll('h2').map(item => item.text())).toEqual(['Link an account', 'Your linked accounts'])
  expect(page.get('.ks-item-sub').text()).toBe('42 · linked January 5, 2026')
})

it.each([
  ['Escape', () => document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }))],
  ['the header button', () => document.querySelector<HTMLElement>('.p-dialog-close-button')!.click()],
])('shows the same in a dialog without an address and tells the host once that %s closes it', async (_name, dismiss) => {
  mocks.props = { basePath: undefined }
  await render()
  const dialog = document.querySelector('[role=dialog]')!
  expect(dialog.textContent).toContain('Your linked accounts')
  dismiss()
  await flushPromises()
  expect(mocks.emit).toHaveBeenCalledExactlyOnceWith('close', undefined)
})

it('gives a code with the message to send and its time limit', async () => {
  const page = await render()
  await page.get('[data-testid=identity-generate]').trigger('click')
  await flushPromises()
  expect(mocks.post).toHaveBeenCalledExactlyOnceWith('/api/v1/identity/link-codes', {})
  expect(page.text()).toContain('Send link ABCD2345 to the bot in a direct message within 10 minutes.')
})

it('unlinks an account and reads the list again', async () => {
  const page = await render()
  links = []
  await page.get('[data-testid=identity-unlink][data-link-key="discord:42"]').trigger('click')
  await flushPromises()
  expect(mocks.post).toHaveBeenCalledExactlyOnceWith('/api/v1/identity/unlink', { provider: 'discord', external_id: '42' })
  expect(page.text()).toContain('No accounts linked yet.')
})

it('shows an account that was linked while the person was away', async () => {
  links = []
  const page = await render()
  links = [linked]
  await mocks.refresh!()
  await flushPromises()
  expect(page.text()).toContain('ann')
})

describe('a code on return', () => {
  async function comeBack(whileAway: () => void) {
    const page = await render()
    await page.get('[data-testid=identity-generate]').trigger('click')
    await flushPromises()
    whileAway()
    await mocks.refresh!()
    await flushPromises()
    return page.text().includes('link ABCD2345')
  }

  it('stays while it is valid', async () => {
    expect(await comeBack(() => vi.advanceTimersByTime(599_000))).toBe(true)
  })

  it('goes once it has run out, also when the list cannot be read', async () => {
    expect(await comeBack(() => vi.advanceTimersByTime(600_000))).toBe(false)
    expect(await comeBack(() => {
      vi.advanceTimersByTime(600_000)
      mocks.get.mockRejectedValue(new Error('offline'))
    })).toBe(false)
  })

  it('goes once an account was linked with it', async () => {
    expect(await comeBack(() => { links = [linked, { ...linked, external_id: '43' }] })).toBe(false)
  })

  it('goes once the same account was unlinked and linked again', async () => {
    expect(await comeBack(() => { links = [{ ...linked, created_at: '2026-01-06T12:00:00Z' }] })).toBe(false)
  })

  it('stays when the accounts from before are listed only now', async () => {
    const answer = mocks.get.getMockImplementation()!
    mocks.get.mockRejectedValue(new Error('offline'))
    expect(await comeBack(() => { mocks.get.mockImplementation(answer) })).toBe(true)
  })

  it('stays when an account was only unlinked', async () => {
    expect(await comeBack(() => { links = [] })).toBe(true)
  })

  it('stays when the list cannot be read', async () => {
    expect(await comeBack(() => { mocks.get.mockRejectedValue(new Error('offline')) })).toBe(true)
  })
})
