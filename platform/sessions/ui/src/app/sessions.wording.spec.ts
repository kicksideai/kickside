// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import type { ArtifactSummary, Session } from '../types.ts'
import ArtifactsGallery from './ArtifactsGallery.vue'
import Sessions from './sessions.vue'

type Event = { topic: string; data: Record<string, unknown> }

const { listeners, api } = vi.hoisted(() => ({
  listeners: new Map<string, Set<(message: Event) => void>>(),
  api: {
    list: vi.fn(),
    session: vi.fn(),
    agentTitles: vi.fn(),
    providerBadges: vi.fn(),
    artifacts: vi.fn(),
    artifact: vi.fn(),
  },
}))

vi.mock('@wippy-fe/proxy', () => ({
  host: {},
  on(topic: string, callback: (message: Event) => void) {
    const callbacks = listeners.get(topic) ?? new Set()
    listeners.set(topic, callbacks)
    callbacks.add(callback)
    return () => callbacks.delete(callback)
  },
}))

vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted, ref } = await import('vue')
  return {
    useProps: () => ref({ mode: 'manager' }),
    useEvents: () => vi.fn(),
    useHostVisibilityRefresh: (load: () => Promise<void>) => {
      onMounted(load)
      return ref(true)
    },
  }
})

vi.mock('./useSessionsApi.ts', () => ({ useSessionsApi: () => api }))
vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))

const Button = defineComponent({
  props: { label: String, disabled: Boolean, loading: Boolean },
  setup(props, { attrs }) {
    return () => h('button', { ...attrs, disabled: props.disabled || props.loading }, props.label)
  },
})

const options = { global: { stubs: { Button, MessagesDrawer: true } } }

function publish(topic: string, data: Record<string, unknown> = {}) {
  const parts = topic.split(':')
  for (const [subscription, callbacks] of listeners) {
    const pattern = subscription.split(':')
    if (pattern.length === parts.length && pattern.every((part, i) => part === '*' || part === parts[i])) {
      callbacks.forEach(callback => callback({ topic, data }))
    }
  }
}

function session(id: string, title: string): Session {
  return { session_id: id, title, current_agent: '', current_model: '', status: 'idle' }
}

function artifact(id: string, title: string, day: string): ArtifactSummary {
  return {
    uuid: id, artifact_id: id, session_id: 'session-a', title, kind: 'artifact', type: 'artifact',
    created_at: `2026-11-${day}T00:00:00Z`,
  }
}

async function applyUpdates() {
  await vi.runAllTimersAsync()
  await flushPromises()
}

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.resetAllMocks()
  listeners.clear()
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  api.list.mockResolvedValue({ sessions: [session('session-a', 'Existing session')], total: 1 })
  api.agentTitles.mockResolvedValue({})
  api.providerBadges.mockResolvedValue({})
})
afterEach(() => vi.useRealTimers())

describe('Sessions wording', () => {
  it('calls the empty list and the search by the product word, chats', async () => {
    api.list.mockResolvedValue({ sessions: [], total: 0 })
    const wrapper = mount(Sessions, options)
    await flushPromises()
    expect(wrapper.get('.kx-empty-title').text()).toBe('No chats yet')
    expect(wrapper.text()).not.toMatch(/session/i)
  })

  it('labels the search field and its no-match message with chats', async () => {
    const wrapper = mount(Sessions, options)
    await flushPromises()
    expect(wrapper.get('input[type=search]').attributes('placeholder')).toBe('Search chats')
    await wrapper.get('input[type=search]').setValue('zzz-no-such-chat')
    await flushPromises()
    expect(wrapper.get('.kx-empty-sub').text()).toBe('No chats match the current search.')
  })
})
