// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The wizard state: the facts each step derives from and the current step.
// Every fact is read from the API that owns it, so a reload resumes where the
// facts say. Skips of optional steps are a per-browser convenience.
import { computed, reactive, ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { readAgentTokens, readIncludedComponents, readInstalled, readModelReady, readPendingSetups } from './facts.ts'
import { openSetupPage } from './setupPage.ts'
import { skippedStore, type SkippedStore } from './skipped.ts'
import {
  factComplete, isOptionalStep, resumeStep, sequence, STEPS, stepComplete, WIZARD_STEPS,
  type Facts, type OptionalStep, type StepId, type WizardStep,
} from './steps.ts'

// closed: setup does not continue on this instance; the workspace takes over.
export type View = 'loading' | 'password' | 'wizard' | 'error' | 'finished' | 'closed'

// The setup endpoints on the application API router.
export const OWNER_API = '/api/v1/first-run'
// The splash first-run declares for Finish setup (kickside.first-run:splash.setup).
export const SETUP_SPLASH = 'first_run_setup'

export interface Owner {
  id: string
  email: string
  fullName: string
}

interface MeResponse {
  user?: { id?: string; email?: string; full_name?: string; current_password_required?: boolean }
}

// Appearance's manage read reports which workspace settings an administrator
// has saved, as Settings reports them.
interface NavManageResponse {
  overridden?: string[]
}

export function useSetup() {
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
    modulesReviewed: false,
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

  async function refreshAppearance() {
    const { data } = await api.get<NavManageResponse>('/api/v1/nav/list', { params: { manage: 1 } })
    if (!Array.isArray(data.overridden)) throw new Error('The workspace settings returned no saved keys.')
    const saved = new Set(data.overridden)
    facts.appearance = { title: saved.has('title'), logo: saved.has('logo_url'), layout: saved.has('layout') }
  }

  async function refreshInstalled() {
    facts.installed = await readInstalled(api)
  }

  async function refreshIncluded() {
    facts.included = await readIncludedComponents(api)
  }

  async function refreshSetups() {
    facts.pendingSetups = await readPendingSetups(api)
  }

  async function refreshModels() {
    facts.modelReady = await readModelReady(api)
  }

  async function refreshTokens() {
    facts.agentTokens = await readAgentTokens(api)
  }

  // The rest of the facts, read once the workspace settings answered.
  async function loadFacts() {
    await Promise.all([refreshModels(), refreshInstalled(), refreshIncluded(), refreshSetups(), refreshTokens()])
  }

  async function boot() {
    view.value = 'loading'
    loadError.value = ''
    try {
      const { data: me } = await api.get<MeResponse>('/api/v1/user/me')
      owner.value = { id: me.user?.id || '', email: me.user?.email || '', fullName: me.user?.full_name || '' }
      facts.passwordPending = me.user?.current_password_required === false
      // The first setup read: the setup endpoint policy refuses an account
      // without setup access, and an established instance has no setup to continue.
      let state: { open?: boolean }
      try {
        state = (await api.get<{ open?: boolean }>(`${OWNER_API}/setup`)).data
      } catch (cause) {
        const status = (cause as { response?: { status?: number } } | null)?.response?.status
        if (status === 403) {
          loadError.value = errMsg(cause, 'You need administrator access to continue setup.')
          view.value = 'error'
          return
        }
        throw cause
      }
      if (state.open !== true) {
        view.value = 'closed'
        return
      }
      await refreshAppearance()
      // An owner still on the generated password sets one on the setup page,
      // which returns here afterwards.
      if (facts.passwordPending) {
        view.value = 'password'
        openSetupPage()
        return
      }
      skips = skippedStore(owner.value.id)
      skipped.value = skips.read()
      facts.modulesReviewed = skipped.value.includes('instruments')
      // The Finish setup splash is seen once the owner opens setup; leaving
      // setup unfinished shows it again on the next workspace load.
      await api.delete(`/api/v1/ui/splash/${SETUP_SPLASH}/seen`)
      await loadFacts()
      current.value = resume.value
      view.value = 'wizard'
    } catch (cause) {
      loadError.value = errMsg(cause, 'Setup could not load. Check the connection and try again.')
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
  // Passing the modules step is recorded here whether or not modules were added.
  function skip(step: OptionalStep) {
    stepError.value = ''
    if (step === 'instruments') facts.modulesReviewed = true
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
    view, loadError, owner, skipped, facts, current, steps, index, resume, stepError,
    stepState, reachable, boot, loadFacts, refreshAppearance, refreshInstalled, refreshSetups, refreshModels, refreshTokens,
    complete, skip, back, go, label: (step: StepId) => STEPS[step].label, wizardSteps: WIZARD_STEPS,
  }
}

export type Setup = ReturnType<typeof useSetup>
