// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readFastModel, type ReadinessApi } from './model-readiness.ts'

const PROVIDER = 'example.llm:provider'

function api(answers: Record<string, unknown>): ReadinessApi {
  return {
    get: async <T>(url: string) => {
      if (!(url in answers)) throw new Error(`Request failed with status code 500 for ${url}`)
      return { data: answers[url] as T }
    },
  }
}

describe('fast model readiness read', () => {
  it('reports the model that backs the fast class', async () => {
    const ready = await readFastModel(api({
      '/api/v1/models/admin': {
        profiles: [{ id: 'p', provider_id: PROVIDER, enabled: true, status: 'healthy' }],
        models: [{ name: 'm', title: 'M', provider_id: PROVIDER, provider_profile_id: 'p', source: 'discovered', enabled: true, capabilities: ['generate'] }],
      },
      '/api/v1/models/classes': { classes: [{ name: 'fast', declared: true, models: [{ name: 'm' }] }] },
    }))
    expect(ready).toEqual({ class: 'fast', model: 'm', title: 'M', provider_id: PROVIDER })
  })

  it('reports no model when no class member is usable', async () => {
    const ready = await readFastModel(api({
      '/api/v1/models/admin': { profiles: [], models: [] },
      '/api/v1/models/classes': { classes: [] },
    }))
    expect(ready).toBeNull()
  })

  it('rejects when a read fails', async () => {
    await expect(readFastModel(api({ '/api/v1/models/admin': { profiles: [], models: [] } }))).rejects.toThrow('status code 500')
  })
})
