// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { ONBOARDING_PROFILE_TYPE, normalizeOnboardingProfiles } from './onboardingProfiles.ts'
import {
  addonGate, administratorComponents, chooseOption, initialSelection, offerState, plannedPackages,
  selectedProfileIds, toggleAddon, toggleConnection, toggleExtra, toggleOffer, type InstalledState,
} from './onboardingSelection.ts'

const meta = { type: ONBOARDING_PROFILE_TYPE }
const profiles = normalizeOnboardingProfiles([
  { id: 'base', meta, profile: 'base', placement: 'included', title: 'Knowledge', order: 100,
    packages: [{ component: 'example/knowledge', title: 'Knowledge' }] },
  { id: 'ai', meta, profile: 'ai', placement: 'offer', title: 'Connect your AI tool', order: 10, selected: true,
    packages: [{ component: 'example/mcp', title: 'MCP server', parameters: [{ name: 'example.mcp:db', value: 'app:db' }] }] },
  { id: 'docs', meta, profile: 'docs', placement: 'offer', title: 'Read documents', order: 20,
    packages: [{ component: 'example/library', title: 'Library' }],
    addons: [
      { component: 'example/ocr', title: 'Read scans', needs_model: 'vision' },
      { component: 'example/extract', title: 'Extract fields', parameters: [{ name: 'example.extract:db', value: 'app:db' }] },
    ] },
  { id: 'mail', meta, profile: 'mail', placement: 'offer', title: 'Send email', order: 30,
    packages: [{ component: 'example/mail', title: 'Mail' }],
    choose_one: [{ id: 'delivery', title: 'Delivery service', options: [
      { component: 'example/mail-a', title: 'A' }, { component: 'example/mail-b', title: 'B' },
    ] }] },
  { id: 'chat', meta, profile: 'chat', placement: 'connection', group: 'Team chat', needs_account: true,
    title: 'Team chat', order: 200, selected: true,
    packages: [{ component: 'example/slack', title: 'Slack' }, { component: 'example/discord', title: 'Discord' }] },
  { id: 'journey', meta, profile: 'journey', within: 'mail', title: 'Delivery providers', order: 300,
    packages: [{ component: 'example/mail-a' }] },
  { id: 'admin', meta, profile: 'admin', placement: 'administrator', title: 'Admin', order: 400,
    packages: [{ component: 'example/reflection' }] },
])
const unknown: InstalledState = { known: false, keys: new Set() }
const components = (rows: { component: string }[]) => rows.map(row => row.component)

describe('onboarding profile model', () => {
  it('reads placement, add-ons, provider choices and connections from declarations', () => {
    const byId = Object.fromEntries(profiles.map(profile => [profile.id, profile]))
    expect(profiles.map(profile => profile.id)).toEqual(['ai', 'docs', 'mail', 'base', 'chat', 'journey', 'admin'])
    expect(byId.docs.addons[0]).toMatchObject({ component: 'example/ocr', needsModel: 'vision' })
    expect(byId.mail.chooseOne[0].options.map(option => option.component)).toEqual(['example/mail-a', 'example/mail-b'])
    expect(byId.chat).toMatchObject({ placement: 'connection', group: 'Team chat', needsAccount: true, selected: false })
    expect(byId.journey).toMatchObject({ placement: 'within', within: 'mail' })
    expect(administratorComponents(profiles)).toEqual(new Set(['example/reflection']))
  })

  it('starts from the preselected offers and plans their packages without any network answer', () => {
    const selection = initialSelection(profiles)
    expect(selection.offers).toEqual(['ai'])
    expect(plannedPackages(profiles, selection, unknown, {})).toEqual([
      { component: 'example/mcp', title: 'MCP server', parameters: [{ name: 'example.mcp:db', value: 'app:db' }], source: 'offer', profile: 'ai' },
    ])
  })

  it('installs a switched-on add-on only while its offer is selected', () => {
    let selection = toggleAddon(initialSelection(profiles), 'docs', 'example/extract')
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp'])
    selection = toggleOffer(selection, 'docs')
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp', 'example/library', 'example/extract'])
    selection = toggleAddon(selection, 'docs', 'example/extract')
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp', 'example/library'])
  })

  it('keeps one provider per group and allows choosing later', () => {
    let selection = toggleOffer(initialSelection(profiles), 'mail')
    selection = chooseOption(selection, 'mail', 'delivery', 'example/mail-a')
    selection = chooseOption(selection, 'mail', 'delivery', 'example/mail-b')
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp', 'example/mail', 'example/mail-b'])
    selection = chooseOption(selection, 'mail', 'delivery', null)
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp', 'example/mail'])
  })

  it('holds back a vision add-on until a vision model is reported', () => {
    const ocr = profiles.find(profile => profile.id === 'docs')!.addons[0]
    expect(addonGate(ocr, {})).toEqual({ available: false, capability: 'vision', reason: 'checking' })
    expect(addonGate(ocr, { vision: false })).toEqual({ available: false, capability: 'vision', reason: 'missing' })
    expect(addonGate(ocr, { vision: null })).toEqual({ available: false, capability: 'vision', reason: 'unchecked' })
    expect(addonGate(ocr, { vision: true })).toEqual({ available: true })
    const selection = toggleAddon(toggleOffer(initialSelection(profiles), 'docs'), 'docs', 'example/ocr')
    expect(components(plannedPackages(profiles, selection, unknown, { vision: false }))).not.toContain('example/ocr')
    expect(components(plannedPackages(profiles, selection, unknown, { vision: true }))).toContain('example/ocr')
  })

  it('counts the review from the installed graph once it is known', () => {
    let selection = toggleConnection(toggleOffer(initialSelection(profiles), 'docs'), 'example/slack')
    selection = toggleExtra(selection, 'example/extra')
    const installed: InstalledState = { known: true, keys: new Set(['example/mcp']) }
    const planned = plannedPackages(profiles, selection, installed, {})
    expect(planned.map(row => [row.component, row.source])).toEqual([
      ['example/knowledge', 'included'],
      ['example/library', 'offer'],
      ['example/slack', 'connection'],
      ['example/extra', 'extra'],
    ])
    expect(offerState(profiles[0], toggleOffer(selection, 'ai'), installed)).toBe('installed')
    expect(selectedProfileIds(profiles, selection)).toEqual(['ai', 'docs', 'chat'])
  })

  it('de-duplicates a component reached from two places', () => {
    const selection = toggleExtra(initialSelection(profiles), 'Example/MCP')
    expect(components(plannedPackages(profiles, selection, unknown, {}))).toEqual(['example/mcp'])
  })
})
