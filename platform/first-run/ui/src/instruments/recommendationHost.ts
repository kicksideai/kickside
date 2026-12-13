// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The Hub's module picker asks its host for AI recommendations with an
// instrumentRecommendations event. Setup answers it through its own
// recommendations endpoint once a model backs the fast class; without one it
// leaves the request unaccepted and the picker offers catalog matching.
export interface RecommendationRequest {
  need?: unknown
  candidates?: unknown
  workspace_context?: unknown
  signal?: AbortSignal
  accept?: () => void
  respond?: (result: unknown) => void
}

interface PostApi {
  post: (url: string, body: unknown, config?: { signal?: AbortSignal }) => Promise<{ data: unknown }>
}

export async function answerRecommendations(api: PostApi, endpoint: string, modelReady: boolean, request: RecommendationRequest): Promise<void> {
  if (!modelReady || !request.accept || !request.respond) return
  request.accept()
  try {
    const { data } = await api.post(endpoint, {
      need: request.need,
      candidates: request.candidates,
      workspace_context: request.workspace_context,
    }, { signal: request.signal })
    request.respond(data)
  } catch (cause) {
    const body = (cause as { response?: { data?: unknown } })?.response?.data
    request.respond(body && typeof body === 'object' ? body : { success: false, error: 'AI recommendations are unavailable.' })
  }
}
