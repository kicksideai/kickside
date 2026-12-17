// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { loadChatAppearance } from '@widgets/chatAppearance'
import PrimeVue from 'primevue/config'
import ChatAppearance from './ChatAppearance.vue'

vi.mock('@widgets/chatIntroMarkdown', () => ({ followChatIntroLink: vi.fn(), renderChatIntro: () => '' }))
vi.mock('@wippy-fe/proxy', () => ({ host: { navigate: vi.fn() } }))

const render = (chatEntryHidden: boolean) => mount(ChatAppearance, {
  props: { modelValue: loadChatAppearance(), chatEntryHidden },
  global: { plugins: [PrimeVue] },
})

describe('ChatAppearance navigation', () => {
  it('shows Placement only while the Chat entry is hidden, and says why', () => {
    const hidden = render(true)
    expect(hidden.find('#chat-placement-label').exists()).toBe(true)
    expect(hidden.text()).toContain('The Chat entry is hidden, so New chat has a row of its own.')
    const shown = render(false)
    expect(shown.find('#chat-placement-label').exists()).toBe(false)
    expect(shown.text()).toContain('New chat is the + on the Chat entry.')
  })
})
