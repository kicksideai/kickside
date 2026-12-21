// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

import ModelRow from './ModelRow.vue'

const mountRow = (model: object) => mount(ModelRow, {
  props: { model: { name: 'layout-chat', ...model }, providerIcon: 'tabler:cpu', providerTitle: 'OpenAI Compatible', profileTitle: 'Layout fixtures' },
  global: { plugins: [PrimeVue] },
})

it('shows the classes first, then capabilities, and counts the rest with their names', () => {
  const chips = mountRow({ class: ['chat'], capabilities: ['generate', 'vision', 'tool_use', 'json'] }).findAll('.km-mrow-tags .km-pill')
  expect(chips.map(chip => chip.text())).toEqual(['chat', 'generate', 'vision', '+2'])
  expect(chips[3].attributes('title')).toBe('tool_use, json')
})

it('shows no count when every chip fits the limit', () => {
  const chips = mountRow({ class: ['embed'], capabilities: ['embed'] }).findAll('.km-mrow-tags .km-pill')
  expect(chips.map(chip => chip.text())).toEqual(['embed', 'embed'])
})
