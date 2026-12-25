// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import FeatureShowcase from '../../src/components/FeatureShowcase.vue'

describe('FeatureShowcase', () => {
  it('renders all six flagship capability cards with accessible titles and descriptions', () => {
    const wrapper = mount(FeatureShowcase)
    expect(wrapper.get('h2').text()).toBe('Explore what you can build')
    const cards = wrapper.findAll('.fr-sc-card')
    expect(cards).toHaveLength(6)
    expect(cards.map(card => card.get('h3').text())).toEqual([
      'Live document editing',
      'Wiki knowledge bases',
      'Dynamic dashboards',
      'Visual workflows',
      'CRM & work boards',
      'AI agents & MCP',
    ])
    for (const card of cards) {
      expect(card.get('p').text().length).toBeGreaterThan(20)
      expect(card.get('.fr-sc-stage').attributes('aria-hidden')).toBe('true')
    }
    // Never introduces a competing h1 or extra buttons.
    expect(wrapper.find('h1').exists()).toBe(false)
    expect(wrapper.findAll('button')).toHaveLength(0)
  })
})
