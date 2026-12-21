// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { addedInstalled, installRunCounts, ITEMS, itemState, type Facts } from '../../src/wizard/items.ts'

function facts(overrides: Partial<Facts> = {}): Facts {
  return {
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set(),
    included: [],
    offered: [],
    pendingSetups: [],
    agentTokens: 0,
    modulesReviewed: false,
    installRun: { state: 'none', modules: [] },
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

  it('shows modules installing, and asks for attention after an install stopped and while one failed', () => {
    const reviewed = { included: [], modulesReviewed: true }
    const modules = [{ component: 'acme/one', status: 'installed' }, { component: 'acme/two', status: 'installing' }]
    expect(itemState('instruments', facts({ ...reviewed, installRun: { state: 'running', modules } }))).toBe('installing')
    expect(itemState('instruments', facts({ ...reviewed, installRun: { state: 'interrupted', modules } }))).toBe('attention')
    const failed = { state: 'failed' as const, modules: [modules[0], { component: 'acme/two', status: 'failed' }] }
    expect(itemState('instruments', facts({ ...reviewed, installRun: failed }))).toBe('attention')
    expect(installRunCounts(facts({ installRun: failed }))).toEqual({ total: 2, installed: 1, failed: 1 })
  })

  it('names the modules a person added: offered or picked from the catalog, installed, and not built in', () => {
    const base = facts({ included: ['acme/agents'], offered: ['acme/crm', 'acme/mail'], installed: new Set(['acme/agents', 'acme/core', 'acme/crm', 'acme/picked']) })
    expect(addedInstalled(base)).toEqual(['acme/crm'])
    const modules = [{ component: 'acme/picked', status: 'installed' }, { component: 'acme/crm', status: 'installed' },
      { component: 'acme/agents', status: 'installed' }, { component: 'acme/gone', status: 'failed' }]
    expect(addedInstalled({ ...base, installRun: { state: 'completed', modules } })).toEqual(['acme/crm', 'acme/picked'])
  })

  it('counts a failed module installed since then as installed', () => {
    const failed = { state: 'failed' as const, modules: [{ component: 'acme/two', status: 'failed' }] }
    const resolved = facts({ included: [], modulesReviewed: true, installed: new Set(['acme/two']), installRun: failed })
    expect(installRunCounts(resolved)).toEqual({ total: 1, installed: 1, failed: 0 })
    expect(itemState('instruments', resolved)).toBe('done')
  })
})
