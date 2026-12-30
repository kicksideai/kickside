// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { linkTarget, readConversation, readNotice, takeLinks } from './notice-content'

const rows = (markdown: string, title = '') => readNotice(markdown, title).sections.flatMap((section) => section.blocks.flatMap((block) => (block.kind === 'actions' ? block.rows : [])))

describe('reading a notice', () => {
  it('turns a numbered list into rows and keeps the text around it', () => {
    const notice = readNotice('Two calls first.\n\n1. **Acme Robotics**: send the revised scope https://docs.acme.test/scope.\n   Ada asked twice.\n\n2. **Borealis Labs**: reply to ada@borealis.test\n\nThat is all.')
    expect(notice.rowCount).toBe(2)
    expect(notice.sections[0].blocks.map((block) => block.kind)).toEqual(['markdown', 'actions', 'markdown'])
    const [first, second] = rows('1. **Acme Robotics**: send the revised scope https://docs.acme.test/scope.\n   Ada asked twice.\n\n2. **Borealis Labs**: reply to ada@borealis.test')
    expect(first.text).toBe('**Acme Robotics**: send the revised scope\nAda asked twice.')
    expect(first.links).toEqual([{ kind: 'web', href: 'https://docs.acme.test/scope', label: 'Open docs.acme.test' }])
    expect(second.links).toEqual([{ kind: 'email', href: 'mailto:ada@borealis.test', label: 'Email ada@borealis.test' }])
    expect(second.label).toBe('Borealis Labs: reply to ada@borealis.test')
  })
  it('makes rows of task lists, and of bullets only under a heading that asks for work', () => {
    expect(rows('- [ ] Call Ada\n- [x] Send notes').map((row) => [row.label, row.done])).toEqual([['Call Ada', false], ['Send notes', true]])
    expect(rows('## Next steps\n- Call Ada\n- Send notes')).toHaveLength(2)
    expect(rows('- Call Ada', 'Follow-ups for Friday')).toHaveLength(1)
    expect(rows('## Findings\n- Revenue grew\n- Churn fell')).toHaveLength(0)
  })
  it('leaves code, nested lists and unrecognised text as they were written', () => {
    const code = 'Run:\n\n```\n1. not a row\n2. nor this\n```'
    expect(readNotice(code)).toMatchObject({ structured: false, sections: [{ blocks: [{ kind: 'markdown', text: code }] }] })
    const table = '- account: Acme\n\n| a | b |\n| --- | --- |\n| 1 | 2 |'
    expect(readNotice(table).sections[0].blocks).toEqual([{ kind: 'markdown', text: table }])
    expect(rows('1. One\n   - detail a\n   - detail b\n2. Two')[0].text).toBe('One\n- detail a\n- detail b')
    expect(readNotice('')).toMatchObject({ structured: false, sections: [] })
  })
  it('folds long background under its heading, never a section with work in it', () => {
    const long = 'Background words. '.repeat(50)
    const notice = readNotice(`## Do today\n1. Call Ada\n2. Call Bo\n\n${long}\n\n## Why\n${long}\n\n**Short note**\nOne line.`)
    expect(notice.sections.map((section) => [section.heading, section.collapsed])).toEqual([['Do today', false], ['Why', true], ['Short note', false]])
    expect(readNotice(long).structured).toBe(false)
  })
  it('names a row by its words, so a tick survives a reorder and not a rewrite', () => {
    const [a, b] = rows('1. Call Ada\n2. Call Bo')
    const [b2, a2] = rows('1. Call Bo\n2. Call Ada')
    expect([a2.key, b2.key]).toEqual([a.key, b.key])
    expect(rows('1. Call Ada today\n2. Call Bo')[0].key).not.toBe(a.key)
    expect(new Set(rows('1. Call\n2. Call').map((row) => row.key)).size).toBe(2)
  })
})

describe('links', () => {
  it('opens only web, mail and in-app targets', () => {
    expect(linkTarget('https://acme.test/a')?.kind).toBe('web')
    expect(linkTarget('/inbox/item-1')?.kind).toBe('app')
    expect(linkTarget('mailto:ada@acme.test?subject=Hi')?.kind).toBe('email')
    for (const bad of [
      'javascript:alert(1)', 'data:text/html,x', '//evil.test', '/\\evil.test', '/a/../../b',
      '/inbox/%2e%2e/settings', '/inbox/%2E%2E/settings', '/inbox/%2e%2e%2fsettings',
      '/inbox/%ZZ/settings', '/a//b', '/a/%2f/b',
      'ftp://x.test', 'mailto:nobody',
    ]) expect(linkTarget(bad)).toBeNull()
  })
  it('reads each way a link is written, once', () => {
    expect(takeLinks('See [the deal](/crm/deal/7) and /crm/deal/7, or <https://www.acme.test/x>').links).toEqual([
      { kind: 'app', href: '/crm/deal/7', label: 'Open the deal' },
      { kind: 'web', href: 'https://www.acme.test/x', label: 'Open acme.test' },
    ])
    expect(takeLinks('Ask [Ada](mailto:ada@acme.test)')).toEqual({ text: 'Ask Ada', links: [{ kind: 'email', href: 'mailto:ada@acme.test', label: 'Email Ada' }] })
  })
  it('keeps the name of a site inside a sentence and drops it where the line ends', () => {
    expect(takeLinks('Read https://acme.test/x before noon').text).toBe('Read acme.test before noon')
    expect(takeLinks('Send the notes: https://acme.test/x').text).toBe('Send the notes')
    expect(takeLinks('https://acme.test/x').text).toBe('acme.test')
  })
  it('does not take prose, dates, code or a refused link for a link', () => {
    for (const text of ['and/or 24/7 at $40/month', 'due 12/18/2026', 'run `open https://acme.test`', 'run ``https://acme.test``', '[x](javascript:alert(1))', '![logo](https://acme.test/l.png)']) {
      expect(takeLinks(text)).toEqual({ text, links: [] })
    }
  })
})

describe('conversation', () => {
  it('reads a thread oldest first and a draft', () => {
    const { thread, draft } = readConversation({
      thread: [{ from: 'Bo', date: '2026-01-06T09:00:00Z', body: 'Second' }, { from: 'Ada', date: '2026-01-05T09:00:00Z', body: 'First', url: 'https://mail.test/1' }],
      draft: { to: 'Ada <ada@acme.test>', subject: 'Re: Scope', body: 'Thanks & regards', url: '/drafts/1' },
    })
    expect(thread.map((message) => message.body)).toEqual(['First', 'Second'])
    expect(draft).toMatchObject({ href: '/drafts/1', mailto: 'mailto:ada@acme.test?subject=Re%3A%20Scope&body=Thanks%20%26%20regards' })
  })
  it('ignores what is malformed or cannot be opened', () => {
    expect(readConversation(null)).toEqual({ thread: [], draft: null })
    expect(readConversation({ thread: 'x', draft: { to: 'a@b.test' } })).toEqual({ thread: [], draft: null })
    const { thread } = readConversation({ thread: [null, { from: 'Ada' }, { body: 'Hi', url: 'javascript:alert(1)' }] })
    expect(thread).toEqual([{ from: '', date: '', subject: '', body: 'Hi', href: '' }])
  })
})
