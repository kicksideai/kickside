// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PrimeVue from 'primevue/config'
import { defaultChatScreen, type ChatScreen } from '@widgets/chatAppearance'
import ChatEmptyState from './ChatEmptyState.vue'
import { CONNECTION_LOST_MESSAGE, sendFirstMessage } from './chatStart'

const mocks = vi.hoisted(() => ({
  load: vi.fn(),
  get: vi.fn(),
  send: vi.fn(),
  sendWithResponse: vi.fn(),
  subscribe: vi.fn(),
  on: vi.fn((_topic: string, _handler: () => void) => () => undefined),
}))

vi.mock('./useSessionsApi', () => ({ useSessionsApi: () => ({ chatAgents: mocks.load }) }))
vi.mock('@widgets/chatIntroMarkdown', () => ({ renderChatIntro: () => '', followChatIntroLink: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: mocks.get },
  host: { navigate: vi.fn() },
  on: mocks.on,
  ws: { sendWithResponse: mocks.sendWithResponse },
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted, ref } = await import('vue')
  return {
    useProps: () => ref({ surface: 'sessions' }),
    useHostVisibilityRefresh: (load: () => void) => onMounted(load),
    useLayoutBus: () => ({ send: mocks.send, subscribe: (handler: unknown) => { mocks.subscribe(handler); return () => undefined } }),
  }
})

enableAutoUnmount(afterEach)
afterEach(() => vi.clearAllMocks())

const agent = { name: 'app:agent', title: 'Researcher', start_token: 'fixture-token' }
const groups = [{ title: 'Agents', agents: [agent] }]

const startRequests = () => mocks.send.mock.calls.filter(call => call[1] === 'kickside:chat-start-request')

const stateEvent = (payload: Record<string, unknown>) => ({
  channel: 'kickside:chat-start', sourcePanelId: '@COORDINATOR/chat', payload,
})

async function announceCoordinator(ready = true) {
  mocks.subscribe.mock.calls[0]?.[0](stateEvent({ ready, pending: false }))
  await flushPromises()
}

async function renderScreen(screen: Partial<ChatScreen>, options: { coordinatorReady?: boolean } = {}) {
  mocks.load.mockResolvedValue({
    screen: { ...defaultChatScreen('sessions'), show_agent_picker: false, default_agent: agent.name, ...screen },
    groups,
  })
  const wrapper = mount(ChatEmptyState, { global: { plugins: [PrimeVue] } })
  await flushPromises()
  if (options.coordinatorReady !== false) await announceCoordinator()
  return wrapper
}

// Text wider than its box, as the browser reports it.
function cutText() {
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(600)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
}

describe('long agent names', () => {
  const title = 'Quarterly supplier contract renewals and compliance review helper for operations'
  const comment = 'Reviews supplier contracts every quarter and drafts the notices for the operations team.'
  afterEach(() => vi.restoreAllMocks())

  async function renderPicker() {
    cutText()
    mocks.load.mockResolvedValue({
      screen: { ...defaultChatScreen('sessions'), show_agent_picker: true, default_agent: agent.name },
      groups: [{ title: 'Agents', agents: [{ ...agent, title, comment }] }],
    })
    const wrapper = mount(ChatEmptyState, { global: { plugins: [PrimeVue] } })
    await flushPromises()
    await wrapper.get('.kx-chat-start-picker').trigger('click')
    await flushPromises()
    return wrapper
  }

  it('stay on one line in the picker and its button, with the full name as the tooltip', async () => {
    const wrapper = await renderPicker()
    const option = wrapper.get('.kx-chat-start-item-title > span')
    expect(option.classes()).toContain('kx-cut')
    expect(option.attributes('title')).toBe(title)
    await option.trigger('click')
    const chosen = wrapper.get('.kx-chat-start-picker > span')
    expect(chosen.text()).toBe(title)
    expect(chosen.classes()).toContain('kx-cut')
    expect(chosen.attributes('title')).toBe(title)
  })

  it('stay above a one-line description that carries its full text', async () => {
    const description = (await renderPicker()).get('.kx-chat-start-item-comment')
    expect(description.classes()).toContain('kx-cut')
    expect(description.attributes('title')).toBe(comment)
  })
})

describe('empty chat start', () => {
  it('sends the first message through one directed start request', async () => {
    const wrapper = await renderScreen({})
    expect(mocks.load).toHaveBeenCalledWith('sessions')
    await wrapper.get('textarea').setValue('Look up this topic')
    const start = wrapper.get('button.kx-chat-start-submit')
    await start.trigger('click')
    await start.trigger('click')
    expect(startRequests()).toHaveLength(1)
    expect(mocks.send).toHaveBeenCalledWith('@COORDINATOR/chat', 'kickside:chat-start-request', {
      id: expect.any(String), token: 'fixture-token', message: 'Look up this topic',
    })
  })

  it('keeps Start chat disabled until the chat coordinator announces it is ready', async () => {
    const wrapper = await renderScreen({}, { coordinatorReady: false })
    const start = wrapper.get('button.kx-chat-start-submit')
    expect(start.attributes('disabled')).toBeDefined()
    await start.trigger('click')
    expect(mocks.send).not.toHaveBeenCalledWith('@COORDINATOR/chat', 'kickside:chat-start-request', expect.anything())
    await announceCoordinator()
    expect(start.attributes('disabled')).toBeUndefined()
  })

  it.each(['welcome', 'nav.changed'])('takes the click on Start chat while the agent list refreshes after %s', async (topic) => {
    const wrapper = await renderScreen({})
    mocks.load.mockReturnValue(new Promise(() => undefined))
    mocks.on.mock.calls.find(call => call[0] === topic)![1]()
    await flushPromises()
    const start = wrapper.get('button.kx-chat-start-submit')
    expect(start.attributes('disabled')).toBeUndefined()
    await start.trigger('click')
    expect(startRequests()).toHaveLength(1)
  })

  it('asks a coordinator that subscribed earlier to announce itself', async () => {
    await renderScreen({}, { coordinatorReady: false })
    expect(mocks.send).toHaveBeenCalledWith('@COORDINATOR/chat', 'kickside:chat-start-probe', {})
  })

  it('locks Start chat again when the coordinator goes away', async () => {
    const wrapper = await renderScreen({})
    await announceCoordinator(false)
    expect(wrapper.get('button.kx-chat-start-submit').attributes('disabled')).toBeDefined()
  })

  it('offers a reload when the start failed because the connection was lost', async () => {
    const reload = vi.fn()
    vi.stubGlobal('location', { ...window.location, reload })
    const wrapper = await renderScreen({})
    await wrapper.get('button.kx-chat-start-submit').trigger('click')
    const { id } = startRequests()[0]?.[2]
    mocks.subscribe.mock.calls[0]?.[0]({
      channel: 'kickside:chat-start-result', sourcePanelId: '@COORDINATOR/chat',
      payload: { id, state: 'failed', error: CONNECTION_LOST_MESSAGE },
    })
    await flushPromises()
    expect(wrapper.get('[role=alert]').text()).toContain(CONNECTION_LOST_MESSAGE)
    await wrapper.get('button.kx-chat-start-reload').trigger('click')
    expect(reload).toHaveBeenCalledTimes(1)
    vi.unstubAllGlobals()
  })

  it.each([true, false])('starts without a message when the empty field visibility is %s', async (show_message) => {
    const wrapper = await renderScreen({ show_message })
    expect(wrapper.find('textarea').exists()).toBe(show_message)
    await wrapper.get('button.kx-chat-start-submit').trigger('click')
    expect(startRequests()[0]?.[2].message).toBe('')
  })

  it('keeps Start Chat disabled if the hidden picker has no permitted default', async () => {
    const wrapper = await renderScreen({ default_agent: undefined })
    expect(wrapper.find('.kx-chat-start-agent').exists()).toBe(false)
    expect(wrapper.get('button.kx-chat-start-submit').attributes('disabled')).toBeDefined()
    expect(wrapper.text()).toContain('The default agent is unavailable for your account.')
  })

  it('reads an empty Lua catalog and keeps the surface profile', async () => {
    const { useSessionsApi } = await vi.importActual<typeof import('./useSessionsApi')>('./useSessionsApi')
    const screen = { ...defaultChatScreen('sidebar'), show_agent_picker: false }
    mocks.get.mockResolvedValue({ data: { success: true, agents: {}, grouped: {}, chat_screen: screen } })
    await expect(useSessionsApi().chatAgents('sidebar')).resolves.toEqual({ groups: [], screen })
    expect(mocks.get).toHaveBeenCalledWith('/api/v1/agents/list?surface=sidebar')
  })

  it.each(['left', 'center', 'right'] as const)('applies %s alignment to custom Markdown', async (markdown_alignment) => {
    const wrapper = await renderScreen({ intro: 'markdown', markdown: 'Hello', markdown_alignment })
    expect(wrapper.get('.kx-chat-intro-markdown').attributes('data-alignment')).toBe(markdown_alignment)
  })

  it('uses left alignment when an older server omits the setting', async () => {
    const { useSessionsApi } = await vi.importActual<typeof import('./useSessionsApi')>('./useSessionsApi')
    mocks.get.mockResolvedValue({ data: { success: true, agents: [], chat_screen: { intro: 'markdown', markdown: 'Hello' } } })
    const { screen } = await useSessionsApi().chatAgents('sessions')
    expect(screen).toMatchObject({ intro: 'markdown', markdown: 'Hello', markdown_alignment: 'left' })
  })
})

describe('empty chat start without agents', () => {
  async function renderEmpty(
    isAdmin: boolean,
    options: { navPaths?: string[]; settingsTabs?: string[] } = { navPaths: ['/system', '/agents'], settingsTabs: ['models'] },
  ) {
    mocks.load.mockResolvedValue({ screen: defaultChatScreen('sessions'), groups: [] })
    mocks.get.mockImplementation(async (url: string) => {
      if (url === '/api/v1/user/me') return { data: { security: { is_admin: isAdmin } } }
      if (url === '/api/v1/nav/list') {
        return { data: { success: true, items: (options.navPaths ?? []).map(path => ({ path })) } }
      }
      if (url === '/api/v1/settings/tabs') {
        return { data: { success: true, tabs: (options.settingsTabs ?? []).map(key => ({ key })) } }
      }
      return { data: {} }
    })
    const wrapper = mount(ChatEmptyState, { global: { plugins: [PrimeVue] } })
    await flushPromises()
    return wrapper
  }

  it('tells an administrator to set up a model and create an agent, with links when surfaces are available', async () => {
    const wrapper = await renderEmpty(true)
    expect(wrapper.text()).toContain('No agents yet')
    expect(wrapper.text()).not.toContain('contact your administrator')
    expect(wrapper.get('a[href="/system/models"]').text()).toContain('Models')
    expect(wrapper.get('a[href="/agents"]').text()).toContain('Agents')
  })

  it('degrades /system/models and /agents links to plain text when nav/settings surfaces are absent', async () => {
    const wrapper = await renderEmpty(true, { navPaths: [], settingsTabs: [] })
    expect(wrapper.text()).toContain('System → Models')
    expect(wrapper.text()).toContain('Agents')
    expect(wrapper.find('a[href="/system/models"]').exists()).toBe(false)
    expect(wrapper.find('a[href="/agents"]').exists()).toBe(false)
  })

  it('keeps the contact line for a user who is not an administrator', async () => {
    const wrapper = await renderEmpty(false)
    expect(wrapper.text()).toContain('Please contact your administrator')
    expect(wrapper.find('a[href="/system/models"]').exists()).toBe(false)
  })
})

describe('first message delivery', () => {
  it('accepts the Session receipt for the new session', async () => {
    mocks.sendWithResponse.mockResolvedValue({
      topic: 'session:new:message:persisted',
      data: { type: 'received' },
    })
    await expect(sendFirstMessage('new', 'Hello')).resolves.toBe('sent')
    expect(mocks.sendWithResponse).toHaveBeenCalledExactlyOnceWith({
      type: 'session_message',
      session_id: 'new',
      data: { text: 'Hello' },
    })
  })

  it('distinguishes an explicit rejection from a lost receipt without resending', async () => {
    mocks.sendWithResponse
      .mockResolvedValueOnce({ topic: 'error', data: { message: 'Input blocked' } })
      .mockRejectedValueOnce(new Error('Connection lost'))
    await expect(sendFirstMessage('new', 'Hello')).resolves.toBe('rejected')
    await expect(sendFirstMessage('new', 'Hello')).resolves.toBe('unconfirmed')
    expect(mocks.sendWithResponse).toHaveBeenCalledTimes(2)
  })
})
