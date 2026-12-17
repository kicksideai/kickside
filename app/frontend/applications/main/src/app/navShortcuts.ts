// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

export type NavShortcut = 'new-chat' | 'toggle-rail'

// Ctrl or Cmd with B toggles the menu width, with Shift and O starts a
// conversation. A key press another handler already used is left alone, and so
// is B inside a rich text editor, where it makes text bold.
export function navShortcut(event: KeyboardEvent): NavShortcut | null {
  if (event.defaultPrevented || event.altKey || event.isComposing) return null
  if (!(event.ctrlKey || event.metaKey)) return null
  const key = event.key.toLowerCase()
  if (key === 'o' && event.shiftKey) return 'new-chat'
  if (key !== 'b' || event.shiftKey) return null
  const origin = event.composedPath()[0]
  return origin instanceof HTMLElement && origin.isContentEditable ? null : 'toggle-rail'
}
