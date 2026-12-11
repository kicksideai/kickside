// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readAgentTokens, readModelReady, readPendingSetups } from '../../src/wizard/facts.ts'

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

  it("reads Models' fast-model readiness", async () => {
    expect(await readModelReady(api({ '/api/v1/models/readiness': { success: true, ready: true, fast: { model: 'm1' } } }))).toBe(true)
    expect(await readModelReady(api({ '/api/v1/models/readiness': { success: true, ready: false } }))).toBe(false)
  })

  it('rejects a readiness answer that is refused or carries no readiness', async () => {
    await expect(readModelReady(api({ '/api/v1/models/readiness': { success: false, error: 'Models is unavailable.' } }))).rejects.toThrow('Models is unavailable.')
    await expect(readModelReady(api({ '/api/v1/models/readiness': { success: true } }))).rejects.toThrow('no readiness')
  })

  it("reads the issued token count Keeper reports", async () => {
    expect(await readAgentTokens(api({ '/api/v1/keeper/mcp/tokens': { success: true, count: 3, tokens: [] } }))).toBe(3)
  })

  it('rejects a token answer without a count', async () => {
    await expect(readAgentTokens(api({ '/api/v1/keeper/mcp/tokens': { success: true, tokens: [] } }))).rejects.toThrow('no count')
  })
})
