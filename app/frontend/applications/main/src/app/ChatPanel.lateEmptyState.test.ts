// @vitest-environment happy-dom
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ChatPanel from './ChatPanel.vue'

vi.mock('@widgets/chatDraftComposer', () => ({
  bindChatDraftComposer: () => ({ dispose: () => undefined, sync: () => undefined }),
}))

const EMPTY_STATE = 'kickside-chat-empty-state'

beforeAll(() => {
  customElements.define('wippy-chat', class extends HTMLElement {})
})

afterEach(() => { vi.useRealTimers() })

it('replaces the inline start with a configured start screen that loads late, and keeps a message being written', async () => {
  vi.useFakeTimers()
  const untouched = mount(ChatPanel, { props: { generation: 0 }, attachTo: document.body })
  const writing = mount(ChatPanel, { props: { generation: 0 }, attachTo: document.body })
  await vi.advanceTimersByTimeAsync(5000)
  await flushPromises()
  expect(untouched.find('.kx-chat-empty').exists()).toBe(true)
  await writing.get('textarea').setValue('Plan my week')

  customElements.define(EMPTY_STATE, class extends HTMLElement {
    static wippyConfig = { propsSchema: { properties: { surface: {} } } }
  })
  await flushPromises()

  expect(untouched.find('.kx-chat-empty').exists()).toBe(false)
  expect(untouched.find('wippy-chat').element.querySelector(EMPTY_STATE)).not.toBeNull()
  expect(writing.get<HTMLTextAreaElement>('textarea').element.value).toBe('Plan my week')
  expect(writing.find('wippy-chat').element.querySelector(EMPTY_STATE)).toBeNull()
  untouched.unmount()
  writing.unmount()
})
