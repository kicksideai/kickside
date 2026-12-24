// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Focused model setup over the models admin API, behind the model setup
// element: pick a provider, enter only the credential it needs, connect, then
// choose which model backs each capability class. The preset supplies endpoint
// defaults; useClassDefaults picks the models of empty classes.
import { computed, ref } from 'vue'
import type { ModelCard, Preset } from '../types.ts'
import { useClassDefaults } from './useClassDefaults.ts'
import { useModelsApi } from './useModelsApi.ts'
import { makeLookups } from './presenters.ts'
import { editorTagFor, isBuiltInEditorTag, specForProviderTag } from '../providerSpecs.ts'
import { connectFailure, type ProviderErrorType } from '../providerBilling.ts'

export type ModelStage = 'pick' | 'connect' | 'review'

export function useModelSetup() {
  const store = useModelsApi()
  const { adapters, presets, profiles, models, classes, loading, saving, error } = store
  const lookups = makeLookups(() => adapters.value, () => profiles.value)
  const {
    generateModels, embedModels, generateClasses, embedClasses, topModelFor, setClassModel, autoSelectDefaults,
  } = useClassDefaults(store, lookups)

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

  const discoveredModels = computed(() => models.value.filter(model => model.source === 'discovered'))
  const sections = computed(() => [
    { key: 'generate', title: 'Default model per capability', classes: generateClasses.value, models: generateModels.value },
    { key: 'embed', title: 'Embeddings', classes: embedClasses.value, models: embedModels.value },
  ].filter(section => section.classes.length))

  // The next steps may use the model only once Models' readiness read reports
  // that class:fast resolves to a runnable model on an enabled profile.
  const configuredFastModel = computed(() => store.readiness.value?.fast ?? null)
  const ready = computed(() => store.readiness.value?.ready === true)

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
