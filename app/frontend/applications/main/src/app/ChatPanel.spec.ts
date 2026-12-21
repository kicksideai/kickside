/** @vitest-environment happy-dom */
import { flushPromises, mount } from '@vue/test-utils'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { waitForCustomElement } from './chatRuntime'
import ChatPanel from './ChatPanel.vue'

vi.mock('./chatRuntime', () => ({
  waitForCustomElement: vi.fn(() => Promise.resolve()),
}))

/**
 * Importing the component reaches the proxy, which throws outside a Wippy host
 * and took the whole file down with it - the suite collected zero tests and the
 * panel went uncovered. `ws` is captured so the send path can be asserted.
 */
const { ws } = vi.hoisted(() => ({ ws: { send: vi.fn(), sendWithResponse: vi.fn() } }))
vi.mock('@wippy-fe/proxy', () => ({
  ws,
  api: { get: vi.fn(() => Promise.resolve({ data: { success: true, agents: [] } })) },
}))

class FixtureEmptyState extends HTMLElement {
  static wippyConfig: { propsSchema?: { properties: Record<string, unknown> } } = {}
}

/**
 * This panel is the inline chat of /sessions only. Everywhere else the chat is
 * the host's `chat` panel (driven by the host-side chat coordinator), so the
 * panel carries no close button, no header and no session picker of its own:
 * the Sessions list beside it owns session choice.
 */
describe('ChatPanel (the inline chat on /sessions)', () => {
  beforeAll(() => {
    if (!customElements.get('wippy-chat'))
      customElements.define('wippy-chat', class extends HTMLElement {})
    customElements.define('kickside-chat-empty-state', FixtureEmptyState)
  })

  beforeEach(() => {
    vi.mocked(waitForCustomElement).mockReset()
    vi.mocked(waitForCustomElement).mockResolvedValue()
    FixtureEmptyState.wippyConfig = {}
    ws.send.mockReset()
    ws.sendWithResponse.mockReset()
  })

  it('keeps one chat element stable while the session changes', async () => {
    const onSessionStarted = vi.fn()
    const wrapper = mount(ChatPanel, {
      props: { generation: 0, sessionId: 'session-a', onSessionStarted },
    })
    await flushPromises()

    const chat = wrapper.element.querySelector('wippy-chat')
    expect(chat).not.toBeNull()
    expect(chat?.getAttribute('show-selector')).toBe('false')
    expect(chat?.getAttribute('session-id')).toBe('session-a')
    expect(chat?.getAttribute('start-token')).toBe('')

    await wrapper.setProps({ sessionId: 'session-b' })
    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    expect(chat?.getAttribute('session-id')).toBe('session-b')

    await wrapper.setProps({ generation: 1, sessionId: '', startToken: 'start-b' })
    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    expect(chat?.getAttribute('session-id')).toBe('')
    expect(chat?.getAttribute('start-token')).toBe('start-b')

    await wrapper.setProps({ sessionId: 'session-c', startToken: '' })
    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    expect(chat?.getAttribute('session-id')).toBe('session-c')
    expect(onSessionStarted).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('renders no header, close button or session picker of its own', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0, sessionId: 'session-a' } })
    await flushPromises()

    expect(wrapper.find('.chat-panel__header').exists()).toBe(false)
    expect(wrapper.find('button[aria-label="Close chat"]').exists()).toBe(false)
    expect(wrapper.element.querySelector('wippy-session-selector')).toBeNull()
    expect(wrapper.element.querySelector('wippy-chat')?.getAttribute('show-selector')).toBe('false')
    wrapper.unmount()
  })

  it('mounts chat without waiting for its optional empty state or loading a selector', async () => {
    let emptyStateReady!: () => void
    const pending = new Promise<void>(resolve => { emptyStateReady = resolve })
    vi.mocked(waitForCustomElement).mockResolvedValueOnce(undefined).mockReturnValueOnce(pending)
    const wrapper = mount(ChatPanel, { props: { generation: 0, sessionId: 'session-a' } })
    await flushPromises()

    expect(vi.mocked(waitForCustomElement).mock.calls.map(([name]) => name))
      .toEqual(['wippy-chat', 'kickside-chat-empty-state'])
    expect(wrapper.get('wippy-chat').attributes('session-id')).toBe('session-a')
    expect(wrapper.find('wippy-session-selector').exists()).toBe(false)
    emptyStateReady()
    await flushPromises()
    expect(wrapper.find('kickside-chat-empty-state').exists()).toBe(false)
    wrapper.unmount()
  })

  it('mounts the configurable empty state only for blank Sessions chat', async () => {
    FixtureEmptyState.wippyConfig = { propsSchema: { properties: { surface: { type: 'string' } } } }
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()

    const chat = wrapper.get('wippy-chat')
    expect(chat.get('kickside-chat-empty-state[slot="empty-state"]').attributes('surface')).toBe('sessions')
    expect(wrapper.find('textarea[aria-label="Message"]').exists()).toBe(false)
    await wrapper.setProps({ sessionId: 'saved' })
    expect(wrapper.get('wippy-chat').element).toBe(chat.element)
    expect(chat.find('kickside-chat-empty-state').exists()).toBe(false)
    await wrapper.setProps({ sessionId: '', startToken: 'start' })
    expect(chat.find('kickside-chat-empty-state').exists()).toBe(false)
    await wrapper.setProps({ startToken: '' })
    expect(chat.get('kickside-chat-empty-state[slot="empty-state"]').attributes('surface')).toBe('sessions')
    wrapper.unmount()
  })

  it('keeps the inline composer when the optional tag is unavailable', async () => {
    vi.mocked(waitForCustomElement).mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('Missing kickside-chat-empty-state'))
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()

    expect(wrapper.find('wippy-chat').exists()).toBe(true)
    expect(wrapper.find('textarea[aria-label="Message"]').exists()).toBe(true)
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.emitted('error')).toBeUndefined()
    wrapper.unmount()
  })

  it('replaces only the blank chat element when New Chat is requested again', async () => {
    const wrapper = mount(ChatPanel, {
      props: { generation: 0 },
    })
    await flushPromises()

    const firstChat = wrapper.element.querySelector('wippy-chat') as (HTMLElement & { draft?: string }) | null
    expect(firstChat).not.toBeNull()
    firstChat!.draft = 'stale draft'

    await wrapper.setProps({ generation: 1 })

    const nextChat = wrapper.element.querySelector('wippy-chat') as (HTMLElement & { draft?: string }) | null
    expect(nextChat).not.toBe(firstChat)
    expect(nextChat?.draft).toBeUndefined()
    expect(nextChat?.getAttribute('session-id')).toBe('')
    expect(nextChat?.getAttribute('start-token')).toBe('')
    wrapper.unmount()
  })

  it('does not replace the chat element when a session is open and the generation moves', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0, sessionId: 'session-a' } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')

    await wrapper.setProps({ generation: 1 })

    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    wrapper.unmount()
  })

  it('hands the first message to the native chat start without awaiting a response', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!
    await wrapper.get('textarea[aria-label="Message"]').setValue('hello')
    expect(chat.getAttribute('initial-message')).toBe('hello')
    expect(chat.querySelector('[slot="empty-state"]')).toBeNull()
    expect(chat.getAttribute('start-token')).toBe('')
    expect(wrapper.emitted('startChat')).toBeUndefined()

    chat.dispatchEvent(new CustomEvent('session-started', { detail: { sessionId: 'session-x' } }))
    await flushPromises()
    expect(wrapper.emitted('sessionStarted')).toEqual([['session-x']])
    expect(ws.sendWithResponse).not.toHaveBeenCalled()
    expect(ws.send).not.toHaveBeenCalled()
    expect(chat.getAttribute('initial-message')).toBe('')
    wrapper.unmount()
  })

  it('reads the started session from a plain string or a snake-case detail, and ignores an empty one', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0, sessionId: 'session-a' } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!

    chat.dispatchEvent(new CustomEvent('session-started', { detail: 'session-str' }))
    chat.dispatchEvent(new CustomEvent('session-started', { detail: { session_id: 'session-snake' } }))
    chat.dispatchEvent(new CustomEvent('session-started', { detail: { sessionId: '' } }))
    chat.dispatchEvent(new CustomEvent('session-started', { detail: null }))

    expect(wrapper.emitted('sessionStarted')).toEqual([['session-str'], ['session-snake']])
    wrapper.unmount()
  })

  it('clears the initial draft when selection or a token start supersedes it', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!
    await wrapper.get('textarea[aria-label="Message"]').setValue('old draft')
    await wrapper.setProps({ sessionId: 'existing' })
    expect(chat.getAttribute('initial-message')).toBe('')
    expect(wrapper.find('textarea[aria-label="Message"]').exists()).toBe(false)
    await wrapper.setProps({ sessionId: '', generation: 1 })
    expect(wrapper.get<HTMLTextAreaElement>('textarea[aria-label="Message"]').element.value).toBe('')
    await wrapper.get('textarea[aria-label="Message"]').setValue('another draft')
    await wrapper.setProps({ startToken: 'agent-token', generation: 2 })
    expect(chat.getAttribute('initial-message')).toBe('')
    expect(chat.getAttribute('start-token')).toBe('agent-token')
    expect(ws.send).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('resets the initial draft on repeated New Chat and retains it after a start error', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!
    await wrapper.get('textarea[aria-label="Message"]').setValue('retry draft')
    chat.dispatchEvent(new CustomEvent('error', { detail: { message: 'Start rejected' } }))
    await flushPromises()
    expect(chat.getAttribute('initial-message')).toBe('retry draft')
    expect(wrapper.get('[role="alert"]').text()).toContain('Start rejected')
    await wrapper.setProps({ generation: 1 })
    expect(wrapper.find('textarea[aria-label="Message"]').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').text()).toContain('Loading chat')
    await flushPromises()
    expect(wrapper.get<HTMLTextAreaElement>('textarea[aria-label="Message"]').element.value).toBe('')
    expect(wrapper.element.querySelector('wippy-chat')?.getAttribute('initial-message')).toBe('')
    expect(ws.send).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('always applies the Sessions appearance and gates the composer until the saved session metadata renders', async () => {
    const wrapper = mount(ChatPanel, {
      props: { generation: 0, sessionId: 'saved-session' },
    })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!
    expect(chat.getAttribute('hide-header')).toBeNull()
    expect(chat.getAttribute('custom-css')).toContain('[part="meta"]:empty')
    expect(chat.getAttribute('custom-css')).toMatch(/\[part="composer"\]\s*\{\s*visibility: hidden;/)
    expect(chat.getAttribute('session-id')).toBe('saved-session')
    // A saved session shows its agent and model row above the composer.
    expect(chat.getAttribute('meta-placement')).toBe('before-composer')
    expect(ws.send).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('keeps the blank chat free of the meta placement and still carries the appearance', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!

    expect(chat.hasAttribute('meta-placement')).toBe(false)
    expect(chat.getAttribute('custom-css')).toContain('[part="meta"]:empty')

    await wrapper.setProps({ sessionId: 'session-a' })
    expect(chat.getAttribute('meta-placement')).toBe('before-composer')
    await wrapper.setProps({ sessionId: '', generation: 1 })
    expect(wrapper.element.querySelector('wippy-chat')?.hasAttribute('meta-placement')).toBe(false)
    wrapper.unmount()
  })

  it('shows the blank-chat start screen only without a session or a start token', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()
    expect(wrapper.find('.chat-panel__body--blank').exists()).toBe(true)

    await wrapper.setProps({ startToken: 'agent-token', generation: 1 })
    expect(wrapper.find('.chat-panel__body--blank').exists()).toBe(false)
    expect(wrapper.find('textarea[aria-label="Message"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('reports a runtime error without unmounting the conversation', async () => {
    // The chat emits `error` for anything that goes wrong while it runs. Taking
    // the chat away over one loses the transcript the reader was in.
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()

    const chat = wrapper.element.querySelector('wippy-chat')
    chat!.dispatchEvent(new CustomEvent('error', { detail: { message: 'Could not send' } }))
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toContain('Could not send')
    // Still the same element: not remounted, not replaced.
    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    expect(wrapper.find('.chat-panel__failure').exists()).toBe(false)
    expect(wrapper.emitted('error')).toHaveLength(1)

    await wrapper.get('[role="alert"] button').trigger('click')
    expect(wrapper.find('.chat-panel__notice').exists()).toBe(false)
    expect(wrapper.element.querySelector('wippy-chat')).toBe(chat)
    wrapper.unmount()
  })

  it('fails visibly when the chat tag is unavailable and retries it', async () => {
    vi.mocked(waitForCustomElement).mockRejectedValueOnce(new Error('Missing wippy-chat'))
    const wrapper = mount(ChatPanel, { props: { generation: 0 } })
    await flushPromises()

    expect(vi.mocked(waitForCustomElement).mock.calls.map(([name]) => name)).toEqual(['wippy-chat'])
    expect(wrapper.get('[role="alert"]').text()).toContain('Missing wippy-chat')
    expect(wrapper.emitted('error')).toHaveLength(1)
    expect(wrapper.element.querySelector('wippy-chat')).toBeNull()

    await wrapper.get('[role="alert"] button').trigger('click')
    await flushPromises()

    expect(vi.mocked(waitForCustomElement).mock.calls.map(([name]) => name))
      .toEqual(['wippy-chat', 'wippy-chat', 'kickside-chat-empty-state'])
    expect(wrapper.element.querySelector('wippy-chat')).not.toBeNull()
    expect(wrapper.find('.chat-panel__failure').exists()).toBe(false)
    wrapper.unmount()
  })

  it('stops listening to the chat once unmounted', async () => {
    const wrapper = mount(ChatPanel, { props: { generation: 0, sessionId: 'session-a' } })
    await flushPromises()
    const chat = wrapper.element.querySelector('wippy-chat')!
    wrapper.unmount()

    chat.dispatchEvent(new CustomEvent('session-started', { detail: { sessionId: 'late' } }))
    chat.dispatchEvent(new CustomEvent('error', { detail: { message: 'late' } }))

    expect(wrapper.emitted('sessionStarted')).toBeUndefined()
    expect(wrapper.emitted('error')).toBeUndefined()
  })
})
