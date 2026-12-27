import { ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import type { Adapter, ClassGroup, ImportReport, ModelCard, Preset, Profile, Readiness } from '../types.ts'
import { errorTypeOf, type ProviderErrorType } from '../providerBilling.ts'

// Admin data store for the models surface. Owns the four admin collections, the
// load lifecycle, and the profile / card mutations. Every mutation reloads the
// admin payload so derived views stay consistent.

function messageOf(e: unknown, fallback: string): string {
  const data = (e as any)?.response?.data ?? (e as any)?.data
  if (typeof data?.error === 'string' && data.error) return data.error
  if (typeof data?.message === 'string' && data.message) return data.message
  return e instanceof Error ? e.message : fallback
}

function errorTypeFromError(e: unknown): ProviderErrorType | undefined {
  return errorTypeOf((e as any)?.response?.data ?? (e as any)?.data)
}

type CheckResult = { ok: boolean; message: string; errorType?: ProviderErrorType }

export function useModelsApi() {
  const adapters = ref<Adapter[]>([])
  const presets = ref<Preset[]>([])
  const profiles = ref<Profile[]>([])
  const models = ref<ModelCard[]>([])
  const classes = ref<ClassGroup[]>([])
  // Whether class:fast resolves to a runnable model, as Models' readiness read
  // reports it; null until read.
  const readiness = ref<Readiness | null>(null)
  const loading = ref(true)
  const saving = ref(false)
  const discovering = ref('')
  const probing = ref('')
  const error = ref('')

  let loadSeq = 0
  let classesLoadSeq = 0
  let readinessSeq = 0

  async function loadReadiness(): Promise<void> {
    const seq = ++readinessSeq
    try {
      const { data } = await api.get('/api/v1/models/readiness')
      if (seq !== readinessSeq) return
      if (typeof data?.ready !== 'boolean') throw new Error('model readiness returned no answer')
      readiness.value = { ready: data.ready, ...(data.fast ? { fast: data.fast } : {}) }
    } catch (e) {
      if (seq !== readinessSeq) return
      readiness.value = null
      error.value = messageOf(e, 'failed to read model readiness')
    }
  }

  async function load(): Promise<void> {
    const seq = ++loadSeq
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/models/admin')
      if (seq !== loadSeq) return
      adapters.value = data.adapters ?? []
      presets.value = data.presets ?? []
      profiles.value = data.profiles ?? []
      models.value = data.models ?? []
      await loadReadiness()
    } catch (e) {
      if (seq === loadSeq) error.value = messageOf(e, 'failed to load models')
    } finally {
      if (seq === loadSeq) loading.value = false
    }
  }

  // Registry-resolved model classes (fast / nano / …): each class lists its
  // generate-capable members ranked by priority, the top one being what
  // class:<name> resolves to at runtime.
  async function loadClasses(): Promise<void> {
    const seq = ++classesLoadSeq
    try {
      const { data } = await api.get('/api/v1/models/classes')
      if (seq !== classesLoadSeq) return
      if (data?.success === false) throw new Error(data.error || 'failed to load model classes')
      classes.value = data.classes ?? []
    } catch (e) {
      if (seq === classesLoadSeq) {
        classes.value = []
        const status = (e as { response?: { status?: number } } | null)?.response?.status
        if (status !== 404) error.value = messageOf(e, 'failed to load model classes')
      }
    }
    // A class assignment changes what class:fast resolves to.
    await loadReadiness()
  }

  async function mutate(run: () => Promise<void>, fail: string): Promise<boolean> {
    saving.value = true
    error.value = ''
    try {
      await run()
      await load()
      return true
    } catch (e) {
      error.value = messageOf(e, fail)
      return false
    } finally {
      saving.value = false
    }
  }

  async function createProfile(body: Record<string, unknown>, generation = false) {
    let created: { profile: Profile; check?: { success: boolean; error_type?: ProviderErrorType } } | undefined
    await mutate(async () => {
      const { data } = await api.post('/api/v1/models/provider-profiles',
        generation ? { ...body, test_generation: true } : body)
      if (!data?.profile?.id) throw new Error('Provider profile creation returned no profile')
      created = { profile: data.profile, check: data.connection_test }
    }, 'failed to save profile')
    return created
  }

  async function saveProfile(mode: 'create' | 'edit', id: string, body: Record<string, unknown>): Promise<boolean> {
    if (mode === 'create') return Boolean(await createProfile(body))
    return mutate(async () => {
      await api.put(`/api/v1/models/provider-profiles/${encodeURIComponent(id)}`, body)
    }, 'failed to save profile')
  }

  function deleteProfile(id: string): Promise<boolean> {
    return mutate(() => api.delete(`/api/v1/models/provider-profiles/${encodeURIComponent(id)}`).then(() => {}), 'failed to delete profile')
  }

  function saveCard(body: Record<string, unknown>): Promise<boolean> {
    return mutate(() => api.put('/api/v1/models/cards', body).then(() => {}), 'failed to save model')
  }

  // Persist several cards in one mutation so the admin payload reloads once
  // (used by onboarding auto-assignment, which writes a model per class tier).
  function saveCards(bodies: Record<string, unknown>[]): Promise<boolean> {
    if (!bodies.length) return Promise.resolve(true)
    return mutate(async () => {
      for (const body of bodies) await api.put('/api/v1/models/cards', body)
    }, 'failed to save models')
  }

  function deleteCard(name: string): Promise<boolean> {
    return mutate(() => api.delete(`/api/v1/models/cards?name=${encodeURIComponent(name)}`).then(() => {}), 'failed to delete model')
  }

  // The portable model setup document (GET /models/export): profiles without
  // secret values, and the stored model cards.
  async function exportSetup(): Promise<unknown | null> {
    error.value = ''
    try {
      const { data } = await api.get('/api/v1/models/export')
      return data
    } catch (e) {
      error.value = messageOf(e, 'failed to export models')
      return null
    }
  }

  // Merges an export document (POST /models/import); the report lists created,
  // updated and unchanged profile ids and card names.
  async function importSetup(doc: unknown): Promise<ImportReport | null> {
    let report: ImportReport | null = null
    const ok = await mutate(async () => {
      const { data } = await api.post('/api/v1/models/import', doc)
      report = data as ImportReport
    }, 'failed to import models')
    return ok ? report : null
  }

  async function discover(id: string): Promise<CheckResult> {
    discovering.value = id
    error.value = ''
    try {
      const { data } = await api.post(`/api/v1/models/provider-profiles/${encodeURIComponent(id)}/discover`, {})
      await load()
      if (data && data.success === false) {
        error.value = data.error || 'connection failed'
        return { ok: false, message: error.value, errorType: errorTypeOf(data) }
      }
      return { ok: true, message: 'Connection succeeded' }
    } catch (e) {
      error.value = messageOf(e, 'connection failed')
      return { ok: false, message: error.value, errorType: errorTypeFromError(e) }
    } finally {
      discovering.value = ''
    }
  }

  // Authenticated connection check against the provider. Unlike discovery, this
  // does not create model cards; OpenAI-compatible profiles can use test_model
  // for a real chat-completions probe. A draft is a save payload tested as the
  // save would leave the profile: nothing is stored and the lists stay as they are.
  async function testProfile(id: string, generation = false, draft?: Record<string, unknown>): Promise<CheckResult> {
    error.value = ''
    try {
      const body: Record<string, unknown> = generation ? { generation: true } : {}
      if (draft) body.profile = draft
      const { data } = await api.post(`/api/v1/models/provider-profiles/${encodeURIComponent(id)}/test`, body)
      if (!draft) await load()
      if (data && data.success === false) {
        error.value = data.error || 'connection test failed'
        return { ok: false, message: error.value, errorType: errorTypeOf(data) }
      }
      return { ok: true, message: data?.message || 'Connection test succeeded' }
    } catch (e) {
      const message = messageOf(e, 'connection test failed')
      if (!draft) await load()
      error.value = message
      return { ok: false, message, errorType: errorTypeFromError(e) }
    }
  }

  async function testModel(name: string): Promise<{ ok: boolean; message: string; data?: any }> {
    probing.value = name
    error.value = ''
    try {
      const { data } = await api.post('/api/v1/models/cards/test', { name })
      if (data && data.success === false) {
        const message = data.error || data.message || 'model probe failed'
        return { ok: false, message, data: { ...data, error: data.error || data.message || message } }
      }
      return { ok: true, message: 'Model works', data }
    } catch (e) {
      const message = messageOf(e, 'model probe failed')
      return { ok: false, message, data: { success: false, model: name, error: message } }
    } finally {
      probing.value = ''
    }
  }

  return {
    adapters, presets, profiles, models, classes, readiness,
    loading, saving, discovering, probing, error,
    load, loadClasses, loadReadiness, createProfile, saveProfile, deleteProfile, saveCard, saveCards, deleteCard, discover, testProfile, testModel,
    exportSetup, importSetup,
  }
}
