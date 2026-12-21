// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { hasChatAgent, offersChatTab } from './chatTabOffer'

describe('chat edge tab offer', () => {
  it('is offered off Sessions to a person with an agent', () => {
    expect(offersChatTab('/inbox', true)).toBe(true)
    expect(offersChatTab('/setup/continue', true)).toBe(true)
  })

  it('is withheld from a person without an agent on every page', () => {
    expect(offersChatTab('/inbox', false)).toBe(false)
    expect(offersChatTab('/setup/continue', false)).toBe(false)
  })

  it('is withheld on Sessions, which holds its own chat', () => {
    expect(offersChatTab('/sessions', true)).toBe(false)
    expect(offersChatTab('/sessions/abc', true)).toBe(false)
  })

  it('reads whether the person has an agent from the chat agent list', async () => {
    const none = vi.fn().mockResolvedValue({ groups: [] })
    const some = vi.fn().mockResolvedValue({ groups: [{ title: '', agents: [{ name: 'a', title: 'A', start_token: 't' }] }] })
    expect(await hasChatAgent(none)).toBe(false)
    expect(await hasChatAgent(some)).toBe(true)
  })
})
