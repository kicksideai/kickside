// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { resumeStep, sequence, stepComplete, type Facts } from '../../src/wizard/steps.ts'

function facts(overrides: Partial<Facts> = {}): Facts {
  return {
    passwordPending: false,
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

describe('setup sequence', () => {
  it('orders account, workspace, logo and layout, model, modules, agent and done', () => {
    expect(sequence('account')).toEqual(['account', 'workspace', 'branding', 'models', 'instruments', 'agent', 'done'])
    expect(sequence('password')[0]).toBe('password')
  })

  it('starts a hosted owner on the password step until they set one', () => {
    expect(resumeStep(sequence('password'), [], facts({ passwordPending: true }), true)).toBe('password')
    expect(resumeStep(sequence('password'), [], facts(), true)).toBe('workspace')
  })

  it('resumes at the first step neither saved nor skipped', () => {
    const steps = sequence('account')
    const named = facts({ appearance: { title: true, logo: false, layout: false } })
    expect(resumeStep(steps, [], facts(), false)).toBe('account')
    expect(resumeStep(steps, [], named, true)).toBe('branding')
    expect(resumeStep(steps, ['branding', 'models', 'instruments'], named, true)).toBe('agent')
  })

  it('completes branding from a saved logo or layout', () => {
    expect(stepComplete('branding', [], facts({ appearance: { title: true, logo: true, layout: false } }))).toBe(true)
    expect(stepComplete('branding', [], facts({ appearance: { title: true, logo: false, layout: true } }))).toBe(true)
    expect(stepComplete('branding', [], facts({ appearance: { title: true, logo: false, layout: false } }))).toBe(false)
  })

  it('keeps the modules step open until the included modules are installed and every setup is ready', () => {
    const steps = sequence('account')
    const base = facts({ appearance: { title: true, logo: true, layout: false }, modelReady: true, included: ['kickside/crm'] })
    expect(resumeStep(steps, [], base, true)).toBe('instruments')
    expect(resumeStep(steps, [], { ...base, installed: new Set(['kickside/crm']) }, true)).toBe('instruments')
    const installed = facts({ ...base, installed: new Set(['kickside/crm']), modulesReviewed: true })
    const pending = [{ requirement: 'kickside.crm:required_setup', title: 'Connect the CRM' }]
    expect(resumeStep(steps, [], { ...installed, pendingSetups: pending }, true)).toBe('instruments')
    expect(resumeStep(steps, [], installed, true)).toBe('agent')
    expect(resumeStep(steps, [], { ...installed, agentTokens: 1 }, true)).toBe('done')
  })

  it('never counts the workspace step as skipped', () => {
    expect(stepComplete('workspace', ['branding'], facts())).toBe(false)
  })
})
