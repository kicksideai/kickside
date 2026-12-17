// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ChatPanel from './ChatPanel.vue'

vi.mock('@widgets/chatDraftComposer', () => ({
  bindChatDraftComposer: () => ({ dispose: () => undefined, sync: () => undefined }),
}))

beforeAll(() => {
  customElements.define('wippy-chat', class extends HTMLElement {})
  // The released Sessions module supplies a drawer-only start screen without a surface.
  customElements.define('kickside-chat-empty-state', class extends HTMLElement {
    static wippyConfig = { propsSchema: { properties: {} } }
  })
})

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => wrapper?.unmount())

it('shows the inline start when the defined start screen cannot serve this page', async () => {
  wrapper = mount(ChatPanel, { props: { generation: 0 }, attachTo: document.body })
  await flushPromises()
  expect(wrapper.find('.kx-chat-empty').exists()).toBe(true)
  expect(wrapper.find('[role="status"]').exists()).toBe(false)
})
