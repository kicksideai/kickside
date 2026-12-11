// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { keeperHub } from '../keeper-hub.ts'
import { ONBOARDING_PROFILE_TYPE } from '../onboardingProfiles.ts'
import { useOnboardingCatalog } from './useOnboardingCatalog.ts'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get } }))

const grant = { subject_id: 'app.security:admin', subject_type: 'group', access_mask: 3 }
const declarations = [
  { id: 'work', meta: { type: ONBOARDING_PROFILE_TYPE }, public_only: true, profile: 'work', placement: 'offer', title: 'Track work', order: 10,
    packages: [{ component: 'example/work', title: 'Work', parameters: [{ name: 'example.work:grant', value: grant }] }],
    addons: [{ component: 'example/retired', title: 'Retired add-on' }] },
  { id: 'private', meta: { type: ONBOARDING_PROFILE_TYPE }, public_only: true, profile: 'private', placement: 'offer', title: 'Private', order: 20,
    packages: [{ component: 'example/private', title: 'Private' }] },
  { id: 'admin', meta: { type: ONBOARDING_PROFILE_TYPE }, public_only: true, profile: 'admin', placement: 'administrator', title: 'Admin', order: 30,
    packages: [{ component: 'example/reflection' }] },
]

function serveDeclarations() {
  get.mockImplementation(async (url: string, { params }: { params: { id?: string } }) => url.endsWith('/entries')
    ? { data: { entries: declarations.map(({ id, meta }) => ({ id, meta })) } }
    : { data: { entry: declarations.find(entry => entry.id === params.id) } })
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>(done => { resolve = done })
  return { promise, resolve }
}

describe('onboarding catalog', () => {
  it('renders from the declarations while every Hub read is still pending', async () => {
    serveDeclarations()
    const never = new Promise<never>(() => {})
    const hub = {
      listDependencies: vi.fn().mockReturnValue(never),
      authStatus: vi.fn().mockReturnValue(never),
      fetchAllByKeyword: vi.fn().mockReturnValue(never),
      browseModules: vi.fn().mockReturnValue(never),
    }
    const catalog = useOnboardingCatalog({ hub: hub as unknown as ReturnType<typeof keeperHub>, prompt: ref(''), browseQuery: ref('') })

    await catalog.load()

    expect(catalog.profilesLoading.value).toBe(false)
    expect(catalog.profiles.value.map(profile => profile.id)).toEqual(['work', 'private', 'admin'])
    expect(catalog.profiles.value[0].packages[0].parameters).toEqual([{ name: 'example.work:grant', value: grant }])
    expect(catalog.catalogReady.value).toBe(false)
    expect(catalog.availability('example/work')).toBe('checking')
    expect(catalog.queuedLabel('example/work')).toBe('Work')
  })

  it('flags declared packages the public catalog cannot provide and hides administrator modules', async () => {
    serveDeclarations()
    const official = deferred<unknown[]>()
    const hub = {
      listDependencies: vi.fn().mockResolvedValue({ dependencies: [], modules: [] }),
      authStatus: vi.fn().mockResolvedValue({ authenticated: true, orgs: [{ name: 'example' }] }),
      fetchAllByKeyword: vi.fn().mockImplementation(keyword => Array.isArray(keyword)
        ? official.promise
        : Promise.resolve([{ full_name: 'example/private', visibility: 'private', latest_version: '1.0.0' }])),
      browseModules: vi.fn().mockImplementation(async ({ query }) => ({
        items: [
          { full_name: 'example/work', visibility: 'public', latest_version: '1.0.0' },
          { full_name: 'example/retired', visibility: 'public', latest_version: '1.0.0', deprecated: true },
        ].filter(module => module.full_name === `example/${query}`),
      })),
    }
    const catalog = useOnboardingCatalog({ hub: hub as unknown as ReturnType<typeof keeperHub>, prompt: ref(''), browseQuery: ref('') })

    await catalog.load()
    expect(catalog.availability('example/work')).toBe('checking')
    official.resolve([{ full_name: 'example/reflection', visibility: 'public', latest_version: '1.0.0' }])
    await catalog.whenCatalogReady()

    expect(catalog.catalogReady.value).toBe(true)
    expect(catalog.availability('example/work')).toBe('available')
    expect(catalog.availability('example/retired')).toBe('unavailable')
    expect(catalog.availability('example/private')).toBe('unavailable')
    expect(catalog.candidateById('example/reflection')).toBeNull()
    expect(catalog.available.value.map(module => module.full_name)).not.toContain('example/reflection')
    expect(hub.browseModules).toHaveBeenCalledWith({ query: 'private', pageSize: 100, visibility: 'public' })
  })
})
