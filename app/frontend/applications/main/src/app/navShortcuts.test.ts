// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { navShortcut } from './navShortcuts'

const key = (init: KeyboardEventInit) => new KeyboardEvent('keydown', { cancelable: true, ...init })

describe('navShortcut', () => {
  it('starts a chat on Ctrl or Cmd with Shift and O', () => {
    expect(navShortcut(key({ key: 'O', ctrlKey: true, shiftKey: true }))).toBe('new-chat')
    expect(navShortcut(key({ key: 'o', metaKey: true, shiftKey: true }))).toBe('new-chat')
  })

  it('toggles the menu on Ctrl or Cmd with B', () => {
    expect(navShortcut(key({ key: 'b', ctrlKey: true }))).toBe('toggle-rail')
    expect(navShortcut(key({ key: 'B', metaKey: true }))).toBe('toggle-rail')
    expect(navShortcut(key({ key: 'b', ctrlKey: true, shiftKey: true }))).toBeNull()
    expect(navShortcut(key({ key: 'b' }))).toBeNull()
  })

  it('leaves Ctrl+B to a rich text editor', () => {
    const editor = document.createElement('div')
    Object.defineProperty(editor, 'isContentEditable', { value: true })
    document.body.append(editor)
    const event = key({ key: 'b', ctrlKey: true, bubbles: true })
    let result: ReturnType<typeof navShortcut> = 'toggle-rail'
    editor.addEventListener('keydown', () => { result = navShortcut(event) })
    editor.dispatchEvent(event)
    expect(result).toBeNull()
    editor.remove()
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
