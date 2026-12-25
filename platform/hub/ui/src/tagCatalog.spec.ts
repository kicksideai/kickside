// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { extractCatalogTags, filterModulesByTags, moduleDisplayTags, tagLabel } from './tagCatalog.ts'

describe('tagCatalog', () => {
  const modules = [
    { full_name: 'kickside/kb10', keywords: ['kickside', 'knowledge', 'documents', 'editor', 'wiki', 'collaborative', 'Wiki'] },
    { full_name: 'kickside/dashboards', keywords: ['kickside', 'dashboards', 'analytics', 'charts', 'workflows'] },
    { full_name: 'kickside/crm', keywords: ['kickside', 'crm', 'gtm', 'event-sourced'] },
    { full_name: 'kickside/workflows', keywords: ['kickside-plugin', 'workflows', 'automation', 'mcp'] },
    { full_name: 'kickside/custom-new', keywords: ['kickside', 'newly-published-tag', 'documents'] },
  ]

  it('derives sorted capability tags from live keywords and strips noise prefixes and jargon', () => {
    const tags = extractCatalogTags(modules)
    expect(tags.map(t => t.tag)).not.toContain('kickside')
    expect(tags.map(t => t.tag)).not.toContain('kickside-plugin')
    expect(tags.map(t => t.tag)).not.toContain('gtm')
    expect(tags.map(t => t.tag)).not.toContain('event-sourced')
    expect(tags.slice(0, 2)).toEqual([
      { tag: 'documents', label: 'Documents', count: 2 },
      { tag: 'workflows', label: 'Workflows', count: 2 },
    ])
    // Duplicate casing within one module only counts once.
    expect(tags.find(t => t.tag === 'wiki')).toEqual({ tag: 'wiki', label: 'Wiki', count: 1 })
    // Any newly published module keyword surfaces automatically with zero static list.
    expect(tags.find(t => t.tag === 'newly-published-tag')).toEqual({
      tag: 'newly-published-tag',
      label: 'Newly Published Tag',
      count: 1,
    })
  })

  it('filters out internal module slugs and implementation jargon tags', () => {
    const noisy = [
      { full_name: 'kickside/kb10', keywords: ['kickside', 'kb10', 'knowledge', 'rag', 'pkce', 'dataflow', 'wasm', 'litehtml', 'reply-provider', 'dm', 'lifecycle', 'components', 'web-component'] },
    ]
    expect(extractCatalogTags(noisy)).toEqual([{ tag: 'knowledge', label: 'Knowledge', count: 1 }])
  })

  it('respects optional limit when extracting tags', () => {
    const top = extractCatalogTags(modules, { limit: 3 })
    expect(top).toHaveLength(3)
  })

  it('formats standard acronyms and hyphenated tags cleanly', () => {
    expect(tagLabel('mcp')).toBe('MCP')
    expect(tagLabel('crm')).toBe('CRM')
    expect(tagLabel('gtm')).toBe('GTM')
    expect(tagLabel('event-sourced')).toBe('Event Sourced')
    expect(tagLabel('  reply-provider  ')).toBe('Reply Provider')
    expect(tagLabel('oauth')).toBe('OAuth')
    expect(tagLabel('')).toBe('')
  })

  it('filters modules matching every selected tag case-insensitively', () => {
    expect(filterModulesByTags(modules, []).map(m => m.full_name)).toHaveLength(5)
    expect(filterModulesByTags(modules, ['documents']).map(m => m.full_name)).toEqual([
      'kickside/kb10',
      'kickside/custom-new',
    ])
    expect(filterModulesByTags(modules, ['DOCUMENTS', 'wiki']).map(m => m.full_name)).toEqual([
      'kickside/kb10',
    ])
    expect(filterModulesByTags(modules, ['wiki', 'crm'])).toEqual([])
  })

  it('returns clean capped display tag chips per module', () => {
    expect(moduleDisplayTags(modules[0], 3)).toEqual([
      { tag: 'knowledge', label: 'Knowledge' },
      { tag: 'documents', label: 'Documents' },
      { tag: 'editor', label: 'Editor' },
    ])
    expect(moduleDisplayTags({ keywords: undefined })).toEqual([])
  })

  it('handles empty and malformed catalogs safely', () => {
    expect(extractCatalogTags([])).toEqual([])
    expect(filterModulesByTags([], ['wiki'])).toEqual([])
    expect(moduleDisplayTags({ keywords: ['', '  ', 'kickside'] })).toEqual([])
  })
})
