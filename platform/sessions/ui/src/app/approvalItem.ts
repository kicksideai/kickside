// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// A tool approval Inbox item as the person reads it: the request (from the
// item metadata kickside.sessions:approval_inbox writes), the time left to
// answer, and after a decision or the end of the wait, its outcome.

export interface ApprovalRequest {
  sessionId: string
  tool: string
  sentence: string
  agent: string
  conversation: string
  note: string
  values: ApprovalValue[]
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

function label(name: string, given: string): string {
  if (given && given !== name) return given
  const words = name.replace(/[_-]+/g, ' ').trim()
  return words ? words[0].toUpperCase() + words.slice(1) : name
}

function plain(value: unknown): string {
  if (value === undefined || value === null || value === '') return 'None'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return String(value)
}

const isLong = (value: string) => value.length > LONG_TEXT || value.includes('\n')

// Nested values read as indented lines; a string keeps its own text, line breaks included.
function outline(value: unknown, indent = ''): string {
  if (value === null || typeof value !== 'object') return indent + plain(value).replaceAll('\n', `\n${indent}`)
  const members = Array.isArray(value)
    ? value.map((member, index) => [`${index + 1}`, member] as const)
    : Object.entries(value)
  if (!members.length) return `${indent}None`
  return members.map(([key, member]) => {
    const nested = member !== null && typeof member === 'object'
    if (nested || (typeof member === 'string' && member.includes('\n'))) return `${indent}${key}:\n${outline(member, `${indent}  `)}`
    return `${indent}${key}: ${plain(member)}`
  }).join('\n')
}

function readValue(entry: unknown, index: number): ApprovalValue {
  const { name, label: given, value } = record(entry)
  const base = { key: `${index}:${text(name)}`, label: label(text(name), text(given)) }
  const members = Array.isArray(value) ? value : [value]
  const lines = members.length ? members.map(plain) : ['None']
  if (members.some(member => member !== null && typeof member === 'object') || lines.some(isLong)) {
    return { ...base, lines: [], text: outline(value) }
  }
  return { ...base, lines, text: '' }
}

export function readRequest(meta: Record<string, unknown>): ApprovalRequest {
  const expires = Date.parse(text(meta.expires_at))
  return {
    sessionId: text(meta.session_id),
    tool: text(meta.tool) || 'a tool',
    sentence: text(meta.summary),
    agent: text(meta.agent),
    conversation: text(meta.conversation),
    note: text(meta.note),
    values: Array.isArray(meta.arguments) ? meta.arguments.map(readValue) : [],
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
