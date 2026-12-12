// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { keeperHub } from '../keeper-hub.ts'
import { ONBOARDING_PROFILE_TYPE } from '../onboardingProfiles.ts'
import { useOnboardingCatalog } from './useOnboardingCatalog.ts'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get } }))

describe('onboarding catalog', () => {
  it('keeps public job bundles, including structured grants, and hides private or retired roots', async () => {
    const grant = { subject_id: 'app.security:admin', subject_type: 'group', access_mask: 3 }
    const profiles = Array.from({ length: 16 }, (_, index) => ({
      id: `profile-${index}`,
      meta: { type: ONBOARDING_PROFILE_TYPE },
      public_only: true,
      title: `Job ${index}`,
      order: index,
      packages: [{
        component: 'example/work',
        parameters: [{ name: 'example.work:grant', value: grant }],
      }],
    }))
    profiles.push(
      { ...profiles[0], id: 'private', packages: [{ component: 'example/private', parameters: [] }] },
      { ...profiles[0], id: 'retired', packages: [{ component: 'example/retired', parameters: [] }] },
    )
    get.mockImplementation(async (url, { params }) => url.endsWith('/entries')
      ? { data: { entries: profiles } }
      : { data: { entry: profiles.find(profile => profile.id === params.id) } })

    const hub = {
      listDependencies: vi.fn().mockResolvedValue({}),
      authStatus: vi.fn().mockResolvedValue({ authenticated: true, orgs: [{ name: 'example' }] }),
      fetchAllByKeyword: vi.fn().mockImplementation(async keyword => Array.isArray(keyword) ? [
        { full_name: 'kickside/self-reflection', visibility: 'public', latest_version: '1.0.0' },
      ] : [
        { full_name: 'example/private', visibility: 'private', latest_version: '1.0.0' },
      ]),
      browseModules: vi.fn().mockImplementation(async ({ query }) => ({
        items: [
          { full_name: 'example/work', visibility: 'public', latest_version: '1.0.0' },
          { full_name: 'example/retired', visibility: 'public', latest_version: '1.0.0', deprecated: true },
        ].filter(module => module.full_name === `example/${query}`),
      })),
    }
    const catalog = useOnboardingCatalog({
      hub: hub as unknown as ReturnType<typeof keeperHub>,
      prompt: ref(''), browseQuery: ref(''), initializeProfileSelection: vi.fn(),
    })

    await catalog.load()

    expect(catalog.error.value).toBe('')
    expect(catalog.candidateById('kickside/self-reflection')).toBeNull()
    expect(catalog.profiles.value.map(profile => profile.id)).toEqual(profiles.slice(0, 16).map(profile => profile.id))
    expect(catalog.profiles.value[0].packages[0].parameters).toEqual([
      { name: 'example.work:grant', value: grant },
    ])
    expect(hub.browseModules).toHaveBeenCalledWith({ query: 'private', pageSize: 100, visibility: 'public' })
  })
})
