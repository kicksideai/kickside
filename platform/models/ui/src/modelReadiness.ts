import type { ModelCard } from './types.ts'

function isEmbeddingCapability(capability: string): boolean {
  return ['embed', 'embedding', 'embeddings'].includes(capability.toLowerCase())
}

export function hasEmbedding(model: ModelCard): boolean {
  return (model.capabilities ?? []).some(isEmbeddingCapability)
}

export function availableForGeneration(model: ModelCard): boolean {
  if (model.enabled === false) return false
  const capabilities = model.capabilities ?? []
  if (model.source !== 'discovered') {
    return !capabilities.length || !capabilities.every(isEmbeddingCapability)
  }
  const normalized = capabilities.map(capability => capability.toLowerCase())
  return normalized.includes('generate') || (normalized.includes('tool_use') && !hasEmbedding(model))
}
