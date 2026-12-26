// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { on, ws } from '@wippy-fe/proxy'

export const CHAT_START_COORDINATOR = '@COORDINATOR/chat'
export const CHAT_START_REQUEST = 'kickside:chat-start-request'
export const CHAT_START_RESULT = 'kickside:chat-start-result'
export const CHAT_START_STATE = 'kickside:chat-start'
export const CHAT_START_PROBE = 'kickside:chat-start-probe'

export const WELCOME_WAIT_MS = 15_000
export const SURFACE_READY_TIMEOUT_MS = 1_500
export const SURFACE_SETTLE_MS = 150
export const CONNECTION_LOST_MESSAGE = 'The connection to KickSide was lost. Reload the page to continue.'

/** The Host socket is down and did not come back while a start was waiting for it. */
export class ConnectionLostError extends Error {
  constructor() {
    super(CONNECTION_LOST_MESSAGE)
    this.name = 'ConnectionLostError'
  }
}

function waitForWelcome(signal: AbortSignal) {
  signal.throwIfAborted()
  return new Promise<void>((resolve, reject) => {
    const off = on('welcome', () => {
      finish()
      resolve()
    })
    const timer = setTimeout(() => {
      finish()
      const lost = new ConnectionLostError()
      console.error('[chat start] the Host socket did not announce itself within ' + WELCOME_WAIT_MS + ' ms', lost)
      reject(lost)
    }, WELCOME_WAIT_MS)
    function finish() {
      clearTimeout(timer)
      off()
      signal.removeEventListener('abort', abort)
    }
    function abort() {
      finish()
      reject(signal.reason)
    }
    signal.addEventListener('abort', abort, { once: true })
  })
}

/** Exchange a reserved host intent in the Host's authenticated WebSocket. */
export async function exchangeStartToken(token: string, signal: AbortSignal): Promise<string> {
  const command = { type: 'session_open', start_token: token } as const
  const response = await ws.sendWithResponse(command).catch(async error => {
    // This transport error occurs before the command is sent. A lost reply
    // can follow a successful send, so only a disconnected send can be retried.
    if (!(error instanceof Error) || error.message !== 'WebSocket is not connected') throw error
    await waitForWelcome(signal)
    signal.throwIfAborted()
    return ws.sendWithResponse(command)
  })
  if (response.topic === 'session.opened' && response.data.session_id) return response.data.session_id
  throw new Error('The start request did not return a chat session')
}

export function closeStartedSession(sessionId: string) {
  ws.send({ type: 'session_close', session_id: sessionId })
}

/**
 * Watch for the Host chat's startup handshakes (`attention_availability` and
 * `tool_approval_surface`) after mounting a session so the first message is
 * sent only once the server knows an approval surface is live on this socket.
 */
export function watchApprovalSurface(sessionId: string, signal?: AbortSignal): {
  wait: () => Promise<void>
  cancel: () => void
} {
  let settled = false
  let responses = 0
  let resolveWait!: () => void
  let hardTimer: ReturnType<typeof setTimeout> | undefined
  let settleTimer: ReturnType<typeof setTimeout> | undefined
  let off: (() => void) | undefined

  const finish = () => {
    if (settled) return
    settled = true
    if (hardTimer !== undefined) clearTimeout(hardTimer)
    if (settleTimer !== undefined) clearTimeout(settleTimer)
    off?.()
    signal?.removeEventListener('abort', finish)
    resolveWait()
  }

  const promise = new Promise<void>((resolve) => {
    resolveWait = resolve
  })

  if (signal?.aborted) {
    finish()
    return { wait: () => promise, cancel: finish }
  }

  off = on('session:' + sessionId, (message: unknown) => {
    if (!message || typeof message !== 'object') return
    const data = (message as { data?: unknown }).data
    if (!data || typeof data !== 'object') return
    const payload = data as { type?: unknown; success?: unknown }
    if (payload.type !== 'command_response' || payload.success !== true) return
    responses += 1
    if (responses >= 2) {
      finish()
      return
    }
    if (settleTimer === undefined) {
      settleTimer = setTimeout(finish, SURFACE_SETTLE_MS)
    }
  })
  signal?.addEventListener('abort', finish, { once: true })

  return {
    wait: () => {
      if (!settled && hardTimer === undefined) {
        hardTimer = setTimeout(finish, SURFACE_READY_TIMEOUT_MS)
      }
      return promise
    },
    cancel: finish,
  }
}

export async function sendFirstMessage(sessionId: string, message: string): Promise<'sent' | 'rejected' | 'unconfirmed'> {
  try {
    const response = await ws.sendWithResponse({
      type: 'session_message',
      session_id: sessionId,
      data: { text: message },
    })
    const data = response.data
    const kind = data && 'type' in data ? data.type : undefined
    if (response.topic.startsWith('session:' + sessionId + ':message:') && kind === 'received') return 'sent'
    if (response.topic === 'error' || kind === 'error') return 'rejected'
    if (data && kind === 'command_response' && 'success' in data && data.success === false) return 'rejected'
  } catch {
    // A lost reply can follow a committed message. Never send it again here.
  }
  return 'unconfirmed'
}
