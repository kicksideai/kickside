// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { emptyCheckpoint, normalizeCheckpoint, resumeStep, sequence, type Facts } from '../../src/wizard/steps.ts'

function facts(overrides: Partial<Facts> = {}): Facts {
  return {
    passwordPending: false,
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set(),
    agentTokens: 0,
    ...overrides,
  }
}

describe('setup sequence', () => {
  it('orders account, workspace, logo and layout, model, modules, agent and done', () => {
    expect(sequence('account')).toEqual(['account', 'workspace', 'branding', 'models', 'instruments', 'agent', 'done'])
    expect(sequence('password')[0]).toBe('password')
  })

  it('starts a hosted owner on the password step until they set one', () => {
    expect(resumeStep(sequence('password'), emptyCheckpoint(), facts({ passwordPending: true }), true)).toBe('password')
    expect(resumeStep(sequence('password'), emptyCheckpoint(), facts(), true)).toBe('workspace')
  })

  it('resumes at the first step neither saved nor skipped', () => {
    const steps = sequence('account')
    expect(resumeStep(steps, emptyCheckpoint(), facts(), false)).toBe('account')
    expect(resumeStep(steps, emptyCheckpoint(), facts({ appearance: { title: true, logo: false, layout: false } }), true)).toBe('branding')
    const skipped = { ...emptyCheckpoint(), skipped: ['branding' as const, 'models' as const] }
    expect(resumeStep(steps, skipped, facts({ appearance: { title: true, logo: false, layout: false } }), true)).toBe('instruments')
  })

  it('keeps the modules step open until every chosen root is installed and its setup finished', () => {
    const steps = sequence('account')
    const base = facts({ appearance: { title: true, logo: true, layout: false }, modelReady: true })
    const chosen = { ...emptyCheckpoint(), roots: ['kickside/crm'] }
    expect(resumeStep(steps, chosen, base, true)).toBe('instruments')
    const installed = facts({ ...base, installed: new Set(['kickside/crm']) })
    expect(resumeStep(steps, { ...chosen, setups: { 'kickside/crm': ['kickside.crm:setup'] } }, installed, true)).toBe('instruments')
    expect(resumeStep(steps, chosen, installed, true)).toBe('agent')
    expect(resumeStep(steps, chosen, { ...installed, agentTokens: 1 }, true)).toBe('done')
  })

  it('reads a stored checkpoint defensively', () => {
    expect(normalizeCheckpoint({ skipped: ['models', 'bogus', 'models'], roots: ['a/b', 3], setups: [] }))
      .toEqual({ skipped: ['models'], roots: ['a/b'], setups: {} })
    expect(normalizeCheckpoint(null)).toEqual(emptyCheckpoint())
  })
})
