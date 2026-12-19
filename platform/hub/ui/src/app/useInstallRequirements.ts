import { computed, ref, type Ref } from 'vue'
import { type HubInstallPlan, type HubParameter, type HubParameterValue, type HubPlanInstallArgs, type HubPlanRequirement } from '../keeper-hub.ts'
import { isTransitiveRequirement, requirementKey } from '../lib.ts'
import type { InstallDialogProps, SectionKey } from './useInstallDialog.ts'

// Keeper's suggestion source for a value another installed module binds to a
// parameter with the same short name.
export const SHORT_NAME_SOURCE = 'existing_short'

interface InstallRequirementsOptions {
  props: InstallDialogProps
  plan: Ref<HubInstallPlan | null>
  plannedRequest: Ref<HubPlanInstallArgs | null>
  activeSection: Ref<SectionKey>
  invalidatePlan: () => void
  refreshPlan: () => Promise<void>
  planCurrent: Ref<boolean>
}

interface Edit { value: HubParameterValue; transitive: boolean }

export function useInstallRequirements({ props, plan, plannedRequest, activeSection, invalidatePlan, refreshPlan, planCurrent }: InstallRequirementsOptions) {
  // ── Requirements ───────────────────────────────────────────────────────────
  const requirements = ref<HubPlanRequirement[]>([])
  // The operator's deliberate edits and accepted suggestions: the only values a
  // plan request carries besides the target.
  const edits = ref<Record<string, Edit>>({})
  // Text typed since the last plan. A draft that fails local validation stays
  // here, out of the request, and keeps the plan stale.
  const drafts = ref<Record<string, string>>({})
  // Group by module: the direct module first, then transitive, alpha within.
  const requirementGroups = computed(() => {
    const map = new Map<string, HubPlanRequirement[]>()
    for (const req of requirements.value) {
      const key = String(req.module || '')
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(req)
    }
    return Array.from(map.entries())
      .map(([module, items]) => ({ module, items, direct: !items.every(r => isTransitiveRequirement(r, props.component)) }))
      .sort((a, b) => (a.direct === b.direct ? a.module.localeCompare(b.module) : a.direct ? -1 : 1))
  })
  const rootRequirements = computed(() => requirements.value.filter(r => !isTransitiveRequirement(r, props.component)))
  const editableRequirements = computed(() => requirements.value.filter(r => !requirementReadOnly(r)))
  const transitiveRequirementCount = computed(() => requirements.value.length - rootRequirements.value.length)
  const missingRequirements = computed<string[]>(() =>
    requirements.value.filter(req => req.missing === true).map(requirementKey).filter(Boolean))
  const boundRequirementCount = computed(() => requirements.value.filter(r => !valueIsEmpty(r.value)).length)
  const autoFitCount = computed(() => autoFitEntries().length)
  const aiResolving = ref(false)
  const aiResolutionNotice = ref<{ tone: 'success' | 'warning'; message: string; code?: string; kind?: string; details?: unknown } | null>(null)
  let aiController: AbortController | null = null
  // Bumped to re-trigger the "scroll to + flash the first empty required field".
  const highlightTick = ref(0)

  const pendingSuggestions = ref<Record<string, HubPlanRequirement>>({})
  const pendingCount = computed(() => Object.keys(pendingSuggestions.value).length)
  let reviewRevision = 0

  // Structured values are values even when empty; only absent or blank text is empty.
  function valueIsEmpty(value: unknown): boolean {
    return value == null || (typeof value === 'string' && !value.trim())
  }
  function displayValue(value: unknown): string {
    return value == null ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value)
  }
  function declaredType(req: HubPlanRequirement): string {
    if (req.expected_type) return req.expected_type
    const values = [req.value, req.default, ...(req.suggestions || []).map(s => s.value)]
    for (const value of values) {
      if (typeof value === 'boolean' || typeof value === 'number') return typeof value
      if (Array.isArray(value)) return 'array'
      if (value && typeof value === 'object') return 'object'
    }
    return 'string'
  }
  function typedParameter(req: HubPlanRequirement, value: HubParameterValue): HubParameterValue {
    if (typeof value !== 'string') return value
    const text = value.trim()
    const kind = declaredType(req)
    if (kind === 'boolean') return /^(true|false)$/.test(text) ? text === 'true' : value
    if (kind === 'number' || kind === 'integer') return text && Number.isFinite(Number(text)) ? Number(text) : value
    if (kind === 'array' || kind === 'object') {
      try { return JSON.parse(text) as HubParameterValue } catch { return value }
    }
    return value
  }
  function typeMatches(req: HubPlanRequirement, value: unknown): boolean {
    const kind = declaredType(req)
    if (kind === 'array') return Array.isArray(value)
    if (kind === 'object') return value !== null && typeof value === 'object' && !Array.isArray(value)
    if (kind === 'integer') return typeof value === 'number' && Number.isInteger(value)
    return typeof value === kind && (kind !== 'number' || Number.isFinite(value))
  }
  function draftInvalid(req: HubPlanRequirement): boolean {
    const draft = drafts.value[requirementKey(req)]
    return draft !== undefined && !valueIsEmpty(draft) && !typeMatches(req, typedParameter(req, draft))
  }
  // Records the operator's edit. A valid edit joins the next plan request; a
  // cleared or locally invalid one leaves it. Every edit re-plans.
  function setParameter(req: HubPlanRequirement, value: HubParameterValue | undefined) {
    const key = requirementKey(req)
    if (!key || requirementReadOnly(req)) return
    const text = displayValue(value ?? '')
    const parsed = typedParameter(req, value ?? '')
    const edit = valueIsEmpty(parsed) || !typeMatches(req, parsed) ? undefined
      : { value: typeof parsed === 'string' ? parsed.trim() : parsed, transitive: isTransitiveRequirement(req, props.component) }
    if (drafts.value[key] === text && JSON.stringify(edits.value[key]) === JSON.stringify(edit)) return
    drafts.value = { ...drafts.value, [key]: text }
    const next = { ...edits.value }
    if (edit) next[key] = edit
    else delete next[key]
    edits.value = next
    invalidatePlan()
  }
  function updateParameterInput(req: HubPlanRequirement, value: string) {
    if (value !== requirementValue(req)) setParameter(req, value)
  }
  function requirementTypeInvalid(req: HubPlanRequirement): boolean {
    return draftInvalid(req)
  }
  function requirementTypeHint(req: HubPlanRequirement): string {
    const kind = declaredType(req)
    return kind === 'boolean' ? 'expects true or false' : `expects ${kind === 'integer' || kind === 'object' || kind === 'array' ? 'an' : 'a'} ${kind}`
  }
  const typeInvalidRequirements = computed<string[]>(() =>
    requirements.value.filter(draftInvalid).map(requirementKey).filter(Boolean))
  // The draft while the operator types, otherwise the value Keeper plans to install.
  function requirementValue(req: HubPlanRequirement): string {
    const draft = drafts.value[requirementKey(req)]
    return draft !== undefined ? draft : displayValue(req.value)
  }
  function requirementMissing(req: HubPlanRequirement): boolean {
    return req.missing === true
  }
  // Presentation only: a transitive row Keeper binds from its package or an
  // installed binding is shown read-only. Locks never decide what is sent.
  function requirementReadOnly(req: HubPlanRequirement): boolean {
    return isTransitiveRequirement(req, props.component) && req.missing !== true
      && req.value_source !== 'provided' && req.value_source !== 'provided_bare'
      && !(requirementKey(req) in edits.value) && !(requirementKey(req) in drafts.value)
  }
  // The deliberate edits as a plan request carries them, by full id.
  function intent(): { parameters: HubParameter[]; requirement_bindings: HubParameter[] } {
    const parameters: HubParameter[] = []
    const requirement_bindings: HubParameter[] = []
    for (const [name, edit] of Object.entries(edits.value)) {
      (edit.transitive ? requirement_bindings : parameters).push({ name, value: edit.value })
    }
    return { parameters, requirement_bindings }
  }
  // Suggestions the planner surfaced (existing bindings, package default, registry
  // candidates of the expected kind) → dropdown options for a typed requirement.
  function requirementOptions(req: HubPlanRequirement): { label: string; value: string; title?: string }[] {
    const seen = new Set<string>()
    const out: { label: string; value: string; title?: string }[] = []
    for (const s of req.suggestions || []) {
      const value = displayValue(s.value).trim()
      if (!value || seen.has(value)) continue
      seen.add(value)
      const label = String(s.label || value).trim()
      const title = [s.kind, s.source, s.description].filter(Boolean).map(String).join(' | ')
      out.push({ label: label && label !== value ? `${label} (${value})` : value, value, title })
    }
    return out
  }

  function recommendedValueFor(key: string): string {
    for (const p of plan.value?.recommended_parameters || []) {
      if (p.name === key && displayValue(p.value).trim() !== '') return displayValue(p.value)
    }
    return ''
  }

  function shortNameValue(req: HubPlanRequirement): string {
    const values = new Set((req.suggestions || []).filter(s => s.source === SHORT_NAME_SOURCE)
      .map(s => displayValue(s.value).trim()).filter(Boolean))
    return values.size === 1 ? [...values][0] : ''
  }

  function autoFitValue(req: HubPlanRequirement): string {
    const key = requirementKey(req)
    if (!key || requirementReadOnly(req) || !valueIsEmpty(requirementValue(req))) return ''
    const shortName = shortNameValue(req)
    if (shortName) return shortName
    const recommended = recommendedValueFor(key).trim()
    if (recommended) return recommended
    const def = displayValue(req.default).trim()
    if (def) return def
    const suggestions = requirementOptions(req).map(o => o.value).filter(Boolean)
    if (suggestions.length === 1) return suggestions[0]
    const ranked = rankedAutoFitOptions(req)
    return ranked.length && ranked[0].score > 0 && (ranked.length === 1 || ranked[0].score > ranked[1].score)
      ? ranked[0].value
      : ''
  }

  function rankedAutoFitOptions(req: HubPlanRequirement): { value: string; score: number }[] {
    if (String(req.expected_kind || '').trim() !== 'security.scope') return []
    return (req.suggestions || [])
      .map(s => {
        const value = displayValue(s.value).trim()
        const label = String(s.label || '').toLowerCase()
        const description = String(s.description || '').toLowerCase()
        let score = 0
        if (!value) score -= 1000
        if (label.includes('system') || description.includes('system') || description.includes('internal')) score -= 50
        if (label.includes('admin') || description.includes('full access') || description.includes('assign sparingly')) score -= 50
        if (description.includes('signed-in') || description.includes('authenticated')) score += 30
        if (label === 'user' || label === 'member') score += 20
        return { value, score }
      })
      .filter(o => o.value)
      .sort((a, b) => b.score - a.score || a.value.localeCompare(b.value))
  }

  function autoFitEntries(): HubParameter[] {
    const out: HubParameter[] = []
    for (const req of editableRequirements.value) {
      if (!requirementMissing(req)) continue
      const name = requirementKey(req)
      const value = autoFitValue(req)
      if (name && value) out.push({ name, value })
    }
    return out
  }

  function canAutoFitRequirement(req: HubPlanRequirement): boolean {
    return autoFitValue(req) !== ''
  }

  function autoFitRequirement(req: HubPlanRequirement) {
    const key = requirementKey(req)
    const value = autoFitValue(req)
    if (!key || !value) { activeSection.value = 'requirements'; highlightTick.value++; return }
    setParameter(req, value)
  }

  function autoFitRequirements() {
    const entries = autoFitEntries()
    if (!entries.length) { activeSection.value = 'requirements'; highlightTick.value++; return }
    for (const p of entries) {
      const req = requirements.value.find(r => requirementKey(r) === p.name)
      if (req) setParameter(req, String(p.value))
    }
  }

  function aiRequirements() {
    return editableRequirements.value.filter(req => valueIsEmpty(requirementValue(req))
      && (req.missing || req.value_source === 'conflict' || req.expected_type || requirementOptions(req).length))
      .map(req => ({ name: req.full_id || requirementKey(req) }))
  }
  const aiResolvableCount = computed(() => aiRequirements().length)

  function proposalValid(req: HubPlanRequirement, value: unknown): boolean {
    if (valueIsEmpty(value) || !typeMatches(req, value)) return false
    return !req.expected_kind || !!req.suggestions?.some(candidate => candidate.value === value)
  }
  function stageSuggestions(keys: string[]) {
    const remaining = { ...pendingSuggestions.value }
    for (const key of keys) {
      const proposal = remaining[key]
      if (proposal?.value === undefined) continue
      delete remaining[key]
      setParameter(proposal, proposal.value)
    }
    return remaining
  }
  async function acceptSuggestions(keys: string[]) {
    if (!planCurrent.value || aiResolving.value) return
    const remaining = stageSuggestions(keys)
    const revision = reviewRevision
    await refreshPlan()
    if (revision !== reviewRevision || !planCurrent.value) return
    const valid: Record<string, HubPlanRequirement> = {}
    for (const req of editableRequirements.value) {
      const key = requirementKey(req)
      const proposal = remaining[key]
      if (proposal && valueIsEmpty(requirementValue(req)) && req.expected_type === proposal.expected_type
          && req.expected_kind === proposal.expected_kind && proposalValid(req, proposal.value)) valid[key] = proposal
    }
    pendingSuggestions.value = valid
  }
  function rejectSuggestions(keys: string[]) {
    const next = { ...pendingSuggestions.value }
    for (const key of keys) delete next[key]
    pendingSuggestions.value = next
  }
  function editSuggestions(keys: string[]) {
    if (!planCurrent.value || aiResolving.value) return
    stageSuggestions(keys)
  }

  async function resolveRequirementsWithAI(target?: EventTarget | null) {
    const unresolved = aiRequirements()
    if (!planCurrent.value || !unresolved.length || aiResolving.value) return
    abortAI()
    const revision = reviewRevision
    const controller = new AbortController()
    aiController = controller
    aiResolving.value = true
    aiResolutionNotice.value = null
    pendingSuggestions.value = {}
    await new Promise<void>(resolve => {
      let settled = false
      let accepted = false
      const finish = (raw: unknown) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        if (controller.signal.aborted || revision !== reviewRevision || aiController !== controller) { resolve(); return }
        aiController = null
        const result = raw && typeof raw === 'object' ? raw as {
          success?: boolean; code?: string; error?: string; kind?: string; details?: unknown;
          parameters?: (HubParameter & { reason?: string })[]; requirements?: HubPlanRequirement[];
        } : {}
        if (result.success === true) {
          const selected = new Set(unresolved.map(row => row.name))
          const proposals: Record<string, HubPlanRequirement> = {}
          const returned = new Map((result.requirements || []).map(req => [req.full_id, req]))
          requirements.value = requirements.value.map(req => ({ ...req,
            resolution_error: returned.get(req.full_id)?.resolution_error }))
          for (const answer of result.parameters || []) {
            const req = requirements.value.find(req => (req.full_id || requirementKey(req)) === answer.name || requirementKey(req) === answer.name)
            if (!req || !selected.has(req.full_id || requirementKey(req)) || !proposalValid(req, answer.value)
                || typeof answer.reason !== 'string' || !answer.reason.trim()) {
              aiResolutionNotice.value = { tone: 'warning', code: 'INVALID_CHOICE', message: 'AI returns an invalid planned value or omits its reason. Choose a value manually.' }
              continue
            }
            proposals[requirementKey(req)] = { ...req, value: answer.value, choice_reason: answer.reason }
          }
          pendingSuggestions.value = proposals
          if (Object.keys(proposals).length) aiResolutionNotice.value = { tone: 'success', message: 'Review AI suggestions before applying.' }
          else if (!aiResolutionNotice.value) aiResolutionNotice.value = { tone: 'warning', message: 'No valid AI suggestion is available. Choose a value manually.' }
        } else {
          aiResolutionNotice.value = { tone: 'warning', code: result.code, kind: result.kind, details: result.details,
            message: result.error || 'AI could not resolve these settings. Choose a value manually.' }
        }
        aiResolving.value = false
        resolve()
      }
      const timer = setTimeout(() => {
        finish({ success: false, code: 'TIMEOUT', error: 'AI requirement resolution timed out.' })
        controller.abort()
      }, 20000)
      controller.signal.addEventListener('abort', () => {
        if (!settled) { settled = true; clearTimeout(timer); resolve() }
      }, { once: true })
      const request = plannedRequest.value
      const detail = {
        component: request?.component || props.component,
        ...(request?.version ? { version: request.version } : {}),
        ...(request?.id ? { current_id: request.id } : {}),
        parameters: request?.parameters || [],
        requirement_bindings: request?.requirement_bindings || [],
        requirements: unresolved, signal: controller.signal,
        accept: () => { if (!settled) accepted = true }, respond: finish,
      }
      target?.dispatchEvent(new CustomEvent('instrumentRequirementResolution', { detail, bubbles: true, composed: true }))
      if (!accepted) finish({ success: false, code: 'MODEL_UNAVAILABLE', error: 'Configure an AI model to suggest settings, or choose values manually.' })
    })
  }

  // Shows the plan as Keeper returned it. Edits for rows the plan no longer
  // has leave the request; drafts that fail local validation stay visible.
  function applyPlan(p: HubInstallPlan) {
    plan.value = p
    requirements.value = (p.requirements || []).filter(req => req.name !== 'required_setup' && req.short_name !== 'required_setup')
    const keys = new Set(requirements.value.map(requirementKey))
    edits.value = Object.fromEntries(Object.entries(edits.value).filter(([key]) => keys.has(key)))
    drafts.value = Object.fromEntries(Object.entries(drafts.value).filter(([key]) => {
      const req = requirements.value.find(row => requirementKey(row) === key)
      return req !== undefined && draftInvalid(req)
    }))
  }

  function abortAI() {
    aiController?.abort()
    aiController = null
    aiResolving.value = false
    reviewRevision++
    pendingSuggestions.value = {}
    aiResolutionNotice.value = null
  }

  function resetRequirements() {
    abortAI()
    requirements.value = []
    edits.value = {}
    drafts.value = {}
    aiResolving.value = false
    aiResolutionNotice.value = null
  }


  return {
    pendingSuggestions, pendingCount, acceptSuggestions, rejectSuggestions, editSuggestions, displayValue,
    requirements,
    requirementGroups, rootRequirements, editableRequirements, transitiveRequirementCount,
    missingRequirements, boundRequirementCount, autoFitCount, aiResolving, aiResolutionNotice,
    typeInvalidRequirements, highlightTick, aiResolvableCount,
    setParameter, updateParameterInput, requirementTypeInvalid, requirementTypeHint, requirementValue, requirementMissing,
    requirementReadOnly, requirementOptions, intent, applyPlan,
    recommendedValueFor, autoFitValue, canAutoFitRequirement, autoFitRequirement,
    autoFitRequirements, resolveRequirementsWithAI, abortAI, resetRequirements,
  }
}
