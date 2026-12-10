// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { SessionMessage } from '../types.ts'

// Session 0.8.0 and later send `data: null` for a row whose stored data the
// reader may not see, for example a tool row stored before Session marked rows
// with their visibility. The drawer says so instead of showing an empty body.
export const HIDDEN_BODY = 'Details hidden'

export interface MessageBody {
  text: string
  hidden: boolean
}

// The message `data` is a JSON string for most kinds; extract human text where
// possible, otherwise fall back to the raw payload.
export function messageBody(m: Pick<SessionMessage, 'data'>): MessageBody {
  if (m.data === null || m.data === undefined)
    return { text: HIDDEN_BODY, hidden: true }
  if (!m.data)
    return { text: '', hidden: false }
  try {
    const parsed: unknown = JSON.parse(m.data)
    if (typeof parsed === 'string')
      return { text: parsed, hidden: false }
    if (parsed && typeof parsed === 'object') {
      const o = parsed as Record<string, unknown>
      const text = o.text ?? o.content ?? o.message
      if (typeof text === 'string')
        return { text, hidden: false }
      return { text: JSON.stringify(parsed, null, 2), hidden: false }
    }
  }
  catch { /* not JSON */ }
  return { text: m.data, hidden: false }
}
