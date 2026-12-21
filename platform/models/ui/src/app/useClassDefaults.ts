// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Which model backs each declared model class, over the models admin store: the
// models and classes to choose from, a choice by hand, and defaults for empty
// classes. The setup element and the Models page both fill classes through it.
import { computed } from 'vue'
import type { ClassGroup, ModelCard } from '../types.ts'
import { availableForGeneration, hasEmbedding } from '../modelReadiness.ts'
import type { makeLookups } from './presenters.ts'
import type { useModelsApi } from './useModelsApi.ts'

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

export function useClassDefaults(store: ReturnType<typeof useModelsApi>, lookups: ReturnType<typeof makeLookups>) {
  const { models, classes } = store

  // A provider whose catalog is curated declares it; aggregators carry hundreds
  // of obscure models, so defaults come from a curated catalog while one exists.
  const curated = (model: ModelCard) => lookups.adapterFor(model.provider_id)?.curated_catalog === true

  const generateModels = computed(() => models.value.filter(availableForGeneration))
  const embedModels = computed(() => models.value.filter(model => model.enabled !== false && hasEmbedding(model)))
  const generateClasses = computed(() => classes.value.filter(c => c.declared && c.capability !== 'embed'))
  const embedClasses = computed(() => classes.value.filter(c => c.declared && c.capability === 'embed'))

  function topModelFor(name: string): string {
    return classes.value.find(c => c.name === name)?.models?.[0]?.name ?? ''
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

  // A class is taken while any model carries it, one that is switched off included.
  function taken(name: string): boolean {
    return models.value.some(model => (model.class ?? []).includes(name))
  }

  // force=false fills only empty tiers; force=true re-picks every tier.
  async function autoSelectDefaults(force = false) {
    const pairs: { cls: string; model: string }[] = []
    const generate = suggestGenerate(generateClasses.value)
    for (const tier of generateClasses.value) {
      if (!force && taken(tier.name)) continue
      const pick = generate.get(tier.name)
      if (pick) pairs.push({ cls: tier.name, model: pick })
    }
    const embed = suggestEmbed()
    for (const tier of embedClasses.value) {
      if (!force && taken(tier.name)) continue
      if (embed) pairs.push({ cls: tier.name, model: embed })
    }
    await applyAssignments(pairs)
  }

  return {
    generateModels, embedModels, generateClasses, embedClasses, topModelFor, setClassModel, autoSelectDefaults,
  }
}
