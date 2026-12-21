// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import ChipLine from '@kickside/ui-kit/ChipLine.vue'
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

import ModelRow from './ModelRow.vue'

function labels(model: Record<string, unknown>) {
  const wrapper = mount(ModelRow, {
    props: { model: { name: 'm', title: 'M', source: 'registry', ...model } as never, providerIcon: '', providerTitle: 'P', profileTitle: '' },
    global: { plugins: [PrimeVue] },
  })
  return wrapper.getComponent(ChipLine).props('items')
}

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
