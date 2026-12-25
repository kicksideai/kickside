// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure, Vue/DOM-free helpers for dynamic tag-based plugin discovery in Hub onboarding.
// All tags are derived strictly from live Hub module `keywords[]` metadata with zero
// hardcoded module IDs or static package lists.
import type { HubModuleListItem } from './keeper-hub.ts'

// Discovery/namespace keywords, internal module slugs, and implementation jargon
// that should not appear as user-facing capability filters.
const NOISE_TAGS = new Set([
  'kickside', 'kickside-plugin', 'chestor', 'wippy',
  'kb10', 'webscout', 'event-sourced', 'gtm', 'reply-provider', 'dm',
  'dataflow', 'rag', 'pkce', 'lifecycle', 'components', 'web-component',
  'wasm', 'litehtml', 'shared', 'extension', 'engine', 'catalog', 'providers',
])

const ACRONYMS = new Set([
  'ai', 'api', 'cli', 'crm', 'csv', 'db', 'dm', 'gtm', 'html', 'http',
  'json', 'kpi', 'llm', 'mcp', 'ocr', 'pdf', 'sdk', 'sla', 'sql',
  'sso', 'ui', 'url', 'ux', 'xml',
])

const DISPLAY_CASING: Record<string, string> = {
  oauth: 'OAuth',
}

export interface CatalogTag {
  tag: string
  label: string
  count: number
}

export interface ModuleTagChip {
  tag: string
  label: string
}

export function normalizeTag(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().toLowerCase() : ''
}

export function tagLabel(tag: string): string {
  const normalized = normalizeTag(tag)
  if (!normalized) return ''
  return normalized
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(part => {
      if (DISPLAY_CASING[part]) return DISPLAY_CASING[part]
      if (ACRONYMS.has(part)) return part.toUpperCase()
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join(' ')
}

export function moduleNormalizedTags(module: Pick<HubModuleListItem, 'keywords'>): string[] {
  const raw = Array.isArray(module.keywords) ? module.keywords : []
  const seen = new Set<string>()
  const out: string[] = []
  for (const item of raw) {
    const tag = normalizeTag(item)
    if (!tag || NOISE_TAGS.has(tag) || seen.has(tag)) continue
    seen.add(tag)
    out.push(tag)
  }
  return out
}

export function extractCatalogTags(
  modules: ReadonlyArray<Pick<HubModuleListItem, 'keywords'>>,
  options: { limit?: number } = {},
): CatalogTag[] {
  const counts = new Map<string, number>()
  for (const module of modules) {
    for (const tag of moduleNormalizedTags(module)) {
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  const tags = Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, label: tagLabel(tag), count }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label))
  return options.limit && options.limit > 0 ? tags.slice(0, options.limit) : tags
}

export function filterModulesByTags<T extends Pick<HubModuleListItem, 'keywords'>>(
  modules: ReadonlyArray<T>,
  selectedTags: ReadonlyArray<string>,
): T[] {
  const wanted = Array.from(new Set(selectedTags.map(normalizeTag).filter(Boolean)))
  if (!wanted.length) return modules.slice()
  return modules.filter(module => {
    const present = new Set(moduleNormalizedTags(module))
    return wanted.every(tag => present.has(tag))
  })
}

export function moduleDisplayTags(
  module: Pick<HubModuleListItem, 'keywords'>,
  limit = 4,
): ModuleTagChip[] {
  return moduleNormalizedTags(module)
    .slice(0, Math.max(0, limit))
    .map(tag => ({ tag, label: tagLabel(tag) }))
}
