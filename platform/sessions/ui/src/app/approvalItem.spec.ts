// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { parseMeta, readOutcome, readRequest, timeLeft } from './approvalItem'

const META = {
  session_id: '0199aaaa-0000-7000-8000-000000000001',
  approval_id: '0199bbbb-0000-7000-8000-000000000001',
  tool: 'Send mail',
  summary: 'Send mail to ana@example.com: Invoice 42',
  agent: 'Billing agent',
  conversation: 'Quarterly invoices',
  note: 'Mail leaves the workspace and cannot be recalled.',
  expires_at: '2026-12-20T15:15:00Z',
}

describe('tool approval item request', () => {
  it('reads the sentence, the tool, who asks, the conversation, the note and the deadline', () => {
    const request = readRequest(parseMeta(JSON.stringify(META)))
    expect(request).toEqual({
      sessionId: META.session_id,
      tool: 'Send mail',
      sentence: 'Send mail to ana@example.com: Invoice 42',
      agent: 'Billing agent',
      conversation: 'Quarterly invoices',
      note: 'Mail leaves the workspace and cannot be recalled.',
      expiresAt: Date.parse('2026-12-20T15:15:00Z'),
      approvalId: META.approval_id,
    })
  })

  it('names a tool without a title plainly and leaves out what the request does not carry', () => {
    const request = readRequest(parseMeta('{"expires_at":"not a time"}'))
    expect(request.tool).toBe('a tool')
    expect(request.sentence).toBe('')
    expect(request.expiresAt).toBeNull()
    expect(parseMeta('not json')).toEqual({})
    expect(parseMeta('[1]')).toEqual({})
  })
})

describe('tool approval item time left', () => {
  const start = Date.parse('2026-12-20T15:00:00Z')
  const end = Date.parse('2026-12-20T15:15:00Z')

  it('counts minutes, then seconds, and drains over the wait', () => {
    expect(timeLeft(end, start, start)).toEqual({ label: 'Answer within 15 minutes', fraction: 1, urgent: false, over: false })
    const half = timeLeft(end, start, start + 7.5 * 60_000)
    expect(half.label).toBe('Answer within 8 minutes')
    expect(half.fraction).toBeCloseTo(0.5)
    expect(timeLeft(end, start, end - 90_000)).toMatchObject({ label: 'Answer within 2 minutes', urgent: true })
    expect(timeLeft(end, start, end - 60_000).label).toBe('Answer within 1 minute')
    expect(timeLeft(end, start, end - 59_200).label).toBe('Answer within 60 seconds')
    expect(timeLeft(end, start, end - 1_000).label).toBe('Answer within 1 second')
  })

  it('says when time is up', () => {
    expect(timeLeft(end, start, end)).toEqual({ label: 'Time is up', fraction: 0, urgent: true, over: true })
  })

  it('shows a full band when the start of the wait is unknown', () => {
    expect(timeLeft(end, null, start).fraction).toBe(1)
  })
})

describe('tool approval item outcome', () => {
  it('waits while pending', () => {
    expect(readOutcome('pending', '', undefined)).toBeNull()
  })

  it('states the decision the person made in the Inbox', () => {
    expect(readOutcome('approved', 'approve', undefined)).toMatchObject({ tone: 'success', title: 'You approved this' })
    expect(readOutcome('rejected', 'reject', undefined)).toMatchObject({ tone: 'danger', title: 'You rejected this', detail: 'The tool did not run.' })
  })

  it('states how the session ended the wait', () => {
    expect(readOutcome('resolved', '', { state: 'expired' })).toMatchObject({ title: 'Nobody answered in time' })
    expect(readOutcome('resolved', '', { state: 'approved' })).toMatchObject({ tone: 'success', title: 'Approved in the chat' })
    expect(readOutcome('resolved', '', { state: 'denied' })).toMatchObject({ tone: 'danger', title: 'Rejected in the chat' })
    expect(readOutcome('resolved', '', { state: 'not_run' })).toMatchObject({ title: 'Approved, but not run' })
    expect(readOutcome('resolved', '', { state: 'superseded' })?.detail).toContain('The tool did not run.')
  })

  it('states why an answer came too late or no longer fit', () => {
    expect(readOutcome('resolved', '', { code: 'approval_expired', message: 'The approval request expired.' }))
      .toMatchObject({ title: 'Nobody answered in time' })
    expect(readOutcome('resolved', '', { code: 'approval_not_pending' })).toMatchObject({ title: 'Already answered' })
    expect(readOutcome('resolved', '', { code: 'approval_stale' })).toMatchObject({ title: 'The request changed' })
    expect(readOutcome('resolved', '', { code: 'other', message: 'The session ended.' })).toMatchObject({ title: 'Closed', detail: 'The session ended.' })
    expect(readOutcome('resolved', '', undefined)).toMatchObject({ title: 'Closed', detail: 'This request no longer waits for you.' })
  })
})
