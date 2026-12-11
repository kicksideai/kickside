// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import type { Policy } from '../types'
import PolicyCard from './PolicyCard.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

const policy: Policy = {
  id: 'test:permission',
  title: 'Example permission',
  module: 'Examples',
  comment: 'View and edit example records.',
  grants: {
    administrative: true,
    incomplete: false,
    counts: { endpoints: 2, view: 1, change: 1, other: 1, restricted: 0, other_restricted: 0 },
    view: [{ id: 'test:view.endpoint', method: 'GET', path: '/examples', conditional: false }],
    change: [{ id: 'test:update.endpoint', method: 'PATCH', path: '/examples/{id}', conditional: true }],
    other: [{ kind: 'registry', action: 'registry.get', effect: 'allow', resources: [{ id: 'test:record', conditional: false }] }],
    included: ['test:included'],
  },
}

describe('permission cards', () => {
  it('shows a compact summary and reveals endpoints, other actions and ids on expansion', async () => {
    const card = mount(PolicyCard, { props: { policy, mode: 'palette' } })
    expect(card.text()).toContain('View and edit example records.')
    expect(card.text()).toContain('Administration')
    expect(card.get('summary').text()).toContain('2 endpoints (1 view, 1 change) · 1 other action')
    expect(card.text()).not.toContain('test:')
    const detail = card.get<HTMLDetailsElement>('details')
    detail.element.open = true
    await detail.trigger('toggle')
    expect(card.text()).toContain('GET /examples')
    expect(card.text()).toContain('PATCH /examples/{id} · Conditional')
    expect(card.text()).toContain('registry.get')
    expect(card.text()).toContain('test:included')
    await card.get('summary').trigger('dblclick')
    expect(card.emitted('add')).toBeUndefined()
  })

  it('uses the derived summary for an undescribed permission', () => {
    const card = mount(PolicyCard, { props: { policy: { ...policy, comment: '  ' }, mode: 'locked' } })
    expect(card.get('summary').text()).toContain('Examples · 2 endpoints')
    expect(card.text()).not.toContain('test:')
  })

  it('preserves the unavailable notice and hides the stored id until expansion', async () => {
    const card = mount(PolicyCard, { props: { policy: { id: 'external:uninstalled', available: false }, mode: 'selected' } })
    expect(card.text()).toContain('Unavailable permission')
    expect(card.text()).toContain('No longer available')
    expect(card.text()).not.toContain('external:uninstalled')
    const detail = card.get<HTMLDetailsElement>('details')
    detail.element.open = true
    await detail.trigger('toggle')
    expect(card.text()).toContain('external:uninstalled')
  })
})
