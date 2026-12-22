// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { isKicksideChatOpenDetail, useChatController } from './useChatController'

// The controller drives the inline chat on /sessions only. Anywhere else the
// chat is the host's `chat` panel and the host-side chat coordinator decides.
describe('useChatController', () => {
  it('switches between existing sessions and fresh starts', () => {
    const chat = useChatController()
    chat.openSession('session-1')
    expect(chat.sessionId.value).toBe('session-1')
    expect(chat.startToken.value).toBe('')

    chat.startChat('agent:one')
    expect(chat.sessionId.value).toBe('')
    expect(chat.startToken.value).toBe('agent:one')
    expect(chat.generation.value).toBe(1)

    chat.newChat()
    expect(chat.sessionId.value).toBe('')
    expect(chat.startToken.value).toBe('')
    expect(chat.generation.value).toBe(2)
  })

  it('accepts only the two app-owned intent shapes', () => {
    expect(isKicksideChatOpenDetail({ kind: 'session', sessionId: 's1' })).toBe(true)
    expect(isKicksideChatOpenDetail({ kind: 'start', startToken: 'a1' })).toBe(true)
    expect(isKicksideChatOpenDetail({ kind: 'session', sessionId: '' })).toBe(false)
    expect(isKicksideChatOpenDetail({ kind: 'start', startToken: '' })).toBe(false)
    expect(isKicksideChatOpenDetail({ kind: 'start', sessionId: 's1' })).toBe(false)
    expect(isKicksideChatOpenDetail({ kind: 'other' })).toBe(false)
    expect(isKicksideChatOpenDetail(null)).toBe(false)
    expect(isKicksideChatOpenDetail('session')).toBe(false)
  })

  it('records a started session and clears the start token', () => {
    const chat = useChatController()
    chat.startChat('agent:one')
    chat.recordStarted('session-9')

    expect(chat.sessionId.value).toBe('session-9')
    expect(chat.startToken.value).toBe('')
    // Recording is not a new chat: the panel keeps its element.
    expect(chat.generation.value).toBe(1)
  })

  it('opening a session discards a pending start token', () => {
    const chat = useChatController()
    chat.startChat('agent:one')
    chat.openSession('session-2')

    expect(chat.sessionId.value).toBe('session-2')
    expect(chat.startToken.value).toBe('')
  })

  it('exposes read-only state', () => {
    const chat = useChatController()
    ;(chat.sessionId as { value: string }).value = 'tampered'

    expect(chat.sessionId.value).toBe('')
  })
})
