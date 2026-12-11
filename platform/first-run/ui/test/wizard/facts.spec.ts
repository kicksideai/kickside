// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readActiveAgentTokens, readPendingSetups } from '../../src/wizard/facts.ts'

function api(answers: Record<string, unknown>) {
  return { get: async <T>(url: string) => ({ data: answers[url] as T }) }
}

describe('setup facts', () => {
  it('lists the required setup the Hub reports as not ready, including a missing bound descriptor', async () => {
    const pending = await readPendingSetups(api({ '/api/v1/hub/required-setups': { success: true, setups: [
      { requirement: 'acme.crm:required_setup', title: 'Connect the CRM', ready: false, status: 'pending' },
      { requirement: 'beta.mail:required_setup', title: 'beta.mail:setup', ready: false, status: 'missing', code: 'SETUP_DESCRIPTOR_NOT_FOUND' },
      { requirement: 'gamma.docs:required_setup', title: 'Docs', ready: true, status: 'ready' },
    ] } }))
    expect(pending).toEqual([
      { requirement: 'acme.crm:required_setup', title: 'Connect the CRM' },
      { requirement: 'beta.mail:required_setup', title: 'beta.mail:setup' },
    ])
  })

  it('rejects a refused required setup read', async () => {
    await expect(readPendingSetups(api({ '/api/v1/hub/required-setups': { success: false, error: 'Hub is unavailable.' } }))).rejects.toThrow('Hub is unavailable.')
  })

  it('counts only tokens that are neither revoked nor expired', async () => {
    const now = 2_000_000_000_000
    const count = await readActiveAgentTokens(api({ '/api/v1/keeper/mcp/tokens': { success: true, count: 4, tokens: [
      { revoked: false, expires_at: 0 },
      { revoked: true, expires_at: 0 },
      { revoked: false, expires_at: 1_000 },
      { revoked: false, expires_at: now / 1000 + 60 },
    ] } }), now)
    expect(count).toBe(2)
  })
})
