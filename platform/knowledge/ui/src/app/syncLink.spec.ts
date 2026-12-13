// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { syncCreatePath } from './syncLink'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))

it('uses the published Data Sync type and Automations path with a KB preset', async () => {
  vi.mocked(api.get)
    .mockResolvedValueOnce({ data: { types: [
      { id: 'example:other', installable: true },
      { id: 'example:transfer', installable: true, component: { create: { preset: 'data-sync' } } },
    ] } } as never)
    .mockResolvedValueOnce({ data: { items: [
      { route_name: 'automations', path: '/jobs-and-automations' },
    ] } } as never)
  const path = await syncCreatePath('kb/id ?')
  const [, surface, action, type, input] = (path ?? '').split('/')
  expect([surface, action, decodeURIComponent(type)]).toEqual(['jobs-and-automations', 'create', 'example:transfer'])
  expect(JSON.parse(decodeURIComponent(input))).toEqual({
    sink_port: 'kickside.knowledge.sink:kb_upload', sink_config: { kb_id: 'kb/id ?' },
  })
})
