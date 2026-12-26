// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Ensures truncated labels inside `<wippy-chat>`'s shadow root carry their full
 * text as a native tooltip (`title`) so long agent and model names remain
 * readable on hover without mutating Vue-managed text nodes.
 */
const TOOLTIP_SELECTORS = [
  '.chat-meta-list__item',
  '.chat-message__system-content',
  '.agent-menu .p-menu-item-link > .flex > span',
  '.agent-menu .p-menu-item-link > .text-surface-400',
  '.model-menu .p-menu-item-link > .flex > span',
  '.model-menu .p-menu-item-label',
  '.model-menu .p-menu-item-link > .text-surface-400',
].join(', ')

function syncTooltips(root: ParentNode) {
  for (const el of root.querySelectorAll<HTMLElement>(TOOLTIP_SELECTORS)) {
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (!text) continue
    if (el.getAttribute('title') !== text) el.setAttribute('title', text)
  }
}

export function bindChatTooltips(root: ShadowRoot): { sync: () => void; dispose: () => void } {
  let scheduled = false
  const run = () => {
    scheduled = false
    syncTooltips(root)
  }
  const schedule = () => {
    if (scheduled) return
    scheduled = true
    queueMicrotask(run)
  }
  syncTooltips(root)
  const observer = new MutationObserver(schedule)
  observer.observe(root, { childList: true, subtree: true, characterData: true })
  return {
    sync: () => syncTooltips(root),
    dispose: () => observer.disconnect(),
  }
}
