// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

export type NavShortcut = 'new-chat'

// Ctrl or Cmd with Shift and O starts a conversation. A key press another
// handler already used is left alone.
export function navShortcut(event: KeyboardEvent): NavShortcut | null {
  if (event.defaultPrevented || event.altKey || event.isComposing) return null
  if (!(event.ctrlKey || event.metaKey) || !event.shiftKey) return null
  return event.key.toLowerCase() === 'o' ? 'new-chat' : null
}
