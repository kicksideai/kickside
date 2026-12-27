// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

vi.mock('@wippy-fe/proxy', () => ({ host: {} }))
vi.mock('@wippy-fe/router', () => ({ createAppRouter: vi.fn() }))
vi.mock('../app/SurfaceHost.vue', () => ({ default: { name: 'SurfaceHost', render: () => null } }))

const { routes } = await import('./index')

describe('app routes', () => {
  it.each(['/setup', '/setup/continue', '/setup/continue/models'])('leads %s home once setup is no longer installed', async (path) => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    await router.push(path)
    expect(router.currentRoute.value.fullPath).toBe('/')
  })

  it('keeps module surfaces including /connections and /inbox on the catch-all route', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    for (const path of ['/setupx', '/connections', '/inbox']) {
      await router.push(path)
      expect(router.currentRoute.value.name).toBe('surface')
    }
  })
})
