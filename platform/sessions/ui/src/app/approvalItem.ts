// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// A tool approval Inbox item as the person reads it: the request (from the
// item metadata kickside.sessions:approval_inbox writes), the time left to
// answer, and after a decision or the end of the wait, its outcome.

export interface ApprovalRequest {
  sessionId: string
  approvalId: string
  tool: string
  sentence: string
  agent: string
  conversation: string
  note: string
  expiresAt: number | null
}

/** One argument of the call: short values on lines, a long or structured one as a text to scroll. */
export interface ApprovalValue {
  key: string
  label: string
  lines: string[]
  text: string
}

export interface ApprovalOutcome {
  tone: 'success' | 'danger' | 'muted'
  icon: string
  title: string
  detail: string
}

export interface TimeLeft {
  label: string
  fraction: number
  urgent: boolean
  over: boolean
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

export function parseMeta(raw: string | undefined): Record<string, unknown> {
  if (!raw) return {}
  try {
    return record(JSON.parse(raw))
  } catch {
    return {}
  }
}

const LONG_TEXT = 160

// Invisible characters show as their code, so a value cannot hide or reorder text.
function visible(value: string): string {
  return value.replaceAll('\r\n', '\n').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/gu,
    char => (char === '\n' || char === '\t' ? char : `\\u{${char.codePointAt(0)!.toString(16)}}`))
}

function plain(value: unknown): string {
  if (value === undefined || value === null || value === '') return 'None'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return visible(String(value))
}

const isLong = (value: string) => value.length > LONG_TEXT || value.includes('\n')

// Nested values read as indented lines; a string keeps its own text, line breaks included.
function outline(value: unknown, indent = ''): string {
  if (value === null || typeof value !== 'object') return indent + plain(value).replaceAll('\n', `\n${indent}`)
  const members = Array.isArray(value)
    ? value.map((member, index) => [`${index + 1}`, member] as const)
    : Object.entries(value).map(([key, member]) => [visible(key), member] as const)
  if (!members.length) return `${indent}None`
  return members.map(([key, member]) => {
    const nested = member !== null && typeof member === 'object'
    if (nested || (typeof member === 'string' && member.includes('\n'))) return `${indent}${key}:\n${outline(member, `${indent}  `)}`
    return `${indent}${key}: ${plain(member)}`
  }).join('\n')
}

function readValue(name: string, given: string, value: unknown): ApprovalValue {
  const base = { key: name, label: visible(given || name) }
  const members = Array.isArray(value) ? value : [value]
  const lines = members.length ? members.map(plain) : ['None']
  if (members.some(member => member !== null && typeof member === 'object') || lines.some(isLong)) {
    return { ...base, lines: [], text: outline(value) }
  }
  return { ...base, lines, text: '' }
}

// Numbers become their own digits: JSON.parse rounds an id above 2^53.
function parseExact(json: string): unknown {
  return JSON.parse(json.replace(/"(?:[^"\\]|\\.)*"|-?\d[\d.eE+-]*/g, token => (token.startsWith('"') ? token : `"${token}"`)))
}

/**
 * Every value of the call that `approvalId` asks for, in full, from the
 * conversation's messages: the arguments `labels` names first, in its order.
 * null when the messages do not hold them.
 */
export function readValues(messages: readonly { data?: unknown, metadata?: unknown }[], approvalId: string, labels: unknown): ApprovalValue[] | null {
  const row = messages.find(message => record(record(message.metadata).approval).approval_id === approvalId)
  if (!row || typeof row.data !== 'string') return null
  let parsed: unknown
  try {
    parsed = parseExact(row.data)
  } catch {
    return null
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return [readValue('arguments', '', parsed)]
  const args = new Map(Object.entries(parsed))
  const named = new Map((Array.isArray(labels) ? labels : []).map(entry => [text(record(entry).name), text(record(entry).label)]))
  const names = new Set([...[...named.keys()].filter(name => args.has(name)), ...args.keys()])
  return [...names].map(name => readValue(name, named.get(name) ?? '', args.get(name)))
}

export function readRequest(meta: Record<string, unknown>): ApprovalRequest {
  const expires = Date.parse(text(meta.expires_at))
  return {
    sessionId: text(meta.session_id),
    approvalId: text(meta.approval_id),
    tool: text(meta.tool) || 'a tool',
    sentence: text(meta.summary),
    agent: text(meta.agent),
    conversation: text(meta.conversation),
    note: text(meta.note),
    expiresAt: Number.isFinite(expires) ? expires : null,
  }
}

const MINUTE = 60_000
const URGENT_MS = 2 * MINUTE

/** The time left until `expiresAt`, measured from `now`, over the wait that began at `startedAt` (all ms). */
export function timeLeft(expiresAt: number, startedAt: number | null, now: number): TimeLeft {
  const left = expiresAt - now
  const total = startedAt !== null && expiresAt > startedAt ? expiresAt - startedAt : null
  const fraction = total === null ? (left > 0 ? 1 : 0) : Math.min(1, Math.max(0, left / total))
  if (left <= 0) return { label: 'Time is up', fraction: 0, urgent: true, over: true }
  let amount: string
  if (left < MINUTE) {
    const seconds = Math.ceil(left / 1000)
    amount = seconds === 1 ? '1 second' : `${seconds} seconds`
  } else {
    const minutes = Math.ceil(left / MINUTE)
    if (minutes >= 120) amount = `${Math.round(minutes / 60)} hours`
    else amount = minutes === 1 ? '1 minute' : `${minutes} minutes`
  }
  return { label: `Answer within ${amount}`, fraction, urgent: left <= URGENT_MS, over: false }
}

const DID_NOT_RUN = 'The tool did not run.'
const CONTINUES = 'The assistant continues in the conversation.'

/**
 * The outcome of a decided or closed item, or null while it waits. `status` and
 * `action` are the Inbox item's; `outcome` is the closing note the session
 * binding wrote: { state } of a request the session settled, or { code, message }
 * of a decision the session refused. The Inbox footer shows when it ended.
 */
export function readOutcome(status: string, action: string, outcomeValue: unknown): ApprovalOutcome | null {
  if (!status || status === 'pending') return null
  const outcome = record(outcomeValue)
  const state = text(outcome.state)
  const code = text(outcome.code)
  if (state === 'not_run') {
    return { tone: 'muted', icon: 'tabler:player-stop', title: 'Approved, but not run', detail: 'The run stopped before the tool ran.' }
  }
  if (status === 'approved' || action === 'approve') {
    return { tone: 'success', icon: 'tabler:circle-check', title: 'You approved this', detail: CONTINUES }
  }
  if (status === 'rejected' || action === 'reject') {
    return { tone: 'danger', icon: 'tabler:circle-x', title: 'You rejected this', detail: DID_NOT_RUN }
  }
  switch (state) {
    case 'approved':
      return { tone: 'success', icon: 'tabler:circle-check', title: 'Approved in the chat', detail: CONTINUES }
    case 'denied':
      return { tone: 'danger', icon: 'tabler:circle-x', title: 'Rejected in the chat', detail: DID_NOT_RUN }
    case 'expired':
      return { tone: 'muted', icon: 'tabler:clock-x', title: 'Nobody answered in time', detail: `The wait ended. ${DID_NOT_RUN}` }
    case 'cancelled':
      return { tone: 'muted', icon: 'tabler:player-stop', title: 'The run was stopped', detail: `It stopped before an answer. ${DID_NOT_RUN}` }
    case 'superseded':
      return { tone: 'muted', icon: 'tabler:message-forward', title: 'A newer message took over', detail: `The conversation moved on. ${DID_NOT_RUN}` }
    case 'interrupted':
      return { tone: 'muted', icon: 'tabler:refresh-alert', title: 'The conversation restarted', detail: `The request ended with it. ${DID_NOT_RUN}` }
  }
  switch (code) {
    case 'approval_expired':
      return { tone: 'muted', icon: 'tabler:clock-x', title: 'Nobody answered in time', detail: `The wait had ended when you answered. ${DID_NOT_RUN}` }
    case 'approval_not_pending':
      return { tone: 'muted', icon: 'tabler:circle-dashed-check', title: 'Already answered', detail: 'This request was answered or ended in the conversation.' }
    case 'approval_stale':
      return { tone: 'muted', icon: 'tabler:refresh-alert', title: 'The request changed', detail: 'Open the conversation to see what the assistant asks now.' }
    case 'approval_not_found':
      return { tone: 'muted', icon: 'tabler:circle-dashed-x', title: 'This request no longer exists', detail: DID_NOT_RUN }
  }
  const message = text(outcome.message)
  return { tone: 'muted', icon: 'tabler:circle-dashed-check', title: 'Closed', detail: message || 'This request no longer waits for you.' }
}
