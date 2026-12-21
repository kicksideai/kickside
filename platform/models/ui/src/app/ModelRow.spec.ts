// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import ChipLine from '@kickside/ui-kit/ChipLine.vue'
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

import ModelRow from './ModelRow.vue'

afterEach(() => { vi.restoreAllMocks() })

function row(model: Record<string, unknown>) {
  return mount(ModelRow, {
    props: { model: { name: 'm', title: 'M', source: 'registry', ...model } as never, providerIcon: '', providerTitle: 'P', profileTitle: '' },
    global: { plugins: [PrimeVue] },
  })
}
const labels = (model: Record<string, unknown>) => row(model).getComponent(ChipLine).props('items')

it('lists classes, then capabilities, on one chip line', () => {
  expect(labels({ class: ['smart', 'fast'], capabilities: ['generate', 'vision', 'tool_use', 'caching', 'audio', 'image'] }))
    .toEqual(['smart', 'fast', 'generate', 'vision', 'tool_use', 'caching', 'audio', 'image'])
})

it('names a label once when it is both a class and a capability', () => {
  expect(labels({ class: ['embed'], capabilities: ['embed'] })).toEqual(['embed'])
})

it('marks a model that thinks as reasoning', () => {
  expect(labels({ class: ['smart'], capabilities: ['generate', 'extended_thinking'] }))
    .toEqual(['smart', 'reasoning', 'generate', 'extended_thinking'])
})

it('gives a cut title and its line their full text as a tooltip', () => {
  // happy-dom lays nothing out: every element reports more text than it has room for.
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
  const view = row({ name: 'embed-large', title: 'Embedding model with a long title' })
  expect(view.get('.km-mrow-title-text').attributes('title')).toBe('Embedding model with a long title')
  expect(view.get('.km-mrow-sub').attributes('title')).toBe('P · embed-large')
})
