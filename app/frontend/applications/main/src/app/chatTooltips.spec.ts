// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/** @vitest-environment happy-dom */
import { describe, expect, it } from 'vitest'
import { bindChatTooltips } from './chatTooltips'
import { CHAT_APPEARANCE_CSS } from './chatAppearance'

describe('chatTooltips & chatAppearance long-name handling', () => {
  it('sets full-text title tooltips on meta chips, system header, and agent menu entries', async () => {
    const host = document.createElement('div')
    const shadow = host.attachShadow({ mode: 'open' })
    const longModel = 'Northwind Reasoning Pro, extended context, preview tier 2026'
    const longAgent = 'AQA Quarterly supplier contract renewals and compliance review helper 1234567890'
    shadow.innerHTML = `
      <div class="chat-message__system-content flex justify-center"> ${longAgent} </div>
      <div class="chat-meta-list">
        <div class="chat-meta-list__item chat-meta-list__model flex">${longModel}</div>
        <div class="chat-meta-list__item chat-meta-list__agent flex">${longAgent}</div>
      </div>
    `
    const binding = bindChatTooltips(shadow)
    try {
      expect(shadow.querySelector('.chat-meta-list__model')?.getAttribute('title')).toBe(longModel)
      expect(shadow.querySelector('.chat-meta-list__agent')?.getAttribute('title')).toBe(longAgent)
      expect(shadow.querySelector('.chat-message__system-content')?.getAttribute('title')).toBe(longAgent)

      // Dynamically opened agent menu also receives tooltips via MutationObserver.
      const menu = document.createElement('div')
      menu.className = 'agent-menu'
      menu.innerHTML = `
        <a class="p-menu-item-link block">
          <div class="flex items-center"><span>${longAgent}</span></div>
          <div class="text-sm text-surface-400">Reviews supplier contracts</div>
        </a>
      `
      shadow.appendChild(menu)
      await Promise.resolve()
      await Promise.resolve()

      expect(menu.querySelector('.flex > span')?.getAttribute('title')).toBe(longAgent)
      expect(menu.querySelector('.text-surface-400')?.getAttribute('title')).toBe('Reviews supplier contracts')
    } finally {
      binding.dispose()
    }
  })

  it('truncates long names onto one line and fixes agent menu description contrast in CSS', () => {
    expect(CHAT_APPEARANCE_CSS).toContain('.chat-meta-list__item')
    expect(CHAT_APPEARANCE_CSS).toContain('text-overflow: ellipsis;')
    expect(CHAT_APPEARANCE_CSS).toContain('.chat-message__system-content')
    expect(CHAT_APPEARANCE_CSS).toContain('.agent-menu .p-menu-item-link > .flex > span')
    expect(CHAT_APPEARANCE_CSS).toContain('.agent-menu .p-menu-item-link > .text-surface-400')
  })
})
