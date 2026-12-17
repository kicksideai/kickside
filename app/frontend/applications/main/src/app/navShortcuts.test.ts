// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { navShortcut } from './navShortcuts'

const key = (init: KeyboardEventInit) => new KeyboardEvent('keydown', { cancelable: true, ...init })

describe('navShortcut', () => {
  it('starts a chat on Ctrl or Cmd with Shift and O', () => {
    expect(navShortcut(key({ key: 'O', ctrlKey: true, shiftKey: true }))).toBe('new-chat')
    expect(navShortcut(key({ key: 'o', metaKey: true, shiftKey: true }))).toBe('new-chat')
  })

  it('ignores other combinations and keys another handler used', () => {
    expect(navShortcut(key({ key: 'o', ctrlKey: true }))).toBeNull()
    expect(navShortcut(key({ key: 'o', shiftKey: true }))).toBeNull()
    expect(navShortcut(key({ key: 'o', ctrlKey: true, shiftKey: true, altKey: true }))).toBeNull()
    const used = key({ key: 'o', ctrlKey: true, shiftKey: true })
    used.preventDefault()
    expect(navShortcut(used)).toBeNull()
  })
})
