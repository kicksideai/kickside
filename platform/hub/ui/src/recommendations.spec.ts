// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { HubModuleListItem } from './keeper-hub.ts'
import { deterministicRecommendationIds, groupRecommendations, isSetupOfferedModule, searchTokens } from './recommendations.ts'

const row = (full_name: string, over: Partial<HubModuleListItem> = {}) => ({
  full_name, display_name: full_name.split('/')[1], description: '', keywords: [], visibility: 'public', latest_version: '1.0.0', ...over,
}) as HubModuleListItem

describe('setup catalog', () => {
  it('offers KickSide and private modules, never a community module', () => {
    expect(isSetupOfferedModule(row('kickside/skills'))).toBe(true)
    expect(isSetupOfferedModule(row('acme/inside', { visibility: 'private' }))).toBe(true)
    expect(isSetupOfferedModule(row('butschster/bridge-telegram'))).toBe(false)
  })

  it('matches by what a module is, not by a word in its description', () => {
    const ocr = row('kickside/llm-ocr', { keywords: ['kickside', 'ocr'], description: 'OCR for scanned documents' })
    const skills = row('kickside/skills', { keywords: ['skills'], description: 'a six-route CRUD/read API' })
    const tokens = searchTokens('Read scanned documents and transcribe screenshots with OCR', new Set())
    const groups = groupRecommendations([ocr, skills], tokens, [])
    expect(deterministicRecommendationIds(groups, tokens)).toEqual(['kickside/llm-ocr'])
  })

  it('falls back to description matches when no module matches by name', () => {
    const notes = row('kickside/notes', { description: 'keeps journal entries' })
    const tokens = searchTokens('journal', new Set())
    expect(deterministicRecommendationIds(groupRecommendations([notes], tokens, []), tokens)).toEqual(['kickside/notes'])
  })
})
