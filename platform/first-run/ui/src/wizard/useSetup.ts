// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The checklist state: each item's state and the facts behind it, as
// first-run's server reads them from their owners. A reload shows what the
// owners report.
import { ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { openSetupPage } from './setupPage.ts'
import { ITEMS, type Facts, type ItemId, type ItemState, type SetupState } from './items.ts'

// closed: setup does not continue on this instance; the workspace takes over.
export type View = 'loading' | 'password' | 'checklist' | 'error' | 'finished' | 'closed'

// The setup endpoints on the application API router.
export const OWNER_API = '/api/v1/first-run'
// The settings namespace first-run declares for the setup progress.
const SETTINGS_NAMESPACE = 'kickside.first-run'

export interface Owner {
  id: string
  email: string
  fullName: string
}

interface MeResponse {
  user?: { id?: string; email?: string; full_name?: string; current_password_required?: boolean }
}

type SetupAnswer = { success?: boolean; error?: string; open?: boolean } & Partial<SetupState>

const EMPTY: Facts = {
  appearance: { title: false, logo: false, layout: false },
  model_ready: false,
  included: 0,
  included_installed: 0,
  pending_setups: [],
  agent_tokens: 0,
  modules_reviewed: false,
}

export function useSetup() {
  const view = ref<View>('loading')
  const loadError = ref('')
  const owner = ref<Owner | null>(null)
  const state = ref<SetupState>({ items: [], remaining: 0, facts: EMPTY })
  const stepError = ref('')

  // read asks the setup endpoint; the endpoint policy refuses an account
  // without setup access, and an established instance has no setup to continue.
  async function read(): Promise<SetupAnswer> {
    const { data } = await api.get<SetupAnswer>(`${OWNER_API}/setup`)
    if (!data || typeof data !== 'object') throw new Error('The setup state returned no answer.')
    if (data.success === false) throw new Error(data.error || 'The setup state could not be read.')
    return data
  }

  function apply(answer: SetupAnswer) {
    const items = answer.items
    if (!Array.isArray(items) || !answer.facts || typeof answer.remaining !== 'number'
      || !ITEMS.every(item => items.some(row => row.id === item.id))) {
      throw new Error('The setup state returned no checklist.')
    }
    state.value = { items: answer.items, remaining: answer.remaining, facts: answer.facts }
  }

  // refresh reads the checklist again after an item.
  async function refresh() {
    const answer = await read()
    if (answer.open !== true) {
      view.value = 'closed'
      return
    }
    apply(answer)
  }

  async function boot() {
    view.value = 'loading'
    loadError.value = ''
    try {
      const { data: me } = await api.get<MeResponse>('/api/v1/user/me')
      owner.value = { id: me.user?.id || '', email: me.user?.email || '', fullName: me.user?.full_name || '' }
      const passwordPending = me.user?.current_password_required === false
      let answer: SetupAnswer
      try {
        answer = await read()
      } catch (cause) {
        const status = (cause as { response?: { status?: number } } | null)?.response?.status
        if (status === 403) {
          loadError.value = errMsg(cause, 'You need administrator access to continue setup.')
          view.value = 'error'
          return
        }
        throw cause
      }
      if (answer.open !== true) {
        view.value = 'closed'
        return
      }
      // An owner still on the generated password sets one on the setup page,
      // which returns here afterwards.
      if (passwordPending) {
        view.value = 'password'
        openSetupPage()
        return
      }
      apply(answer)
      view.value = 'checklist'
    } catch (cause) {
      loadError.value = errMsg(cause, 'Setup could not load. Check the connection and try again.')
      view.value = 'error'
    }
  }

  function itemState(id: ItemId): ItemState {
    return state.value.items.find(item => item.id === id)!.state
  }

  // markModulesReviewed stores in the workspace that the owner went through the
  // module picker.
  async function markModulesReviewed() {
    if (state.value.facts.modules_reviewed) return
    const { data } = await api.put<{ success?: boolean; error?: string }>('/api/v1/settings', { namespace: SETTINGS_NAMESPACE, key: 'modules_reviewed', value: true })
    if (data?.success !== true) throw new Error(data?.error || 'The setup progress could not be saved.')
  }

  return { view, loadError, owner, state, stepError, boot, refresh, itemState, markModulesReviewed }
}

export type Setup = ReturnType<typeof useSetup>
