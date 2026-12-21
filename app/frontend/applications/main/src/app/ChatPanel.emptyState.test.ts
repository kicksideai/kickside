// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ChatPanel from './ChatPanel.vue'

vi.mock('@widgets/chatDraftComposer', () => ({
  bindChatDraftComposer: () => ({ dispose: () => undefined, sync: () => undefined }),
}))

const EMPTY_STATE = 'kickside-chat-empty-state'

class HostChat extends HTMLElement {}

beforeAll(() => {
  customElements.define('wippy-chat', HostChat)
})

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function defineEmptyState() {
  customElements.define(EMPTY_STATE, class extends HTMLElement {
    static wippyConfig = { propsSchema: { properties: { surface: {} } } }
  })
}

async function mountBlankChat() {
  wrapper = mount(ChatPanel, { props: { generation: 0 }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

// The host chat draws its own agent picker and the inline start draws its own
// message box. The configured start screen replaces both, so neither may be
// offered while that screen is still loading.
it('holds the chat behind a loading status until the configured start screen is defined', async () => {
  const panel = await mountBlankChat()
  expect(panel.find('[role="status"]').text()).toContain('Loading chat')
  expect(panel.find('.kx-chat-empty').exists()).toBe(false)
})

it('attaches the configured start screen and drops the loading status once it is defined', async () => {
  const panel = await mountBlankChat()
  defineEmptyState()
  await flushPromises()
  expect(panel.find('wippy-chat').element.querySelector(EMPTY_STATE)).not.toBeNull()
  expect(panel.find('[role="status"]').exists()).toBe(false)
  expect(panel.find('.kx-chat-empty').exists()).toBe(false)
})
