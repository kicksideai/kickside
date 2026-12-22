// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import ApprovalItem from './ApprovalItem.vue'

const state = vi.hoisted(() => ({ props: null as unknown }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => state.props, useHost: () => undefined }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
afterEach(() => { view?.unmount() })
function show(args: unknown, status = 'pending') {
  state.props = ref({ dataStatus: status, dataMeta: JSON.stringify({ tool: 'Send email', summary: 'Send email to ana@…', arguments: args }) })
  view = mount(ApprovalItem)
  return view.findAll('.kx-approval-value').map(row => ({
    label: row.get('dt').text(), lines: row.findAll('dd > span').map(line => line.text()),
    text: row.find('.kx-approval-text').exists() ? row.get('.kx-approval-text').element.textContent : null,
  }))
}

it('lists every recipient, each on its own line', () => {
  const to = ['ana@example.com', 'bob@example.com', 'warehouse.team@example.com']
  expect(show([{ name: 'to', label: 'to', value: to }])).toEqual([{ label: 'To', lines: to, text: null }])
})

it('shows a long text whole, in a box to scroll', () => {
  const body = 'Dear team,\n\n' + 'The plan is attached. '.repeat(400)
  expect(show([{ name: 'body', label: 'Message', value: body }])).toEqual([{ label: 'Message', lines: [], text: body }])
  expect(view!.get('.kx-approval-text').attributes('tabindex')).toBe('0')
})

it('shows markup in a value as text', () => {
  expect(show([{ name: 'subject', label: 'subject', value: '<b>Hi</b>' }])[0].lines).toEqual(['<b>Hi</b>'])
})

it('says when a value is empty, off or hidden', () => {
  const rows = show([{ name: 'cc', label: 'cc' }, { name: 'bcc', label: 'bcc', value: [] }, { name: 'send_copy', label: 'send_copy', value: false },
    { name: 'key', label: 'API key', value: '[hidden: sensitive]' }])
  expect(rows.map(row => [row.label, ...row.lines])).toEqual([
    ['Cc', 'None'], ['Bcc', 'None'], ['Send copy', 'No'], ['API key', '[hidden: sensitive]']])
})

it('outlines nested values without leaving a member out', () => {
  expect(show([{ name: 'rows', label: 'rows', value: [{ id: '9007199254740993', tags: ['a', 'b'] }, { id: 2, note: 'one\ntwo' }] }])[0].text)
    .toBe('1:\n  id: 9007199254740993\n  tags:\n    1: a\n    2: b\n2:\n  id: 2\n  note:\n    one\n    two')
})

it('keeps the values on a decided request', () => {
  expect(show([{ name: 'to', label: 'to', value: 'ana@example.com' }], 'approved')).toHaveLength(1)
})
