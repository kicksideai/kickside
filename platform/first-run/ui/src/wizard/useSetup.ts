// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The wizard state: the facts each step derives from and the current step.
// Every fact is read from the API that owns it, so a reload resumes where the
// facts say. Skips of optional steps are a per-browser convenience.
import { computed, reactive, ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { apiMessage } from '../apiMessage.ts'
import { keeperHub } from '@hub/keeper-hub.ts'
import { installedModuleKeys } from '../instruments/recommendations.ts'
import { includedComponents, readOnboardingProfiles } from '../instruments/profiles.ts'
import { pendingRequiredSetups } from '../instruments/requiredSetups.ts'
import { useModelsApi } from '@models/app/useModelsApi.ts'
import { usableFastModelContext } from '@models/modelReadiness.ts'
import { skippedStore, type SkippedStore } from './skipped.ts'
import {
  factComplete, isOptionalStep, resumeStep, sequence, STEPS, stepComplete, WIZARD_STEPS,
  type Facts, type OptionalStep, type StepId, type WizardStep,
} from './steps.ts'

export type View = 'loading' | 'not-owner' | 'wizard' | 'error' | 'finished'

// The owner's setup endpoints on the application API router.
export const OWNER_API = '/api/v1/first-run'
// The package Enter workspace uninstalls.
export const COMPONENT = 'kickside/first-run'

export interface Owner {
  id: string
  email: string
  fullName: string
}

interface MeResponse {
  user?: { id?: string; email?: string; full_name?: string }
}

interface TokenList { count?: number; tokens?: unknown[] }

interface StateResponse {
  appearance?: { title?: boolean; logo?: boolean; layout?: boolean }
}

export function useSetup() {
  const hub = keeperHub(api)
  const models = useModelsApi()
  const view = ref<View>('loading')
  const loadError = ref('')
  const owner = ref<Owner | null>(null)
  const skipped = ref<OptionalStep[]>([])
  let skips: SkippedStore = skippedStore('')
  const facts = reactive<Facts>({
    passwordPending: false,
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set<string>(),
    included: [],
    pendingSetups: [],
    agentTokens: 0,
  })
  const current = ref<StepId>('workspace')
  const stepError = ref('')

  // The account step is behind the owner once the wizard opens.
  const steps = computed(() => sequence('account'))
  const index = computed(() => steps.value.indexOf(current.value))
  const resume = computed(() => resumeStep(steps.value, skipped.value, facts, true))

  function stepState(step: StepId): 'done' | 'skipped' | 'current' | 'upcoming' {
    if (step === 'account' || step === 'password') return 'done'
    if (step === current.value) return 'current'
    if (step === 'done') return 'upcoming'
    if (factComplete(step, facts)) return 'done'
    return stepComplete(step, skipped.value, facts) ? 'skipped' : 'upcoming'
  }

  // Reachable steps are the ones up to the first incomplete step; the owner
  // moves back freely and forward only through the flow.
  function reachable(step: StepId): boolean {
    const target = steps.value.indexOf(step)
    if (target < 0 || step === 'account' || step === 'password') return false
    return target <= Math.max(steps.value.indexOf(resume.value), index.value)
  }

  function tokenCount(list: TokenList | undefined): number {
    return typeof list?.count === 'number' ? list.count : (list?.tokens?.length || 0)
  }

  async function refreshAppearance() {
    const { data } = await api.get<StateResponse>(`${OWNER_API}/state`)
    facts.appearance = {
      title: data.appearance?.title === true,
      logo: data.appearance?.logo === true,
      layout: data.appearance?.layout === true,
    }
  }

  async function refreshInstalled() {
    const installed = await hub.listDependencies({ includeEntries: false, includeMigrations: false })
    facts.installed = installedModuleKeys(installed.dependencies || [], installed.modules || [])
  }

  async function refreshIncluded() {
    facts.included = includedComponents(await readOnboardingProfiles(api))
  }

  async function refreshSetups() {
    facts.pendingSetups = await pendingRequiredSetups(api, hub)
  }

  async function refreshModels() {
    await Promise.all([models.load(), models.loadClasses()])
    facts.modelReady = usableFastModelContext(models.profiles.value, models.models.value, models.classes.value) !== null
  }

  async function refreshTokens() {
    const { data } = await api.get<TokenList>('/api/v1/keeper/mcp/tokens')
    facts.agentTokens = tokenCount(data)
  }

  // The state read comes first: it answers 403 to anyone but the owner.
  async function loadFacts() {
    await refreshAppearance()
    await Promise.all([refreshModels(), refreshInstalled(), refreshIncluded(), refreshSetups(), refreshTokens()])
  }

  async function boot() {
    view.value = 'loading'
    loadError.value = ''
    try {
      const { data: me } = await api.get<MeResponse>('/api/v1/user/me')
      owner.value = { id: me.user?.id || '', email: me.user?.email || '', fullName: me.user?.full_name || '' }
      skips = skippedStore(owner.value.id)
      skipped.value = skips.read()
      await loadFacts()
      current.value = resume.value
      view.value = 'wizard'
    } catch (cause) {
      const status = (cause as { response?: { status?: number } }).response?.status
      if (status === 403) { view.value = 'not-owner'; return }
      loadError.value = apiMessage(cause, 'Setup could not load. Check the connection and try again.')
      view.value = 'error'
    }
  }

  function setSkipped(next: OptionalStep[]) {
    skipped.value = next
    skips.write(next)
  }

  function advance() {
    const next = steps.value[index.value + 1]
    if (next) current.value = next
  }

  // complete moves on after a step saved its result through its owner's API.
  // A step its facts complete no longer counts as skipped.
  function complete(step: WizardStep) {
    stepError.value = ''
    if (isOptionalStep(step) && skipped.value.includes(step)) setSkipped(skipped.value.filter(s => s !== step))
    advance()
  }

  // skip records that the owner passes an optional step or keeps its defaults.
  function skip(step: OptionalStep) {
    stepError.value = ''
    if (!skipped.value.includes(step)) setSkipped([...skipped.value, step])
    advance()
  }

  function back() {
    stepError.value = ''
    for (let i = index.value - 1; i >= 0; i--) {
      if (reachable(steps.value[i])) { current.value = steps.value[i]; return }
    }
  }

  function go(step: StepId) {
    if (!reachable(step)) return
    stepError.value = ''
    current.value = step
  }

  return {
    view, loadError, owner, skipped, facts, current, steps, index, resume, stepError, hub, models,
    stepState, reachable, boot, loadFacts, refreshAppearance, refreshInstalled, refreshSetups, refreshModels, refreshTokens,
    complete, skip, back, go, label: (step: StepId) => STEPS[step].label, wizardSteps: WIZARD_STEPS,
  }
}

export type Setup = ReturnType<typeof useSetup>
