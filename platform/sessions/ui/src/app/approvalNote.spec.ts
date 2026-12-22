// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { nextTick, ref, type Ref } from 'vue'
import ApprovalItem from './ApprovalItem.vue'

const state = vi.hoisted(() => ({ props: null as unknown }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => state.props, useHost: () => undefined }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: () => Promise.reject(new Error('not read here')) } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const NOTE = 'The email leaves at once and cannot be taken back.'
const meta = (extra: object = {}) => JSON.stringify({ tool: 'Send email', summary: 'Send the offer to Ana', note: NOTE,
  expires_at: new Date(Date.now() + 600_000).toISOString(), ...extra })
const ENDED: [string, string, string, object][] = [
  ['approved', 'approved', 'approve', {}], ['rejected', 'rejected', 'reject', {}],
  ...['approved', 'denied', 'expired', 'cancelled', 'superseded', 'interrupted', 'not_run']
    .map(value => [`settled as ${value}`, 'resolved', '', { outcome: { state: value } }] as [string, string, string, object]),
  ...['approval_expired', 'approval_not_pending', 'approval_stale', 'approval_not_found', 'something_else']
    .map(value => [`refused with ${value}`, 'resolved', '', { outcome: { code: value } }] as [string, string, string, object]),
]

let view: VueWrapper | undefined
afterEach(() => { view?.unmount() })
function show(status: string, action = '', extra: object = {}) {
  state.props = ref({ dataMeta: meta(extra), dataStatus: status, dataAction: action })
  view = mount(ApprovalItem, { attachTo: document.body })
  return view.find('[data-testid="approval-note"]')
}

it('shows the author\'s note while the request waits', () => {
  expect(show('pending').text()).toBe(NOTE)
})

it.each(ENDED)('shows no note on a request that was %s', (_how, status, action, extra) => {
  expect(show(status, action, extra).exists()).toBe(false)
})

it.each(ENDED)('takes the note away but keeps its place when the open request is %s', async (_how, status, action, extra) => {
  const note = show('pending')
  expect(note.isVisible()).toBe(true)
  ;(state.props as Ref<object>).value = { dataMeta: meta(extra), dataStatus: status, dataAction: action }
  await nextTick()
  const place = view!.get('[data-testid="approval-note-place"]')
  expect((place.element as HTMLElement).style.visibility).toBe('hidden')
  expect(place.attributes('aria-hidden')).toBe('true')
  expect(view!.find('[data-testid="approval-note"]').exists()).toBe(false)
})
