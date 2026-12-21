// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const get = vi.fn()
const post = vi.fn()
vi.mock('./useWippy', () => ({ useApi: () => ({ get, post }) }))
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: () => () => {} }))

const { useSurfaces } = await import('./useSurfaces')

function answer(splash: unknown) {
  return { data: { success: true, items: [], categories: [], splash } }
}

describe('splash after a navigation reload', () => {
  beforeEach(() => get.mockReset())

  it('follows the server: a removed splash closes and the next one opens', async () => {
    const surfaces = useSurfaces()
    get.mockResolvedValueOnce(answer({ id: 'setup', steps: [] }))
    await surfaces.reloadNav()
    expect(surfaces.splash.value?.id).toBe('setup')

    get.mockResolvedValueOnce(answer({ id: 'setup', steps: [] }))
    const shown = surfaces.splash.value
    await surfaces.reloadNav()
    expect(surfaces.splash.value).toBe(shown)

    get.mockResolvedValueOnce(answer({ id: 'first_agent', steps: [] }))
    await surfaces.reloadNav()
    expect(surfaces.splash.value?.id).toBe('first_agent')

    get.mockResolvedValueOnce(answer(undefined))
    await surfaces.reloadNav()
    expect(surfaces.splash.value).toBeNull()
  })

  it('withdraws a splash without recording it as seen', async () => {
    const surfaces = useSurfaces()
    get.mockResolvedValueOnce(answer({ id: 'first_agent', steps: [] }))
    await surfaces.reloadNav()
    surfaces.withdrawSplash()
    expect(surfaces.splash.value).toBeNull()
    expect(post).not.toHaveBeenCalled()

    get.mockResolvedValueOnce(answer({ id: 'first_agent', steps: [] }))
    await surfaces.reloadNav()
    expect(surfaces.splash.value?.id).toBe('first_agent')
  })
})
