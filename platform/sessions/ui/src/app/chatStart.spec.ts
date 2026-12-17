// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONNECTION_LOST_MESSAGE, ConnectionLostError, WELCOME_WAIT_MS, exchangeStartToken } from './chatStart'

const mocks = vi.hoisted(() => ({
  sendWithResponse: vi.fn(),
  listeners: new Map<string, () => void>(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  on: (topic: string, handler: () => void) => {
    mocks.listeners.set(topic, handler)
    return () => mocks.listeners.delete(topic)
  },
  ws: { sendWithResponse: mocks.sendWithResponse, send: vi.fn() },
}))

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
  mocks.listeners.clear()
})

const opened = { topic: 'session.opened', data: { session_id: 'new' } }

describe('exchanging a start token', () => {
  it('retries once the host socket announces itself again', async () => {
    mocks.sendWithResponse.mockRejectedValueOnce(new Error('WebSocket is not connected')).mockResolvedValueOnce(opened)
    const result = exchangeStartToken('token', new AbortController().signal)
    await vi.advanceTimersByTimeAsync(10)
    mocks.listeners.get('welcome')?.()
    await expect(result).resolves.toBe('new')
  })

  it('reports a lost connection when the host socket does not come back', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    mocks.sendWithResponse.mockRejectedValue(new Error('WebSocket is not connected'))
    const result = exchangeStartToken('token', new AbortController().signal)
    const settled = expect(result).rejects.toBeInstanceOf(ConnectionLostError)
    await vi.advanceTimersByTimeAsync(WELCOME_WAIT_MS)
    await settled
    expect(error).toHaveBeenCalledWith(expect.stringContaining('chat start'), expect.anything())
    expect(mocks.listeners.size).toBe(0)
    expect(CONNECTION_LOST_MESSAGE).toBe('The connection to KickSide was lost. Reload the page to continue.')
  })

  it('stops waiting when the start is cancelled', async () => {
    mocks.sendWithResponse.mockRejectedValue(new Error('WebSocket is not connected'))
    const controller = new AbortController()
    const reason = new Error('cancelled')
    const result = exchangeStartToken('token', controller.signal)
    const settled = expect(result).rejects.toBe(reason)
    await vi.advanceTimersByTimeAsync(10)
    controller.abort(reason)
    await settled
  })
})
