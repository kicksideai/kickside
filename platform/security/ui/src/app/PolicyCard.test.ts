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
    counts: { endpoints: 3, view: 2, change: 1, other: 3, restricted: 0, other_restricted: 0 },
    view: [
      { id: 'test:view.endpoint', method: 'GET', path: '/examples', conditional: false },
      { id: 'test:titled.endpoint', method: 'GET', path: '/examples/{id}', title: 'Open an example', conditional: false },
    ],
    change: [{ id: 'test:update.endpoint', method: 'PATCH', path: '/examples/{id}', conditional: true }],
    other: [
      { kind: 'registry', action: 'registry.get', effect: 'allow', resources: [{ id: 'test:record', conditional: false }] },
      { kind: 'registry', action: 'registry.find', effect: 'allow', resources: [{ id: 'test:record', conditional: false }, { id: 'test:other', conditional: false }] },
      { kind: 'funcs', action: 'funcs.call', effect: 'deny', resources: [{ id: 'test:fn', conditional: false }] },
    ],
    included: ['test:included'],
  },
}

async function expand(card: ReturnType<typeof mount>) {
  await card.get('.ks-pcard-more').trigger('click')
}

describe('permission cards', () => {
  it('summarizes what a permission allows in plain counters, without ids', () => {
    const card = mount(PolicyCard, { props: { policy, mode: 'palette' } })
    expect(card.text()).toContain('View and edit example records.')
    expect(card.text()).toContain('Administration')
    expect(card.findAll('.ks-count').map(counter => counter.text())).toEqual(['View 2', 'Change 1'])
    expect(card.text()).not.toContain('test:')
    expect(card.text()).not.toContain('/examples')
    expect(card.find('.ks-pcard-panel').exists()).toBe(false)
  })

  it('expands into view and change rows with readable labels, and ids only on request', async () => {
    const card = mount(PolicyCard, { props: { policy, mode: 'palette' } })
    const toggle = card.get('.ks-pcard-more')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    await expand(card)
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(card.get('.ks-pcard-panel').attributes('id')).toBe(toggle.attributes('aria-controls'))

    const columns = card.findAll('.ks-grants-col')
    expect(columns.map(column => column.get('.ks-grants-head').text())).toEqual(['Can view 2', 'Can change 1'])
    const rows = columns[0]!.findAll('.ks-grant')
    expect(rows[0]!.text()).toBe('GET/examples')
    expect(rows[1]!.text()).toBe('GETOpen an example')
    expect(rows[1]!.attributes('title')).toBe('GET /examples/{id}')
    expect(columns[1]!.text()).toContain('Conditional')

    const services = card.findAll('.ks-service').map(row => row.text())
    expect(services).toEqual(['Registry entriesget, find2 resources', 'Blocks functionscall1 resource'])
    expect(card.text()).not.toContain('test:')

    await card.get('.ks-grants-tech').trigger('click')
    expect(card.get('.ks-grants-tech').attributes('aria-pressed')).toBe('true')
    expect(rows[1]!.text()).toContain('/examples/{id}')
    expect(card.text()).toContain('test:titled.endpoint')
    expect(card.text()).toContain('registry.find')
    expect(card.text()).toContain('test:included')
    expect(card.text()).toContain('test:permission')
  })

  it('keeps double-clicks on the details from adding the permission', async () => {
    const onAdd = vi.fn()
    const card = mount(PolicyCard, { props: { policy, mode: 'palette', onAdd } })
    await card.get('.ks-pcard-more').trigger('dblclick')
    await expand(card)
    await card.get('.ks-pcard-panel').trigger('dblclick')
    expect(onAdd).not.toHaveBeenCalled()
    await card.trigger('dblclick')
    expect(onAdd).toHaveBeenCalledOnce()
  })

  it('names the module of an undescribed permission shown outside its group', () => {
    const card = mount(PolicyCard, { props: { policy: { ...policy, title: undefined, comment: '  ' }, mode: 'locked' } })
    expect(card.get('.ks-pcard-title').text()).toBe('Examples')
    expect(card.find('.ks-pcard-comment').exists()).toBe(false)
    expect(card.findAll('.ks-count')).toHaveLength(2)
  })

  it('says when a permission works only behind the scenes', () => {
    const background: Policy = { ...policy, grants: { ...policy.grants!, view: [], change: [], counts: { ...policy.grants!.counts, endpoints: 0, view: 0, change: 0 } } }
    const card = mount(PolicyCard, { props: { policy: background, mode: 'locked' } })
    expect(card.findAll('.ks-count')).toHaveLength(0)
    expect(card.get('.ks-pcard-note').text()).toBe('Behind-the-scenes access only')
  })

  it('names an unavailable permission by its stored id, so each one can be told apart and removed', async () => {
    const onRemove = vi.fn()
    const card = mount(PolicyCard, { props: { policy: { id: 'external:uninstalled', available: false }, mode: 'selected', onRemove } })
    const other = mount(PolicyCard, { props: { policy: { id: 'other:uninstalled', available: false }, mode: 'selected' } })
    expect(card.get('.ks-pcard-title').text()).toBe('external:uninstalled')
    expect(card.text()).toContain('No longer available')
    expect(card.get('.ks-pcard-act.remove').attributes('aria-label')).toBe('Remove permission external:uninstalled')
    expect(other.get('.ks-pcard-act.remove').attributes('aria-label')).toBe('Remove permission other:uninstalled')
    expect(card.get('.ks-pcard-more').attributes('aria-label')).toBe('Show details for external:uninstalled')
    await card.get('.ks-pcard-act.remove').trigger('click')
    expect(onRemove).toHaveBeenCalledOnce()
  })
})
