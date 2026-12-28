import type { Ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import type { Automation, AutomationType } from './automation-types'

interface AutomationDataOptions {
  automations: Ref<Automation[]>
  types: Ref<AutomationType[]>
  loading: Ref<boolean>
  error: Ref<string>
  parentId: () => string | undefined
  syncRealtimeSubscriptions: () => void
}

export function useAutomationData({ automations, types, loading, error, parentId, syncRealtimeSubscriptions }: AutomationDataOptions) {
  let typesError = ''

  async function fetchTypes() {
    typesError = ''
    try {
      const { data } = await api.get('/api/v1/automations/types')
      if (!data?.success) throw new Error(errMsg({ response: { data } }, 'failed to load automation types'))
      types.value = data.types || []
    } catch (e) {
      types.value = []
      const status = (e as { response?: { status?: number } } | null)?.response?.status
      if (status !== 404) {
        typesError = errMsg(e, 'failed to load automation types')
        error.value = typesError
      }
    }
  }

  const beginFetch = latestRequest()
  async function fetchAutomations() {
    const current = beginFetch()
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/automations', { params: { class: 'automation', parent_id: parentId() } })
      if (!data?.success) throw new Error(errMsg(data?.error, 'failed to load automations'))
      if (!current()) return
      automations.value = data.automations || []
      syncRealtimeSubscriptions()
    } catch (e) {
      if (!current()) return
      syncRealtimeSubscriptions()
      error.value = errMsg(e, 'failed to load automations')
    } finally {
      if (current()) loading.value = false
    }
  }

  async function reload() {
    await fetchTypes()
    await fetchAutomations()
    if (!error.value && typesError) error.value = typesError
  }

  return { fetchTypes, fetchAutomations, reload }
}
