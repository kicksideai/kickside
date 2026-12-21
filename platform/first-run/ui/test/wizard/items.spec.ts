// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { ITEMS, itemState, type Facts } from '../../src/wizard/items.ts'

function facts(overrides: Partial<Facts> = {}): Facts {
  return {
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set(),
    included: [],
    pendingSetups: [],
    agentTokens: 0,
    modulesReviewed: false,
    ...overrides,
  }
}

describe('checklist items', () => {
  it('lists workspace name, logo and layout, model, modules and external agent', () => {
    expect(ITEMS.map(item => item.id)).toEqual(['workspace', 'branding', 'models', 'instruments', 'agent'])
    expect(ITEMS.map(item => item.label)).toEqual(['Workspace name', 'Logo and layout', 'AI model', 'Modules', 'External agent'])
  })

  it('leaves every item optional until its owner reports a result', () => {
    expect(ITEMS.map(item => itemState(item.id, facts()))).toEqual(['optional', 'optional', 'optional', 'optional', 'optional'])
  })

  it('completes the workspace name from a saved title', () => {
    expect(itemState('workspace', facts({ appearance: { title: true, logo: false, layout: false } }))).toBe('done')
  })

  it('completes logo and layout from a saved logo or layout', () => {
    expect(itemState('branding', facts({ appearance: { title: false, logo: true, layout: false } }))).toBe('done')
    expect(itemState('branding', facts({ appearance: { title: false, logo: false, layout: true } }))).toBe('done')
    expect(itemState('branding', facts({ appearance: { title: true, logo: false, layout: false } }))).toBe('optional')
  })

  it('completes the model from a ready model and the agent from an issued token', () => {
    expect(itemState('models', facts({ modelReady: true }))).toBe('done')
    expect(itemState('agent', facts({ agentTokens: 1 }))).toBe('done')
  })

  it('marks the modules done only after the owner went through them and the included modules are installed', () => {
    const base = facts({ included: ['kickside/crm'], modulesReviewed: true })
    expect(itemState('instruments', base)).toBe('optional')
    const installed = { ...base, installed: new Set(['kickside/crm']) }
    expect(itemState('instruments', installed)).toBe('done')
    expect(itemState('instruments', { ...installed, modulesReviewed: false })).toBe('optional')
  })

  it('asks for attention while an installed module has required setup left', () => {
    const pending = [{ requirement: 'kickside.crm:required_setup', title: 'Connect the CRM' }]
    const installed = facts({ included: ['kickside/crm'], installed: new Set(['kickside/crm']), pendingSetups: pending })
    expect(itemState('instruments', installed)).toBe('attention')
  })
})
