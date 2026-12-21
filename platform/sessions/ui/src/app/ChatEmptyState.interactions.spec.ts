// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PrimeVue from 'primevue/config'
import { defaultChatScreen } from '@widgets/chatAppearance'
import ChatEmptyState from './ChatEmptyState.vue'
import { CHAT_START_COORDINATOR, CHAT_START_PROBE, CHAT_START_REQUEST, CHAT_START_RESULT, CHAT_START_STATE } from './chatStart'
import type { LayoutEvent } from './hostRoute'

const hooks = vi.hoisted(() => ({
  chatAgents: vi.fn(),
  send: vi.fn(),
  busHandler: null as null | ((event: LayoutEvent) => void),
  unsubscribe: vi.fn(),
  visibility: null as null | (() => unknown),
}))

vi.mock('@wippy-fe/proxy', () => ({
  host: { navigate: vi.fn() },
  on: () => () => undefined,
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: { surface: 'sidebar' } }),
  useLayoutBus: () => ({
    send: hooks.send,
    subscribe: (handler: (event: LayoutEvent) => void) => {
      hooks.busHandler = handler
      return hooks.unsubscribe
    },
  }),
  useHostVisibilityRefresh: (callback: () => unknown) => {
    hooks.visibility = callback
    return callback()
  },
}))

vi.mock('./useSessionsApi.ts', () => ({
  useSessionsApi: () => ({ chatAgents: hooks.chatAgents }),
}))

vi.mock('@widgets/chatIntroMarkdown', () => ({ renderChatIntro: () => '', followChatIntroLink: vi.fn() }))

const WRITER = { name: 'writer', title: 'Writer', comment: 'Drafts text', start_token: 'agent:writer' }
const ANALYST = { name: 'analyst', title: 'Analyst', start_token: 'agent:analyst' }
const GROUPS = [{ title: 'Agents', agents: [WRITER, ANALYST] }]

function catalog(groups = GROUPS) {
  return { groups, screen: defaultChatScreen('sidebar') }
}

function coordinatorEvent(channel: string, payload: unknown) {
  hooks.busHandler!({ sourcePanelId: CHAT_START_COORDINATOR, channel, payload } as LayoutEvent)
}

type Wrapper = VueWrapper

const mounted: Wrapper[] = []

function mountState({ ready = true } = {}): Wrapper {
  const wrapper = mount(ChatEmptyState, { attachTo: document.body, global: { plugins: [PrimeVue] } })
  mounted.push(wrapper)
  if (ready) coordinatorEvent(CHAT_START_STATE, { ready: true, pending: false })
  return wrapper
}

const trigger = (wrapper: Wrapper) => wrapper.get('button[aria-controls="chat-start-agents"]')
const startButton = (wrapper: Wrapper) => wrapper.get('button.kx-chat-start-submit')
const items = (wrapper: Wrapper) => wrapper.findAll('button.kx-chat-start-item')

async function choose(wrapper: Wrapper, index: number) {
  await trigger(wrapper).trigger('click')
  await items(wrapper)[index].trigger('click')
}

beforeEach(() => {
  hooks.busHandler = null
  hooks.visibility = null
  hooks.chatAgents.mockReset().mockResolvedValue(catalog())
  hooks.send.mockReset()
  hooks.unsubscribe.mockReset()
})

afterEach(() => {
  for (const wrapper of mounted.splice(0)) wrapper.unmount()
})

describe('what it says', () => {
  it('names itself for assistive technology and identifies the sidebar chat start', async () => {
    const wrapper = mountState()
    await flushPromises()

    expect(wrapper.get('section').attributes('aria-label')).toBe('Start a chat')
    expect(wrapper.get('h2').text()).toBe('Start a chat')
    expect(wrapper.text()).toContain('You can also open a previous session above.')
    expect(trigger(wrapper).text()).toBe('Select agent')
    expect(startButton(wrapper).text()).toBe('Start chat')
  })

  it('draws the two controls with the theme button classes', async () => {
    const wrapper = mountState()
    await flushPromises()

    expect(trigger(wrapper).classes()).toEqual(expect.arrayContaining(['kx-btn', 'kx-btn-ghost']))
    expect(startButton(wrapper).classes()).toEqual(expect.arrayContaining(['kx-btn', 'kx-btn-primary']))
  })
})

describe('loading the agents', () => {
  it('keeps both controls off while loading, then enables the agent button', async () => {
    const wrapper = mountState()
    expect(trigger(wrapper).attributes('disabled')).toBeDefined()

    await flushPromises()

    expect(trigger(wrapper).attributes('disabled')).toBeUndefined()
    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
  })

  it('says so when there are no agents, and keeps the agent button off', async () => {
    hooks.chatAgents.mockResolvedValue(catalog([]))
    const wrapper = mountState()
    await flushPromises()

    expect(wrapper.text()).toContain('No agents available. Please contact your administrator.')
    expect(trigger(wrapper).attributes('disabled')).toBeDefined()
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })

  it('shows the error with a Retry that loads again', async () => {
    hooks.chatAgents.mockRejectedValueOnce(new Error('Agents are down'))
    const wrapper = mountState()
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toContain('Agents are down')
    expect(wrapper.text()).not.toContain('No agents available')

    await wrapper.get('button.kx-chat-start-retry').trigger('click')
    await flushPromises()

    expect(hooks.chatAgents).toHaveBeenCalledTimes(2)
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(trigger(wrapper).attributes('disabled')).toBeUndefined()
  })

  it('falls back to a generic message for an error without one', async () => {
    hooks.chatAgents.mockRejectedValueOnce(new Error(''))
    const wrapper = mountState()
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toContain('Could not load agents')
  })

  it('reloads when the drawer is revealed again', async () => {
    const wrapper = mountState()
    await flushPromises()
    hooks.chatAgents.mockResolvedValue(catalog([{ title: 'Agents', agents: [ANALYST] }]))

    await hooks.visibility!()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    expect(items(wrapper).map(item => item.text())).toEqual(['Analyst'])
  })

  it('starts the selected agent with its refreshed token', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    hooks.chatAgents.mockResolvedValue(catalog([{ title: 'Agents', agents: [{ ...WRITER, start_token: 'renewed' }] }]))
    await hooks.visibility!()
    await startButton(wrapper).trigger('click')
    expect(hooks.send).toHaveBeenCalledWith(CHAT_START_COORDINATOR, CHAT_START_REQUEST, {
      id: expect.any(String), token: 'renewed', message: '',
    })
  })

  it('disables start while refreshing and when the selected agent disappears', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    hooks.chatAgents.mockResolvedValue(catalog([{ title: 'Agents', agents: [ANALYST] }]))
    const refresh = hooks.visibility!()
    await wrapper.vm.$nextTick()
    expect(startButton(wrapper).attributes('disabled')).toBeUndefined()
    await refresh
    await startButton(wrapper).trigger('click')
    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
    expect(hooks.send).not.toHaveBeenCalledWith(CHAT_START_COORDINATOR, CHAT_START_REQUEST, expect.anything())
  })

  it('disables start if the refresh fails', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    hooks.chatAgents.mockRejectedValueOnce(new Error('Refresh failed'))
    await hooks.visibility!()
    await startButton(wrapper).trigger('click')
    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
    expect(hooks.send).not.toHaveBeenCalledWith(CHAT_START_COORDINATOR, CHAT_START_REQUEST, expect.anything())
  })

  it('keeps the newest load when an older one finishes last', async () => {
    let finishFirst!: (value: unknown) => void
    hooks.chatAgents
      .mockImplementationOnce(() => new Promise((resolve) => { finishFirst = resolve }))
      .mockResolvedValueOnce(catalog([{ title: 'Agents', agents: [ANALYST] }]))
    const wrapper = mountState()
    await hooks.visibility!()
    await flushPromises()
    finishFirst(catalog())
    await flushPromises()
    await trigger(wrapper).trigger('click')

    expect(items(wrapper).map(item => item.text())).toEqual(['Analyst'])
  })
})

describe('the agent list', () => {
  it('opens under the agent button with a search field, the group title and each agent with its comment', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    expect(trigger(wrapper).attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('#chat-start-agents').exists()).toBe(true)
    expect(wrapper.get('input[type="search"]').attributes('placeholder')).toBe('Search agents…')
    expect(wrapper.get('.kx-chat-start-group').text()).toBe('Agents')
    expect(items(wrapper)[0].text()).toContain('Writer')
    expect(items(wrapper)[0].text()).toContain('Drafts text')
    expect(items(wrapper)[1].text()).toBe('Analyst')
  })

  it('marks the first control with a label for assistive technology on the search field', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    expect(wrapper.get('label[for="chat-start-search"]').text()).toBe('Search agents')
  })

  it('moves the focus into the search field when it opens', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')
    await flushPromises()

    expect(document.activeElement).toBe(wrapper.get('input[type="search"]').element)
  })

  it('shows no group heading for an unlabeled group', async () => {
    hooks.chatAgents.mockResolvedValue(catalog([{ title: '', agents: [WRITER] }]))
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    expect(wrapper.find('.kx-chat-start-group').exists()).toBe(false)
    expect(items(wrapper)).toHaveLength(1)
  })

  it('filters by title and by comment, and says when nothing matches', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')
    const search = wrapper.get('input[type="search"]')

    await search.setValue('analy')
    expect(items(wrapper).map(item => item.text())).toEqual(['Analyst'])

    await search.setValue('drafts')
    expect(items(wrapper).map(item => item.text())).toEqual(['WriterDrafts text'])

    await search.setValue('zzz')
    expect(items(wrapper)).toHaveLength(0)
    expect(wrapper.get('.kx-chat-start-empty').text()).toBe('No agents match.')
  })

  it('choosing an agent selects it, closes the list and keeps Start Chat for the reader', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)

    expect(trigger(wrapper).text()).toBe('Writer')
    expect(wrapper.find('#chat-start-agents').exists()).toBe(false)
    expect(trigger(wrapper).attributes('aria-expanded')).toBe('false')
    expect(startButton(wrapper).attributes('disabled')).toBeUndefined()
    expect(hooks.send).toHaveBeenCalledExactlyOnceWith(CHAT_START_COORDINATOR, CHAT_START_PROBE, {})
  })

  it('returns the focus to the agent button after a choice', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 1)
    await flushPromises()

    expect(document.activeElement).toBe(trigger(wrapper).element)
  })

  it('closes on Escape and returns the focus to the agent button', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    await wrapper.get('input[type="search"]').trigger('keydown', { key: 'Escape' })
    await flushPromises()

    expect(wrapper.find('#chat-start-agents').exists()).toBe(false)
    expect(document.activeElement).toBe(trigger(wrapper).element)
  })

  it('closes on a press outside, and not on a press inside', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')

    await wrapper.get('input[type="search"]').trigger('pointerdown')
    expect(wrapper.find('#chat-start-agents').exists()).toBe(true)

    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }))
    await flushPromises()
    expect(wrapper.find('#chat-start-agents').exists()).toBe(false)
  })

  it('clears the search when the list closes', async () => {
    const wrapper = mountState()
    await flushPromises()
    await trigger(wrapper).trigger('click')
    await wrapper.get('input[type="search"]').setValue('analy')
    await trigger(wrapper).trigger('click')
    await trigger(wrapper).trigger('click')

    expect((wrapper.get('input[type="search"]').element as HTMLInputElement).value).toBe('')
    expect(items(wrapper)).toHaveLength(2)
  })

  it('removes its document listener when the drawer removes the element', async () => {
    const remove = vi.spyOn(document, 'removeEventListener')
    const wrapper = mountState()
    await flushPromises()

    wrapper.unmount()
    mounted.splice(mounted.indexOf(wrapper), 1)

    expect(remove).toHaveBeenCalledWith('pointerdown', expect.any(Function), true)
    remove.mockRestore()
  })
})

describe('starting a chat', () => {
  it('sends the selected agent token to the coordinator and locks both controls', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    await startButton(wrapper).trigger('click')

    expect(hooks.send).toHaveBeenLastCalledWith(CHAT_START_COORDINATOR, CHAT_START_REQUEST, {
      id: expect.any(String), token: 'agent:writer', message: '',
    })
    expect(hooks.send.mock.calls.filter(call => call[1] === CHAT_START_REQUEST)).toHaveLength(1)
    expect(trigger(wrapper).attributes('disabled')).toBeDefined()
    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
    expect(startButton(wrapper).element.querySelector('.spin')).not.toBeNull()
  })

  it('does nothing without a chosen agent', async () => {
    const wrapper = mountState()
    await flushPromises()
    await startButton(wrapper).trigger('click')

    expect(hooks.send.mock.calls.filter(call => call[1] === CHAT_START_REQUEST)).toHaveLength(0)
  })

  it('does not open the list while a start is in flight', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    await startButton(wrapper).trigger('click')
    await trigger(wrapper).trigger('click')

    expect(wrapper.find('#chat-start-agents').exists()).toBe(false)
  })

  it('stays locked while the coordinator reports a start in flight', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    coordinatorEvent(CHAT_START_STATE, { pending: true })
    await flushPromises()

    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
  })

  it('unlocks when the coordinator reports this request failed, so another agent can be tried', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    await startButton(wrapper).trigger('click')
    const request = hooks.send.mock.calls.find(call => call[1] === CHAT_START_REQUEST)!
    coordinatorEvent(CHAT_START_RESULT, { id: request[2].id, state: 'failed' })
    await flushPromises()

    expect(trigger(wrapper).attributes('disabled')).toBeUndefined()
    expect(startButton(wrapper).attributes('disabled')).toBeUndefined()
    expect(startButton(wrapper).element.querySelector('.spin')).toBeNull()

    await choose(wrapper, 1)
    await startButton(wrapper).trigger('click')
    expect(hooks.send.mock.calls.filter(call => call[1] === CHAT_START_REQUEST)).toHaveLength(2)
    expect(hooks.send).toHaveBeenLastCalledWith(CHAT_START_COORDINATOR, CHAT_START_REQUEST, {
      id: expect.any(String), token: 'agent:analyst', message: '',
    })
  })

  it('ignores announcements on other channels and malformed payloads', async () => {
    const wrapper = mountState()
    await flushPromises()
    await choose(wrapper, 0)
    await startButton(wrapper).trigger('click')
    coordinatorEvent('kickside:artifact-session', { pending: false })
    coordinatorEvent(CHAT_START_RESULT, null)
    coordinatorEvent(CHAT_START_RESULT, 'oops')
    coordinatorEvent(CHAT_START_RESULT, {})
    await flushPromises()

    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
  })

  it('releases the bus subscription when the drawer removes the element', async () => {
    const wrapper = mountState()
    await flushPromises()
    expect(hooks.busHandler).toBeTypeOf('function')
    expect(hooks.unsubscribe).not.toHaveBeenCalled()

    wrapper.unmount()
    mounted.splice(mounted.indexOf(wrapper), 1)

    expect(hooks.unsubscribe).toHaveBeenCalledTimes(1)
  })

  it('a new element starts unlocked, whatever the last one was doing', async () => {
    const first = mountState()
    await flushPromises()
    await choose(first, 0)
    await startButton(first).trigger('click')
    first.unmount()
    mounted.splice(mounted.indexOf(first), 1)

    const second = mountState()
    await flushPromises()

    expect(trigger(second).attributes('disabled')).toBeUndefined()
  })
})
