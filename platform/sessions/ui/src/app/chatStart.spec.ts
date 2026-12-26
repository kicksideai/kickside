// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  CONNECTION_LOST_MESSAGE,
  ConnectionLostError,
  SURFACE_READY_TIMEOUT_MS,
  SURFACE_SETTLE_MS,
  WELCOME_WAIT_MS,
  exchangeStartToken,
  watchApprovalSurface,
} from './chatStart'

const mocks = vi.hoisted(() => ({
  sendWithResponse: vi.fn(),
  listeners: new Map<string, (payload?: unknown) => void>(),
}))

vi.mock('@wippy-fe/proxy', () => ({
  on: (topic: string, handler: (payload?: unknown) => void) => {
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

describe('waiting for the Host approval surface', () => {
  it('resolves immediately once both startup command responses succeed', async () => {
    const surface = watchApprovalSurface('s-1')
    const waiting = surface.wait()
    let resolved = false
    void waiting.then(() => { resolved = true })

    mocks.listeners.get('session:s-1')?.({ topic: 'session:s-1', data: { type: 'command_response', success: true } })
    await Promise.resolve()
    expect(resolved).toBe(false)

    mocks.listeners.get('session:s-1')?.({ topic: 'session:s-1', data: { type: 'command_response', success: true } })
    await waiting
    expect(resolved).toBe(true)
    expect(mocks.listeners.size).toBe(0)
  })

  it('resolves after the settle window when only one command response arrives', async () => {
    const surface = watchApprovalSurface('s-2')
    const waiting = surface.wait()
    let resolved = false
    void waiting.then(() => { resolved = true })

    mocks.listeners.get('session:s-2')?.({ topic: 'session:s-2', data: { type: 'command_response', success: true } })
    await vi.advanceTimersByTimeAsync(SURFACE_SETTLE_MS - 1)
    expect(resolved).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    await waiting
    expect(resolved).toBe(true)
    expect(mocks.listeners.size).toBe(0)
  })

  it('ignores non-command-response and failed responses until timeout', async () => {
    const surface = watchApprovalSurface('s-3')
    const waiting = surface.wait()
    let resolved = false
    void waiting.then(() => { resolved = true })

    mocks.listeners.get('session:s-3')?.({ topic: 'session:s-3', data: { type: 'session_update' } })
    mocks.listeners.get('session:s-3')?.({ topic: 'session:s-3', data: { type: 'command_response', success: false } })
    await vi.advanceTimersByTimeAsync(SURFACE_READY_TIMEOUT_MS - 1)
    expect(resolved).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    await waiting
    expect(resolved).toBe(true)
    expect(mocks.listeners.size).toBe(0)
  })

  it('unsubscribes and resolves when aborted', async () => {
    const controller = new AbortController()
    const surface = watchApprovalSurface('s-4', controller.signal)
    const waiting = surface.wait()
    controller.abort()
    await waiting
    expect(mocks.listeners.size).toBe(0)
  })

  it('unsubscribes, clears timers, and resolves when cancel() is called', async () => {
    const surface = watchApprovalSurface('s-5')
    const waiting = surface.wait()
    expect(mocks.listeners.size).toBe(1)

    surface.cancel()
    await waiting
    expect(mocks.listeners.size).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })
})
