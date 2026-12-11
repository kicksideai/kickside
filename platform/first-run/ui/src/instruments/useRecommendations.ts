// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref, type ComputedRef, type Ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import type { keeperHub, HubModuleListItem } from '@hub/keeper-hub.ts'
import { boundedAssistCandidates, deterministicRecommendationIds, intersectRecommendedIds, type ConfiguredComponentContext } from './recommendations.ts'

interface RecommendationGroup { modules: HubModuleListItem[] }
interface RecommendationEngineOptions {
  hub: ReturnType<typeof keeperHub>
  // The owner's recommendations endpoint, e.g. /api/v1/first-run/recommendations.
  endpoint: string
  // Recommendations use the configured fast model; without one the owner
  // matches the catalog or browses instead.
  modelReady: () => boolean
  prompt: Ref<string>
  tokens: ComputedRef<string[]>
  catalogGroups: ComputedRef<RecommendationGroup[]>
  matchingGroups: ComputedRef<Parameters<typeof deterministicRecommendationIds>[0]>
  workspaceComponents: ComputedRef<ConfiguredComponentContext[]>
  mergeCandidates: (rows: HubModuleListItem[]) => void
  addQueued: (ids: string[]) => void
  apiMessage: (cause: unknown, fallback: string) => string
  error: Ref<string>
}

const TIMEOUT_MS = 30_000

export function useRecommendations({ hub, endpoint, modelReady, prompt, tokens, catalogGroups, matchingGroups, workspaceComponents, mergeCandidates, addQueued, apiMessage, error }: RecommendationEngineOptions) {
  const searching = ref(false)
  const recommendationNotice = ref<{ tone: 'success' | 'info' | 'warning'; message: string } | null>(null)
  let assistController: AbortController | null = null

async function recommend() {
  if (searching.value) return
  const terms = tokens.value.slice(0, 6)
  if (!terms.length) return
  searching.value = true
  error.value = ''
  try {
    const results = await Promise.all(terms.map(term =>
      hub.browseModules({ query: term, pageSize: 100 }).then(result => result.items || []).catch(() => [])))
    for (const rows of results) mergeCandidates(rows)
    const groundedModules = catalogGroups.value.flatMap(group => group.modules)
    const assisted = await requestAssistedRanking(groundedModules)
    if (assisted.status !== 'success') {
      recommendationNotice.value = {
        tone: 'warning',
        message: assisted.message || 'AI recommendations are unavailable. You can match the catalog or browse modules instead.',
      }
      return
    }
    if (!assisted.ids.length) {
      recommendationNotice.value = { tone: 'info', message: 'No catalog module fits that description. Try other words or browse modules.' }
      return
    }
    addQueued(assisted.ids)
    recommendationNotice.value = {
      tone: 'success',
      message: `${assisted.ids.length} module${assisted.ids.length === 1 ? '' : 's'} added to your selection. Review the list, then install.`,
    }
  } catch (cause) {
    recommendationNotice.value = { tone: 'warning', message: apiMessage(cause, 'AI recommendations are unavailable.') }
  } finally {
    searching.value = false
  }
}

function recommendationNeed(): string {
  return prompt.value.trim()
}

interface AssistedRankingResult {
  status: 'success' | 'unavailable' | 'error'
  ids: string[]
  message?: string
}

function normalizeAssistedResult(value: unknown, candidateIds: string[]): AssistedRankingResult {
  if (Array.isArray(value)) return { status: 'success', ids: intersectRecommendedIds(value, candidateIds) }
  if (!value || typeof value !== 'object') return { status: 'error', ids: [], message: 'The recommendation service returned an invalid response.' }
  const row = value as { success?: unknown; component_ids?: unknown; code?: unknown; error?: unknown }
  if (row.success === true) return { status: 'success', ids: intersectRecommendedIds(row.component_ids, candidateIds) }
  const message = typeof row.error === 'string' && row.error.trim() ? row.error.trim() : 'AI recommendations are unavailable.'
  return { status: row.code === 'MODEL_UNAVAILABLE' ? 'unavailable' : 'error', ids: [], message }
}

async function requestAssistedRanking(modules: HubModuleListItem[]): Promise<AssistedRankingResult> {
  const candidates = boundedAssistCandidates(modules)
  const candidateIds = candidates.map(candidate => candidate.component)
  if (!candidateIds.length) return { status: 'error', ids: [], message: 'No installable catalog modules are available.' }
  if (!modelReady()) {
    return { status: 'unavailable', ids: [], message: 'Connect an AI model to get recommendations. You can match the catalog or browse modules instead.' }
  }
  if (assistController) assistController.abort()
  const controller = new AbortController()
  assistController = controller
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const { data } = await api.post(endpoint, {
      need: recommendationNeed(),
      candidates,
      workspace_context: { configured_components: workspaceComponents.value },
    }, { signal: controller.signal })
    return normalizeAssistedResult(data, candidateIds)
  } catch (cause) {
    if (controller.signal.aborted) return { status: 'error', ids: [], message: 'AI recommendations timed out.' }
    const body = (cause as { response?: { data?: unknown } })?.response?.data
    if (body && typeof body === 'object') return normalizeAssistedResult(body, candidateIds)
    return { status: 'error', ids: [], message: apiMessage(cause, 'AI recommendations are unavailable.') }
  } finally {
    clearTimeout(timer)
    if (assistController === controller) assistController = null
  }
}

function matchCatalog() {
  const ids = deterministicRecommendationIds(matchingGroups.value)
  if (!ids.length) {
    recommendationNotice.value = { tone: 'info', message: 'No catalog modules match. Try another description or browse modules.' }
    return
  }
  addQueued(ids)
  recommendationNotice.value = {
    tone: 'info',
    message: `${ids.length} module${ids.length === 1 ? '' : 's'} matched from the catalog and added to your selection.`,
  }
}

  function abort() {
    assistController?.abort()
    assistController = null
  }

  return { searching, recommendationNotice, recommend, matchCatalog, abort }
}
