// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import ApprovalItem from './ApprovalItem.vue'

const state = vi.hoisted(() => ({ props: null as unknown, get: vi.fn<(url: string) => Promise<unknown>>() }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => state.props, useHost: () => undefined }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: (url: string) => state.get(url) } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

let view: VueWrapper | undefined
beforeEach(() => { state.get.mockReset() })
afterEach(() => { view?.unmount() })

// The item of approval a1, whose call the conversation stores with `data`.
async function show(data: string | null, labels: object[] = [], status = 'pending') {
  state.get.mockResolvedValue({ data: { success: true, messages: [
    { type: 'function', data: '{"to":"someone else"}', metadata: { approval: { approval_id: 'a0' } } },
    { type: 'function', data, metadata: { approval: { approval_id: 'a1' } } },
  ] } })
  state.props = ref({ dataStatus: status, dataMeta: JSON.stringify({ tool: 'Send email', session_id: 's 1', approval_id: 'a1', arguments: labels }) })
  view = mount(ApprovalItem)
  await flushPromises()
  return view.findAll('.kx-approval-value').map(row => ({
    label: row.get('dt').text(), lines: row.findAll('dd > span').map(line => line.text()),
    text: row.find('.kx-approval-text').exists() ? row.get('.kx-approval-text').element.textContent : null,
  }))
}
const notice = () => view!.find('[data-testid="approval-values-state"]')

it('lists every recipient of its own call, read from the conversation', async () => {
  const to = ['ana@example.com', 'bob@example.com', 'warehouse.team@example.com']
  expect(await show(JSON.stringify({ to }))).toEqual([{ label: 'to', lines: to, text: null }])
  expect(state.get.mock.calls[0][0]).toBe('/api/v1/sessions/messages?session_id=s%201&limit=50')
  expect(notice().exists()).toBe(false)
})

it('follows the order and the labels of the request and leaves no argument out', async () => {
  const rows = await show('{"body":"Hi","extra":1,"to":"ana"}', [{ name: 'to', label: 'Recipients' }, { name: 'body', label: 'body' }])
  expect(rows.map(row => row.label)).toEqual(['Recipients', 'body', 'extra'])
})

it('shows a long text whole, in a box to scroll', async () => {
  const body = 'Dear team,\n\n' + 'The "plan" is in C:\\share. '.repeat(400)
  expect(await show(JSON.stringify({ body }))).toEqual([{ label: 'body', lines: [], text: body }])
  expect(view!.get('.kx-approval-text').attributes('tabindex')).toBe('0')
})

it('says that a secret value is hidden instead of leaving it out', async () => {
  expect(await show('{"password":"[hidden: sensitive]"}')).toEqual([{ label: 'password', lines: ['[hidden: sensitive]'], text: null }])
})

it('shows markup as text, exact digits, empty values and hidden characters', async () => {
  const rows = await show('{"subject":"<b>Hi</b> 12","id":9007199254740993,"cc":null,"bcc":[],"copy":false,"file":"abc\\u202etxt.exe"}')
  expect(rows.map(row => row.lines[0])).toEqual(['<b>Hi</b> 12', '9007199254740993', 'None', 'None', 'No', 'abc\\u{202e}txt.exe'])
})

it('outlines nested values without leaving a member out', async () => {
  expect((await show('{"rows":[{"id":7,"tags":["a","b"]},{"id":8,"note":"one\\ntwo"}]}'))[0].text)
    .toBe('1:\n  id: 7\n  tags:\n    1: a\n    2: b\n2:\n  id: 8\n  note:\n    one\n    two')
})

it('says so when the conversation does not hand out the values', async () => {
  expect(await show(null)).toEqual([])
  expect(notice().text()).toContain('cannot be shown here')
})

it('says so when the conversation cannot be read', async () => {
  await show('{}')
  view!.unmount()
  state.get.mockRejectedValue(new Error('offline'))
  view = mount(ApprovalItem)
  await flushPromises()
  expect(notice().text()).toContain('cannot be shown here')
})
