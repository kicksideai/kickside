// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { answerRecommendations } from '../../src/instruments/recommendationHost.ts'

const ENDPOINT = '/api/v1/first-run/recommendations'

function request() {
  return { need: 'Track leads', candidates: [{ component: 'example/crm' }], workspace_context: { configured_components: [] }, accept: vi.fn(), respond: vi.fn() }
}

describe('module picker recommendation host', () => {
  it('leaves the request unaccepted without a ready model', async () => {
    const api = { post: vi.fn() }
    const req = request()
    await answerRecommendations(api, ENDPOINT, false, req)
    expect(req.accept).not.toHaveBeenCalled()
    expect(api.post).not.toHaveBeenCalled()
  })

  it('answers with the endpoint refusal body', async () => {
    const refusal = { success: false, code: 'MODEL_UNAVAILABLE', error: 'No model.' }
    const api = { post: vi.fn().mockRejectedValue(Object.assign(new Error('Request failed with status code 503'), { response: { data: refusal } })) }
    const req = request()
    await answerRecommendations(api, ENDPOINT, true, req)
    expect(req.accept).toHaveBeenCalled()
    expect(req.respond).toHaveBeenCalledWith(refusal)
  })
})
