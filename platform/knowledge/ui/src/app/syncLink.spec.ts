// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { syncCreatePath } from './syncLink'

it('links to Data Sync create with the current knowledge base as its destination', () => {
  const [, surface, action, type, input] = syncCreatePath('kb/id ?').split('/')
  expect([surface, action, decodeURIComponent(type)]).toEqual(['automations', 'create', 'kickside.sync:sync'])
  expect(JSON.parse(decodeURIComponent(input))).toEqual({
    sink_port: 'kickside.knowledge.sink:kb_upload',
    sink_config: { kb_id: 'kb/id ?' },
  })
})
