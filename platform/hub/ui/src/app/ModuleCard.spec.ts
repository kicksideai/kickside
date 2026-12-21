// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import type { HubModuleListItem } from '../keeper-hub.ts'
import ModuleCard from './ModuleCard.vue'

const module = {
  full_name: 'acme/tools', display_name: 'tools', latest_version: '1.2.0', description: 'Tools for the team',
  total_downloads: 1200, license: 'LicenseRef-Acme-1.0', visibility: 'private', deprecated: true,
} as unknown as HubModuleListItem

describe('ModuleCard', () => {
  it('names the module, its id, its states and its version', () => {
    const w = mount(ModuleCard, { props: { module }, global: { stubs: { Icon: true } } })
    expect(w.get('.mod-name').text()).toBe('tools')
    expect(w.get('.mod-org').text()).toBe('acme/tools')
    expect(w.get('.mod-desc').text()).toBe('Tools for the team')
    expect(w.findAll('.mod-tags > span').map(tag => tag.text())).toEqual(['private', 'deprecated', '1.2.0'])
    expect(w.get('.foot-stat[title]').attributes('title')).toBe('LicenseRef-Acme-1.0')
  })

  it('opens from anywhere on the card', async () => {
    const open = vi.fn()
    const w = mount(ModuleCard, { props: { module, onOpen: open }, global: { stubs: { Icon: true } } })
    await w.get('.mod-desc').trigger('click')
    expect(open).toHaveBeenCalledTimes(1)
  })
})
