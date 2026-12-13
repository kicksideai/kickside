// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { automationCreateRoute } from './createRoute'

it('decodes a declared automation type and install input from the shell route', () => {
  const input = { sink_port: 'example:sink', sink_config: { id: 'target/one' } }
  expect(automationCreateRoute('create/example%3Atype/' + encodeURIComponent(JSON.stringify(input))))
    .toEqual({ typeId: 'example:type', input })
  expect(automationCreateRoute('create/example%3Atype')).toEqual({ typeId: 'example:type', input: {} })
  expect(automationCreateRoute('create/example%3Atype/%')).toBeNull()
  expect(automationCreateRoute('')).toBeNull()
})
