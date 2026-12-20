// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { ITEMS } from '../../src/wizard/items.ts'

// How each item's state derives from its owner's data is first-run's server
// function (src/setup_items.lua, test/setup_items_test.lua).
describe('checklist items', () => {
  it('lists workspace name, logo and layout, model, modules and external agent', () => {
    expect(ITEMS.map(item => item.id)).toEqual(['workspace', 'branding', 'models', 'instruments', 'agent'])
    expect(ITEMS.map(item => item.label)).toEqual(['Workspace name', 'Logo and layout', 'AI model', 'Modules', 'External agent'])
  })
})
