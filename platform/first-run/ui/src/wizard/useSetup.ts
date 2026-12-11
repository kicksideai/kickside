// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The wizard state: which view the visitor sees, the facts each step derives
// from, the owner's checkpoint and the current step. Every write goes through
// the owner's session to the API that owns the data.
import { computed, reactive, ref } from 'vue'
import { api, apiMessage } from '@wippy-fe/proxy'
import { keeperHub } from '@hub/keeper-hub.ts'
import type { SetupConfig } from '../config.ts'
import { clearToken, onSessionExpired, readToken, storeToken } from '../host/session.ts'
import { installedModuleKeys } from '../instruments/recommendations.ts'
import { useModelsApi } from '@models/app/useModelsApi.ts'
import { usableFastModelContext } from '@models/modelReadiness.ts'
import {
  emptyCheckpoint, normalizeCheckpoint, resumeStep, sequence, STEPS, stepComplete, WIZARD_STEPS,
  type Checkpoint, type Facts, type SkippableStep, type StepId,
} from './steps.ts'

export type View = 'loading' | 'account' | 'exposed' | 'signin' | 'not-owner' | 'wizard' | 'error' | 'finished'

export interface Owner {
  id: string
  email: string
  fullName: string
}

interface MeResponse {
  user?: { id?: string; email?: string; full_name?: string; current_password_required?: boolean }
}

interface StateResponse {
  checkpoint?: unknown
  appearance?: { title?: boolean; logo?: boolean; layout?: boolean }
}

export function useSetup(config: SetupConfig) {
  const hub = keeperHub(api)
  const models = useModelsApi()
  const view = ref<View>('loading')
  const loadError = ref('')
  const owner = ref<Owner | null>(null)
  const entry = ref<'account' | 'password' | 'none'>('none')
  const checkpoint = ref<Checkpoint>(emptyCheckpoint())
  const facts = reactive<Facts>({
    passwordPending: false,
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set<string>(),
    agentTokens: 0,
  })
  const current = ref<StepId>('workspace')
  const checkpointError = ref('')

  const steps = computed(() => sequence(entry.value))
  const index = computed(() => steps.value.indexOf(current.value))
  // A signed-in owner has an account; only a signed-out local visitor starts there.
  const resume = computed(() => resumeStep(steps.value, checkpoint.value, facts, owner.value !== null))

  function stepState(step: StepId): 'done' | 'skipped' | 'current' | 'upcoming' {
    if (step === current.value) return 'current'
    if (step === 'account') return 'done'
    if (step === 'password') return facts.passwordPending ? 'upcoming' : 'done'
    if (step === 'done') return 'upcoming'
    if (checkpoint.value.skipped.includes(step) && !factComplete(step)) return 'skipped'
    return stepComplete(step, checkpoint.value, facts) ? 'done' : 'upcoming'
  }

  function factComplete(step: SkippableStep): boolean {
    return stepComplete(step, { ...checkpoint.value, skipped: [] }, facts)
  }

  // reachable steps are the ones before the first incomplete step; the owner
  // moves back freely and forward only through the flow.
  function reachable(step: StepId): boolean {
    const target = steps.value.indexOf(step)
    if (target < 0) return false
    if (step === 'account' || step === 'password') return false
    return target <= Math.max(steps.value.indexOf(resume.value), index.value)
  }

  async function loadFacts() {
    const [state, , installed, tokens] = await Promise.all([
      api.get<StateResponse>(`${config.ownerApi}/state`).then(r => r.data),
      Promise.all([models.load(), models.loadClasses()]),
      hub.listDependencies({ includeEntries: false, includeMigrations: false }),
      api.get<{ count?: number; tokens?: unknown[] }>('/api/v1/keeper/mcp/tokens').then(r => r.data),
    ])
    checkpoint.value = normalizeCheckpoint(state.checkpoint)
    facts.appearance = {
      title: state.appearance?.title === true,
      logo: state.appearance?.logo === true,
      layout: state.appearance?.layout === true,
    }
    facts.modelReady = usableFastModelContext(models.profiles.value, models.models.value, models.classes.value) !== null
    facts.installed = installedModuleKeys(installed.dependencies || [], installed.modules || [])
    facts.agentTokens = typeof tokens?.count === 'number' ? tokens.count : (tokens?.tokens?.length || 0)
  }

  async function refreshInstalled() {
    const installed = await hub.listDependencies({ includeEntries: false, includeMigrations: false })
    facts.installed = installedModuleKeys(installed.dependencies || [], installed.modules || [])
  }

  function signedOutView(): View {
    if (config.mode === 'local') return 'account'
    if (config.mode === 'exposed') return 'exposed'
    return 'signin'
  }

  async function boot() {
    view.value = 'loading'
    loadError.value = ''
    if (!readToken()) {
      entry.value = config.mode === 'local' ? 'account' : 'none'
      if (config.mode === 'local') current.value = 'account'
      view.value = signedOutView()
      return
    }
    try {
      const { data: me } = await api.get<MeResponse>('/api/v1/user/me')
      owner.value = {
        id: me.user?.id || '',
        email: me.user?.email || '',
        fullName: me.user?.full_name || '',
      }
      facts.passwordPending = me.user?.current_password_required === false
      if (facts.passwordPending) entry.value = 'password'
      else if (entry.value === 'none') entry.value = 'account'
      await loadFacts()
      current.value = resume.value
      view.value = 'wizard'
    } catch (cause) {
      const response = (cause as { response?: { status?: number; data?: { code?: string } } }).response
      if (response?.status === 401) {
        clearToken()
        entry.value = config.mode === 'local' ? 'account' : 'none'
        if (config.mode === 'local') current.value = 'account'
        view.value = signedOutView()
        return
      }
      if (response?.status === 403) { view.value = 'not-owner'; return }
      if (response?.status === 409) { clearToken(); view.value = signedOutView(); return }
      loadError.value = apiMessage(cause, 'Setup could not load. Check the connection and try again.')
      view.value = 'error'
    }
  }

  onSessionExpired(() => {
    if (view.value !== 'wizard') return
    clearToken()
    view.value = 'signin'
  })

  async function accountCreatedWith(token: string) {
    storeToken(token)
    entry.value = 'account'
    await boot()
  }

  async function saveCheckpoint(next: Checkpoint): Promise<boolean> {
    checkpointError.value = ''
    try {
      const { data } = await api.put<{ checkpoint?: unknown }>(`${config.ownerApi}/checkpoint`, next)
      checkpoint.value = normalizeCheckpoint(data.checkpoint ?? next)
      return true
    } catch (cause) {
      checkpointError.value = apiMessage(cause, 'Setup progress could not be saved. Try again.')
      return false
    }
  }

  function advance() {
    const next = steps.value[index.value + 1]
    if (next) current.value = next
  }

  // complete moves on after a step saved its result through its owner's API.
  // A step completed by its facts no longer counts as skipped.
  async function complete(step: SkippableStep) {
    if (checkpoint.value.skipped.includes(step)) {
      const saved = await saveCheckpoint({ ...checkpoint.value, skipped: checkpoint.value.skipped.filter(s => s !== step) })
      if (!saved) return
    }
    advance()
  }

  // skip records an explicit skip, or that the owner keeps the defaults.
  async function skip(step: SkippableStep) {
    if (!checkpoint.value.skipped.includes(step)) {
      const saved = await saveCheckpoint({ ...checkpoint.value, skipped: [...checkpoint.value.skipped, step] })
      if (!saved) return
    }
    advance()
  }

  function back() {
    for (let i = index.value - 1; i >= 0; i--) {
      if (reachable(steps.value[i])) { current.value = steps.value[i]; return }
    }
  }

  function go(step: StepId) {
    if (reachable(step)) current.value = step
  }

  function passwordSet(token: string) {
    storeToken(token)
    facts.passwordPending = false
    advance()
  }

  const progress = {
    async recordRoots(components: string[]) {
      const roots = [...checkpoint.value.roots]
      const seen = new Set(roots.map(root => root.toLowerCase()))
      for (const component of components) if (!seen.has(component.toLowerCase())) roots.push(component)
      if (roots.length !== checkpoint.value.roots.length) {
        if (!await saveCheckpoint({ ...checkpoint.value, roots })) throw new Error(checkpointError.value)
      }
    },
    async recordSetups(component: string, descriptors: string[]) {
      if (!await saveCheckpoint({ ...checkpoint.value, setups: { ...checkpoint.value.setups, [component]: descriptors } })) {
        throw new Error(checkpointError.value)
      }
    },
    async clearSetups(component: string) {
      const setups = { ...checkpoint.value.setups }
      delete setups[component]
      if (!await saveCheckpoint({ ...checkpoint.value, setups })) throw new Error(checkpointError.value)
    },
  }

  return {
    config, view, loadError, owner, entry, checkpoint, facts, current, steps, index, resume, checkpointError, hub, models,
    stepState, reachable, boot, loadFacts, refreshInstalled, accountCreatedWith, saveCheckpoint, complete, skip, back, go,
    passwordSet, progress, label: (step: StepId) => STEPS[step].label, wizardSteps: WIZARD_STEPS,
  }
}

export type Setup = ReturnType<typeof useSetup>
