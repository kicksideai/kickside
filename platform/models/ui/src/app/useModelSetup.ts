// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Focused model setup over the models admin API, shared by the onboarding
// element and browser setup: pick a provider, enter only the credential it
// needs, connect, then choose which model backs each capability class. The
// preset supplies endpoint defaults, and defaults are picked for empty tiers.
import { computed, ref } from 'vue'
import type { ClassGroup, ModelCard, Preset } from '../types.ts'
import { useModelsApi } from './useModelsApi.ts'
import { makeLookups } from './presenters.ts'
import { isBuiltInEditorTag, specForProviderTag } from '../providerSpecs.ts'
import { availableForGeneration, hasEmbedding, usableFastModelContext } from '../modelReadiness.ts'
import { connectFailure, type ProviderErrorType } from '../providerBilling.ts'

export type ModelStage = 'pick' | 'connect' | 'review'

const COMPAT_EDITOR = 'kickside-model-provider-openai-compatible'
const COMPAT_PROVIDER = 'wippy.llm.openai_compat:provider'
const GENERATION_CHECK_PROVIDERS = ['wippy.llm.claude:provider', 'wippy.llm.google.generative_ai:provider']

// Native first-party providers. Their catalogs are small and curated; aggregator
// providers carry hundreds of obscure models, so defaults never come from them
// while a native option exists.
const NATIVE_PROVIDERS = new Set([
  'wippy.llm.openai:provider',
  'wippy.llm.claude:provider',
  'wippy.llm.google.generative_ai:provider',
  'wippy.llm.google.vertex:provider',
  'wippy.llm.bedrock:provider',
])
// Non-text variants that never back a generation tier.
const NON_CHAT = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i

function isNative(model: ModelCard): boolean {
  return NATIVE_PROVIDERS.has(model.provider_id || '')
}

// Capability proxy for ranking: completion price, then context window.
function capabilityScore(model: ModelCard): number | undefined {
  const pricing = model.pricing as Record<string, unknown> | undefined
  const price = Number(pricing?.completion ?? pricing?.output ?? pricing?.prompt ?? 0)
  if (Number.isFinite(price) && price > 0) return price
  if (model.max_tokens != null) return model.max_tokens / 1e6
}

function compareOptionalLimit(a?: number | null, b?: number | null): number {
  if (a == null) return b == null ? 0 : -1
  return b == null ? 1 : a - b
}

// A full card overlay that sets the model's class list and priority exactly.
function cardWithClasses(model: ModelCard, classList: string[], priority: number): Record<string, unknown> {
  return {
    name: model.name,
    title: model.title || model.name,
    description: model.description || '',
    provider_id: model.provider_id,
    provider_profile_id: model.provider_profile_id || undefined,
    provider_model: model.provider_model || model.name,
    capabilities: [...(model.capabilities ?? [])],
    classes: classList,
    priority,
    pricing: model.pricing ?? {},
    options: model.options ?? {},
    metadata: model.metadata ?? {},
    source: model.source === 'registry' ? 'overlay' : (model.source || 'overlay'),
  }
}

export function editorTagFor(preset: Preset | null, adapterTag?: string): string {
  return preset?.profile_editor_tag || adapterTag || COMPAT_EDITOR
}

export function useModelSetup() {
  const store = useModelsApi()
  const { adapters, presets, profiles, models, classes, loading, saving, error } = store
  const lookups = makeLookups(() => adapters.value, () => profiles.value)

  const stage = ref<ModelStage>('pick')
  const selectedPreset = ref<Preset | null>(null)
  const connectMessage = ref('')
  const connectFail = ref('')
  const connectBillingUrl = ref('')
  const busy = ref(false)
  const generationCheck = ref(false)

  // Presets shown as onboarding tiles. Niche variants (onboarding === false)
  // stay in full Models settings so the same provider never appears twice.
  const onboardingPresets = computed(() => presets.value.filter(preset => preset.onboarding !== false))

  const selectedProviderId = computed(() => selectedPreset.value?.provider_id || COMPAT_PROVIDER)
  const selectedAdapter = computed(() => lookups.adapterFor(selectedProviderId.value))
  const selectedEditorTag = computed(() => editorTagFor(selectedPreset.value, selectedAdapter.value?.profile_editor_tag))
  const spec = computed(() => specForProviderTag(selectedEditorTag.value))
  const useBuiltInEditor = computed(() => isBuiltInEditorTag(selectedEditorTag.value))
  const offersGenerationCheck = computed(() => GENERATION_CHECK_PROVIDERS.includes(selectedProviderId.value))

  const generateModels = computed(() => models.value.filter(availableForGeneration))
  const embedModels = computed(() => models.value.filter(model => model.enabled !== false && hasEmbedding(model)))
  const discoveredModels = computed(() => models.value.filter(model => model.source === 'discovered'))
  const generateClasses = computed(() => classes.value.filter(c => c.declared && c.capability !== 'embed'))
  const embedClasses = computed(() => classes.value.filter(c => c.declared && c.capability === 'embed'))
  const sections = computed(() => [
    { key: 'generate', title: 'Default model per capability', classes: generateClasses.value, models: generateModels.value },
    { key: 'embed', title: 'Embeddings', classes: embedClasses.value, models: embedModels.value },
  ].filter(section => section.classes.length))

  // The next steps may use the model only once a persisted, enabled generation
  // model backs a declared class through an enabled provider profile.
  const configuredFastModel = computed(() => usableFastModelContext(profiles.value, models.value, classes.value))
  const ready = computed(() => configuredFastModel.value !== null)

  function topModelFor(name: string): string {
    return classes.value.find(c => c.name === name)?.models?.[0]?.name ?? ''
  }

  function selectedModelFor(name: string, options: ModelCard[]): string {
    const top = topModelFor(name)
    return options.some(model => model.name === top) ? top : ''
  }

  function showConnectFailure(message: string, errorType?: ProviderErrorType, providerId = '') {
    const failure = connectFailure(message, errorType, providerId)
    connectFail.value = failure.message
    connectBillingUrl.value = failure.errorType === 'insufficient_credits' ? (failure.billingUrl ?? '') : ''
    error.value = ''
  }

  function goPick() {
    selectedPreset.value = null
    connectMessage.value = ''
    connectFail.value = ''
    connectBillingUrl.value = ''
    stage.value = 'pick'
  }

  function pickPreset(preset: Preset) {
    generationCheck.value = false
    selectedPreset.value = preset
    connectFail.value = ''
    connectBillingUrl.value = ''
    stage.value = 'connect'
  }

  function cancelConnect() {
    if (profiles.value.length) stage.value = 'review'
    else goPick()
  }

  async function applyAssignments(pairs: { cls: string; model: string }[]) {
    const chosen = new Map<string, string>()
    for (const pair of pairs) if (pair.model) chosen.set(pair.cls, pair.model)
    if (!chosen.size) return
    const tiers = new Set(chosen.keys())
    const final = new Map<string, Set<string>>()
    for (const model of models.value) {
      const set = new Set(model.class ?? [])
      for (const tier of tiers) set.delete(tier)
      final.set(model.name, set)
    }
    for (const [cls, model] of chosen) final.get(model)?.add(cls)
    const isChosen = new Set(chosen.values())
    const bodies: Record<string, unknown>[] = []
    for (const model of models.value) {
      const before = new Set(model.class ?? [])
      const after = final.get(model.name)!
      if (before.size === after.size && [...after].every(c => before.has(c))) continue
      bodies.push(cardWithClasses(model, [...after], isChosen.has(model.name) ? 1000 : Number(model.priority ?? 10)))
    }
    if (!bodies.length) return
    await store.saveCards(bodies)
    await store.loadClasses()
  }

  async function setClassModel(className: string, modelName: string) {
    if (modelName) await applyAssignments([{ cls: className, model: modelName }])
  }

  function chatCandidates(): ModelCard[] {
    const chat = generateModels.value.filter(model => !NON_CHAT.test(model.name))
    const native = chat.filter(isNative)
    if (native.length) return native
    return chat.length ? chat : generateModels.value
  }

  // Tiers are weight-ordered, candidates ranked by score and spread by
  // quantile; a model already tagged with a tier wins over a guess.
  function suggestGenerate(tiers: ClassGroup[]): Map<string, string> {
    const map = new Map<string, string>()
    const pool = chatCandidates()
    if (!pool.length || !tiers.length) return map
    const ranked = [...pool].sort((a, b) => compareOptionalLimit(capabilityScore(a), capabilityScore(b)))
    const last = ranked.length - 1
    tiers.forEach((tier, index) => {
      const tagged = pool
        .filter(model => (model.class ?? []).includes(tier.name))
        .sort((a, b) => compareOptionalLimit(capabilityScore(b), capabilityScore(a)))
      if (tagged.length) { map.set(tier.name, tagged[0].name); return }
      const at = tiers.length <= 1 ? last : Math.round((index * last) / (tiers.length - 1))
      map.set(tier.name, ranked[Math.min(at, last)].name)
    })
    return map
  }

  function suggestEmbed(): string {
    const pool = [...embedModels.value].sort((a, b) =>
      (isNative(b) ? 1 : 0) - (isNative(a) ? 1 : 0) || compareOptionalLimit(b.dimensions, a.dimensions))
    return pool[0]?.name || ''
  }

  // force=false fills only empty tiers; force=true re-picks every tier.
  async function autoSelectDefaults(force = false) {
    const pairs: { cls: string; model: string }[] = []
    const generate = suggestGenerate(generateClasses.value)
    for (const tier of generateClasses.value) {
      if (!force && topModelFor(tier.name)) continue
      const pick = generate.get(tier.name)
      if (pick) pairs.push({ cls: tier.name, model: pick })
    }
    const embed = suggestEmbed()
    for (const tier of embedClasses.value) {
      if (!force && topModelFor(tier.name)) continue
      if (embed) pairs.push({ cls: tier.name, model: embed })
    }
    await applyAssignments(pairs)
  }

  async function connect(payload: Record<string, unknown>) {
    if (busy.value) return
    busy.value = true
    connectFail.value = ''
    connectBillingUrl.value = ''
    try {
      connectMessage.value = 'Saving and testing the connection…'
      const created = await store.createProfile({ ...payload, enabled: true }, offersGenerationCheck.value && generationCheck.value)
      if (!created) { showConnectFailure(error.value || 'Could not save the connection.'); return }
      const { profile, check } = created
      if (check?.success === false || profile.status === 'unhealthy') {
        showConnectFailure(profile.message || 'Connection test failed.', check?.error_type, profile.provider_id)
      } else {
        connectMessage.value = 'Importing models…'
        const result = await store.discover(profile.id)
        await store.loadClasses()
        if (!result.ok) showConnectFailure(result.message, result.errorType, profile.provider_id)
        else {
          connectMessage.value = 'Selecting sensible defaults…'
          await autoSelectDefaults(false)
        }
      }
      stage.value = 'review'
    } finally {
      busy.value = false
      connectMessage.value = ''
    }
  }

  async function saveDiscoveredModel(payload: Record<string, unknown>): Promise<boolean> {
    if (!await store.saveCard(payload)) return false
    await store.loadClasses()
    await autoSelectDefaults(false)
    return true
  }

  async function load() {
    await Promise.all([store.load(), store.loadClasses()])
    stage.value = profiles.value.length ? 'review' : 'pick'
    if (profiles.value.length && generateModels.value.length
      && generateClasses.value.every(tier => !topModelFor(tier.name))) {
      await autoSelectDefaults(false)
    }
  }

  return {
    adapters, profiles, models, classes, loading, saving, error, lookups,
    stage, selectedPreset, selectedAdapter, selectedEditorTag, spec, useBuiltInEditor,
    connectMessage, connectFail, connectBillingUrl, busy, generationCheck, offersGenerationCheck,
    onboardingPresets, discoveredModels, sections, configuredFastModel, ready,
    selectedModelFor, goPick, pickPreset, cancelConnect, setClassModel, autoSelectDefaults, connect,
    saveDiscoveredModel, load,
  }
}
