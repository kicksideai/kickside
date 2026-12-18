// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api } from '@wippy-fe/proxy'
import Agents from './agents.vue'

const state = vi.hoisted(() => ({ props: null as unknown, emit: null as unknown }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn() },
  on: vi.fn(() => vi.fn()),
  host: { confirm: vi.fn(), handleError: vi.fn(), toast: vi.fn() },
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => state.props,
  useEvents: () => state.emit,
  useHostVisibilityRefresh: (refresh: () => Promise<void>) => { void refresh() },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('./AgentForm.vue', () => ({
  default: {
    props: ['open', 'agentId'],
    emits: ['close', 'saved'],
    template: '<div v-if="open" data-testid="agent-form" :data-agent="agentId"><button data-testid="agent-form-close" @click="$emit(\'close\')" /></div>',
  },
}))

const emit = vi.fn()
let wrapper: VueWrapper | undefined
beforeEach(() => {
  emit.mockReset()
  state.emit = emit
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === '/api/v1/user-agents') {
      return { data: { success: true, agents: [{ id: 'app:first', title: 'First', model: 'm' }, { id: 'app:second', title: 'Second', model: 'm' }] } } as never
    }
    return { data: { success: true } } as never
  })
})
afterEach(() => { wrapper?.unmount(); wrapper = undefined })

async function openAt(route: string) {
  state.props = ref({ route })
  wrapper = mount(Agents, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  return wrapper
}

it('opens the agent a link names in the editor', async () => {
  const page = await openAt('app:second')
  expect(page.get('[data-testid="agent-form"]').attributes('data-agent')).toBe('app:second')
})

it('opens an agent whose id is percent-encoded in the link', async () => {
  const page = await openAt('app%3Asecond')
  expect(page.get('[data-testid="agent-form"]').attributes('data-agent')).toBe('app:second')
})

it('says so and opens no agent when the linked agent is not listed', async () => {
  const page = await openAt('app:missing')
  expect(page.get('[data-testid="agent-link-error"]').text()).toContain('does not exist')
  expect(page.find('[data-testid="agent-form"]').exists()).toBe(false)
})

it('shows only the list for the bare route', async () => {
  const page = await openAt('')
  expect(page.findAll('.kx-card')).toHaveLength(2)
  expect(page.find('[data-testid="agent-form"]').exists()).toBe(false)
  expect(page.find('[data-testid="agent-link-error"]').exists()).toBe(false)
})

it('puts the opened agent in the address', async () => {
  const page = await openAt('')
  await page.findAll('.kx-card')[0].trigger('click')
  expect(emit).toHaveBeenLastCalledWith('navigate', { path: 'app:first' })
})
