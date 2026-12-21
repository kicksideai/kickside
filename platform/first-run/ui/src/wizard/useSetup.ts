// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The checklist state: the facts each item derives from. Every fact is read
// from the API that owns it, so a reload shows what the owners report.
import { onBeforeUnmount, reactive, ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { readAgentTokens, readIncludedComponents, readInstallRun, readInstalled, readModelReady, readPendingSetups } from './facts.ts'
import { openSetupPage } from './setupPage.ts'
import type { Facts, InstallRunFact } from './items.ts'

// closed: setup does not continue on this instance; the workspace takes over.
export type View = 'loading' | 'password' | 'checklist' | 'error' | 'finished' | 'closed'

// The setup endpoints on the application API router.
export const OWNER_API = '/api/v1/first-run'
// The settings namespace first-run declares for the setup progress.
const SETTINGS_NAMESPACE = 'kickside.first-run'
// The Hub's module picker announces a started or changed install run with this window event.
export const INSTALL_RUN_CHANGED = 'kickside:install-run-changed'
const INSTALL_RUN_POLL_MS = 2000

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
  const facts = reactive<Facts>({
    appearance: { title: false, logo: false, layout: false },
    modelReady: false,
    installed: new Set<string>(),
    included: [],
    pendingSetups: [],
    agentTokens: 0,
    modulesReviewed: false,
    installRun: { state: 'none', modules: [] },
  })
  const stepError = ref('')
  let installRunTimer: ReturnType<typeof setTimeout> | undefined
  // The newest read wins; an answer that arrives after a newer read or after unmount is dropped.
  let installRunRead = 0
  let stopped = false
  // The settled run already reflected in the installed modules and setups; the first read is part of the boot.
  let settledRun = ''
  let booted = false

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

  function followInstallRun() {
    if (installRunTimer) clearTimeout(installRunTimer)
    installRunTimer = setTimeout(installRunChanged, INSTALL_RUN_POLL_MS)
  }

  // refreshInstallRun reads the Hub's install run and follows it while it runs. When a run is seen settled for
  // the first time, the modules it installed and their required setup are read again.
  async function refreshInstallRun() {
    if (installRunTimer) clearTimeout(installRunTimer)
    installRunTimer = undefined
    const read = ++installRunRead
    let next: InstallRunFact
    try {
      next = await readInstallRun(api)
    } catch (cause) {
      // A failed read while modules install keeps following the run.
      if (!stopped && read === installRunRead && facts.installRun.state === 'running') followInstallRun()
      throw cause
    }
    if (stopped || read !== installRunRead) return
    facts.installRun = next
    const first = !booted
    booted = true
    if (next.state === 'running') return followInstallRun()
    if (!next.id || next.id === settledRun) return
    settledRun = next.id
    if (!first) await Promise.all([refreshInstalled(), refreshSetups()])
  }

  function installRunChanged() {
    void refreshInstallRun().catch(cause => { stepError.value = errMsg(cause, 'The module installs could not be read.') })
  }
  window.addEventListener(INSTALL_RUN_CHANGED, installRunChanged)
  onBeforeUnmount(() => {
    stopped = true
    window.removeEventListener(INSTALL_RUN_CHANGED, installRunChanged)
    if (installRunTimer) clearTimeout(installRunTimer)
  })

  // The rest of the facts, read once the workspace settings answered.
  async function loadFacts() {
    await Promise.all([refreshModels(), refreshInstalled(), refreshIncluded(), refreshSetups(), refreshTokens(), refreshInstallRun()])
  }

  async function boot() {
    view.value = 'loading'
    loadError.value = ''
    try {
      const { data: me } = await api.get<MeResponse>('/api/v1/user/me')
      owner.value = { id: me.user?.id || '', email: me.user?.email || '', fullName: me.user?.full_name || '' }
      const passwordPending = me.user?.current_password_required === false
      // The first setup read: the setup endpoint policy refuses an account
      // without setup access, and an established instance has no setup to continue.
      let state: { open?: boolean; modules_reviewed?: boolean }
      try {
        state = (await api.get<{ open?: boolean; modules_reviewed?: boolean }>(`${OWNER_API}/setup`)).data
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
      if (passwordPending) {
        view.value = 'password'
        openSetupPage()
        return
      }
      facts.modulesReviewed = state.modules_reviewed === true
      await loadFacts()
      view.value = 'checklist'
    } catch (cause) {
      loadError.value = errMsg(cause, 'Setup could not load. Check the connection and try again.')
      view.value = 'error'
    }
  }

  // markModulesReviewed stores in the workspace that the owner went through the
  // module picker.
  async function markModulesReviewed() {
    if (facts.modulesReviewed) return
    const { data } = await api.put<{ success?: boolean; error?: string }>('/api/v1/settings', { namespace: SETTINGS_NAMESPACE, key: 'modules_reviewed', value: true })
    if (data?.success !== true) throw new Error(data?.error || 'The setup progress could not be saved.')
    facts.modulesReviewed = true
  }

  return {
    view, loadError, owner, facts, stepError,
    boot, loadFacts, refreshAppearance, refreshInstalled, refreshSetups, refreshModels, refreshTokens, refreshInstallRun, markModulesReviewed,
  }
}

export type Setup = ReturnType<typeof useSetup>
