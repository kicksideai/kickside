// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Focused model setup over the models admin API, behind the model setup
// element: pick a provider, enter only the credential it needs, connect, then
// choose which model backs each capability class. The
// preset supplies endpoint defaults, and defaults are picked for empty tiers.
import { computed, ref } from 'vue'
import type { ClassGroup, ModelCard, Preset } from '../types.ts'
import { useModelsApi } from './useModelsApi.ts'
import { makeLookups } from './presenters.ts'
import { editorTagFor, isBuiltInEditorTag, specForProviderTag } from '../providerSpecs.ts'
import { availableForGeneration, hasEmbedding } from '../modelReadiness.ts'
import { connectFailure, type ProviderErrorType } from '../providerBilling.ts'

export type ModelStage = 'pick' | 'connect' | 'review'

// Non-text variants that never back a generation tier.
const NON_CHAT = /embed|whisper|tts|audio|image|imagen|dall-?e|lyria|veo|sora|music|\baqa\b|moderation|rerank|guard|realtime|transcribe|speech|\bsearch\b|vision-?only/i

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

export function useModelSetup() {
  const store = useModelsApi()
  const { adapters, presets, profiles, models, classes, loading, saving, error } = store
  const lookups = makeLookups(() => adapters.value, () => profiles.value)

  // A provider whose catalog is curated declares it; aggregators carry hundreds
  // of obscure models, so defaults come from a curated catalog while one exists.
  const curated = (model: ModelCard) => lookups.adapterFor(model.provider_id)?.curated_catalog === true

  const stage = ref<ModelStage>('pick')
  const selectedPreset = ref<Preset | null>(null)
  const connectMessage = ref('')
  const connectFail = ref('')
  const connectBillingUrl = ref('')
  const busy = ref(false)
  // The provider a failed check left saved, with the preset it was made from: picking
  // that preset again edits it, so one connection stays one provider.
  const failedSave = ref<{ id: string; preset: string } | null>(null)
  // That provider as stored, so the form shows its values and a cleared field clears it.
  const failedProfile = computed(() => profiles.value.find(p => p.id === failedSave.value?.id) ?? null)
  const generationCheck = ref(false)

  // Presets shown as onboarding tiles. Niche variants (onboarding === false)
  // stay in full Models settings so the same provider never appears twice.
  const onboardingPresets = computed(() => presets.value.filter(preset => preset.onboarding !== false))

  const selectedAdapter = computed(() => lookups.adapterFor(selectedPreset.value?.provider_id))
  const selectedEditorTag = computed(() => editorTagFor(selectedPreset.value, selectedAdapter.value))
  const spec = computed(() => specForProviderTag(selectedEditorTag.value))
  const useBuiltInEditor = computed(() => isBuiltInEditorTag(selectedEditorTag.value))
  // The provider declares whether it offers a billed generation probe.
  const offersGenerationCheck = computed(() => selectedAdapter.value?.generation_check === true)

  const generateModels = computed(() => models.value.filter(availableForGeneration))
  const embedModels = computed(() => models.value.filter(model => model.enabled !== false && hasEmbedding(model)))
  const discoveredModels = computed(() => models.value.filter(model => model.source === 'discovered'))
  const generateClasses = computed(() => classes.value.filter(c => c.declared && c.capability !== 'embed'))
  const embedClasses = computed(() => classes.value.filter(c => c.declared && c.capability === 'embed'))
  const sections = computed(() => [
    { key: 'generate', title: 'Default model per capability', classes: generateClasses.value, models: generateModels.value },
    { key: 'embed', title: 'Embeddings', classes: embedClasses.value, models: embedModels.value },
  ].filter(section => section.classes.length))

  // The next steps may use the model only once Models' readiness read reports
  // that class:fast resolves to a runnable model on an enabled profile.
  const configuredFastModel = computed(() => store.readiness.value?.fast ?? null)
  const ready = computed(() => store.readiness.value?.ready === true)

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
    if (failedSave.value?.preset !== preset.id || !failedProfile.value) failedSave.value = null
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
    const native = chat.filter(curated)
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
      (curated(b) ? 1 : 0) - (curated(a) ? 1 : 0) || compareOptionalLimit(b.dimensions, a.dimensions))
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

  // Saves the form: creates the provider, or updates the one a failed check left
  // saved, then reports the saved provider and the failed check, if any.
  async function saveAndCheck(body: Record<string, unknown>, generation: boolean) {
    type Failure = { message: string; errorType?: ProviderErrorType }
    const target = failedProfile.value
    if (!target) {
      const created = await store.createProfile(body, generation)
      if (!created) return null
      const { profile, check } = created
      const unhealthy = check?.success === false || profile.status === 'unhealthy'
      const failure: Failure | undefined = unhealthy
        ? { message: profile.message || 'Connection test failed.', errorType: check?.error_type }
        : undefined
      return { profile, failure }
    }
    if (!await store.saveProfile('edit', target.id, body)) return null
    const result = await store.testProfile(target.id, generation)
    const profile = profiles.value.find(p => p.id === target.id)
    if (!profile) return null
    const failure: Failure | undefined = result.ok ? undefined : { message: result.message, errorType: result.errorType }
    return { profile, failure }
  }

  async function connect(payload: Record<string, unknown>) {
    if (busy.value) return
    busy.value = true
    connectFail.value = ''
    connectBillingUrl.value = ''
    try {
      connectMessage.value = 'Saving and testing the connection…'
      const saved = await saveAndCheck({ ...payload, enabled: true }, offersGenerationCheck.value && generationCheck.value)
      if (!saved) { showConnectFailure(error.value || 'Could not save the connection.'); return }
      const { profile, failure } = saved
      if (failure) {
        failedSave.value = { id: profile.id, preset: selectedPreset.value?.id ?? '' }
        showConnectFailure(failure.message, failure.errorType, profile.provider_id)
      } else {
        failedSave.value = null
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
    connectMessage, failedProfile, connectFail, connectBillingUrl, busy, generationCheck, offersGenerationCheck,
    onboardingPresets, discoveredModels, sections, configuredFastModel, ready,
    selectedModelFor, goPick, pickPreset, cancelConnect, setClassModel, autoSelectDefaults, connect,
    saveDiscoveredModel, load,
  }
}
