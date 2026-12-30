// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// Reads an item's Markdown for the work in it. An item that lists things to do is
// shown as rows a person can tick and act on; everything else stays Markdown and is
// rendered as Markdown. Reading never changes the words: whatever this does not
// recognise is handed on exactly as it was written.

export interface ActionLink {
  kind: 'web' | 'email' | 'app'
  href: string
  label: string
}

export interface ActionRow {
  /** Names the row by its own words, so a tick survives a reorder and not a rewrite. */
  key: string
  /** The row's Markdown, with each link reduced to its words; the links are buttons. */
  text: string
  /** The row as plain words, for the accessible name of its checkbox. */
  label: string
  links: ActionLink[]
  /** Written as already done: `- [x]`. */
  done: boolean
}

export type Block = { kind: 'markdown'; text: string } | { kind: 'actions'; rows: ActionRow[] }

export interface Section {
  /** The heading's words, or '' for what comes before the first heading. */
  heading: string
  blocks: Block[]
  /** Long background text, which starts closed under its heading. */
  collapsed: boolean
}

export interface NoticeContent {
  sections: Section[]
  rowCount: number
  /** False when nothing here is better shown than as the Markdown it arrived as. */
  structured: boolean
}

const HEADING = /^ {0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/
// A line that is nothing but bold words, the way agents often write a heading.
const BOLD_HEADING = /^ {0,3}\*\*([^*]+?):?\*\*:?[ \t]*$/
const ITEM = /^( {0,3})(\d{1,9}[.)]|[-*+])[ \t]+(.*)$/
const FENCE = /^ {0,3}(`{3,}|~{3,})/
const CHECKBOX = /^\[([ xX])\][ \t]+/
// Headings over a bulleted list of things to do. A numbered list needs none: an agent
// numbers what it expects to be worked through.
const ACTION_HEADING = /\b(actions?|to[- ]?dos?|tasks?|next steps?|follow[- ]?ups?|do (today|now|next|first)|needs? (you|reply|an answer|your))\b/i

// A section this long, with nothing to do in it, is background.
const LONG_SECTION = 600

interface RawItem { marker: string; lines: string[] }

function hash(text: string): string {
  let value = 5381
  for (let i = 0; i < text.length; i += 1) value = ((value * 33) ^ text.charCodeAt(i)) >>> 0
  return value.toString(36)
}

function plain(markdown: string): string {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`~]+/g, '')
    .replace(/(^|\W)_+|_+(?=\W|$)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/
// A path of this app: one leading slash, then plain path characters.
const APP_PATH = /^\/(?!\/)[A-Za-z][\w\-./:%]*(?:\?[\w\-./:%=&+]*)?(?:#[\w\-./:%=&]*)?$/

/** The address a target may open, or null. Only web, mail and in-app targets open. */
export function linkTarget(target: string): { kind: ActionLink['kind']; href: string } | null {
  const value = target.trim()
  if (/^mailto:/i.test(value)) {
    const address = value.slice(7).split('?')[0]
    return new RegExp(`^${EMAIL.source}$`).test(address) ? { kind: 'email', href: value } : null
  }
  if (APP_PATH.test(value)) {
    const pathPart = value.split(/[?#]/, 1)[0] ?? ''
    if (pathPart.includes('//')) return null
    let decoded: string
    try { decoded = decodeURIComponent(pathPart) } catch { return null }
    if (decoded.includes('\\') || decoded.includes('//') || /[\u0000-\u001f\u007f-\u009f]/.test(decoded)) return null
    if (pathPart.split('/').includes('..') || decoded.split('/').includes('..')) return null
    return { kind: 'app', href: value }
  }
  if (!/^https?:\/\//i.test(value)) return null
  try { return { kind: 'web', href: new URL(value).href } } catch { return null }
}

function siteOf(href: string): string {
  return new URL(href).hostname.replace(/^www\./, '')
}

// Markdown links, bare web addresses, mail addresses, and bare in-app paths of two or
// more segments. A one-segment bare path ("/month") is far more often prose.
const LINKS = new RegExp([
  String.raw`!?\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)`,
  String.raw`<?(https?:\/\/[^\s<>()\[\]` + '`' + String.raw`]+)>?`,
  `(?:mailto:)?(${EMAIL.source})`,
  String.raw`(?<![\w./:)])(\/[a-z][\w-]*(?:\/[\w:%-]+)+)(?![\w/.])`,
].join('|'), 'g')

// A bare address that closes a line says only what its button says, so it goes; inside
// a sentence it stands as the name of its site. The marks never leave this function.
const SITE = /\u0001([^\u0001]*)\u0001/g
const CLOSING_SITE = /[ \t]*[:(<-]?[ \t]*\u0001[^\u0001]*\u0001[ \t]*[.)>]?[ \t]*$/gm

// Splits markdown into plain and inline-code spans, honoring multi-backtick fences (e.g. ``url``).
function splitInlineCode(markdown: string): Array<{ code: boolean; text: string }> {
  const parts: Array<{ code: boolean; text: string }> = []
  let plainStart = 0
  let i = 0
  while (i < markdown.length) {
    if (markdown[i] !== '`') { i += 1; continue }
    let ticks = 1
    while (i + ticks < markdown.length && markdown[i + ticks] === '`') ticks += 1
    const delim = '`'.repeat(ticks)
    let close = markdown.indexOf(delim, i + ticks)
    while (close !== -1) {
      const beforeOk = close === 0 || markdown[close - 1] !== '`'
      const afterOk = close + ticks >= markdown.length || markdown[close + ticks] !== '`'
      if (beforeOk && afterOk) break
      close = markdown.indexOf(delim, close + 1)
    }
    if (close !== -1) {
      if (i > plainStart) parts.push({ code: false, text: markdown.slice(plainStart, i) })
      parts.push({ code: true, text: markdown.slice(i, close + ticks) })
      i = close + ticks
      plainStart = i
    } else {
      i += ticks
    }
  }
  if (plainStart < markdown.length) parts.push({ code: false, text: markdown.slice(plainStart) })
  return parts
}

// Takes a row's links out as buttons and leaves its words. Code keeps its text.
export function takeLinks(markdown: string): { text: string; links: ActionLink[] } {
  const links: ActionLink[] = []
  const add = (link: ActionLink) => { if (!links.some((known) => known.href === link.href)) links.push(link) }
  const marked = splitInlineCode(markdown).map((part) => {
    if (part.code) return part.text
    return part.text.replace(LINKS, (whole: string, words?: string, target?: string, web?: string, email?: string, path?: string) => {
      if (target !== undefined) {
        if (whole.startsWith('!')) return whole
        const found = linkTarget(target)
        if (!found) return whole
        const label = plain(words || '')
        const naked = !label || /^(https?:|mailto:)/i.test(label)
        const named = !naked ? label : found.kind === 'web' ? siteOf(found.href) : found.kind === 'email' ? found.href.slice(7).split('?')[0] : 'the page'
        add({ ...found, label: found.kind === 'email' ? `Email ${named}` : `Open ${named}` })
        return naked ? named : words || ''
      }
      if (web !== undefined) {
        const trail = /[.,;:!?*_]+$/.exec(web)?.[0] || ''
        const found = linkTarget(web.slice(0, web.length - trail.length))
        if (!found) return whole
        add({ ...found, label: `Open ${siteOf(found.href)}` })
        return `\u0001${siteOf(found.href)}\u0001${trail}`
      }
      if (email !== undefined) {
        add({ kind: 'email', href: `mailto:${email}`, label: `Email ${email}` })
        return email
      }
      if (path !== undefined) {
        const found = linkTarget(path)
        if (!found) return whole
        add({ ...found, label: 'Open the page' })
      }
      return whole
    })
  }).join('')
  const closed = marked.replace(CLOSING_SITE, '')
  return { text: (closed.trim() ? closed : marked).replace(SITE, '$1'), links }
}

// The indented lines under an item, moved to the margin so they read as their own
// paragraphs and lists.
function outdent(lines: string[]): string[] {
  const widths = lines.filter((line) => line.trim()).map((line) => /^[ \t]*/.exec(line)![0].length)
  const width = widths.length ? Math.min(...widths) : 0
  return lines.map((line) => line.slice(Math.min(width, /^[ \t]*/.exec(line)![0].length)))
}

function toRow(item: RawItem, seen: Map<string, number>): ActionRow {
  const [first, ...rest] = item.lines
  const box = CHECKBOX.exec(first)
  const source = [box ? first.slice(box[0].length) : first, ...outdent(rest)].join('\n').trim()
  const { text, links } = takeLinks(source)
  // Two rows with the same words are two rows.
  const base = hash(plain(source).toLowerCase())
  const copy = seen.get(base) || 0
  seen.set(base, copy + 1)
  return { key: copy ? `${base}.${copy}` : base, text, label: plain(text), links, done: !!box && box[1] !== ' ' }
}

function isActionList(items: RawItem[], heading: string, whole: boolean): boolean {
  if (items.some((item) => !item.lines[0].trim())) return false
  if (items.every((item) => CHECKBOX.test(item.lines[0]))) return true
  if (/^\d/.test(items[0].marker)) return items.length > 1 || whole
  return ACTION_HEADING.test(heading)
}

// Reads a body into sections. `title` stands for the heading of a body that has none.
export function readNotice(markdown: string, title = ''): NoticeContent {
  const lines = String(markdown ?? '').replace(/\r\n?/g, '\n').split('\n')
  const sections: Section[] = [{ heading: '', blocks: [], collapsed: false }]
  const seen = new Map<string, number>()
  let text: string[] = []
  let rowCount = 0
  const section = () => sections[sections.length - 1]
  const flush = () => {
    const body = text.join('\n').replace(/^\s*\n/, '').trimEnd()
    if (body.trim()) section().blocks.push({ kind: 'markdown', text: body })
    text = []
  }

  let at = 0
  while (at < lines.length) {
    const line = lines[at]
    const fence = FENCE.exec(line)
    if (fence) {
      // Code is code to its closing fence, whatever its lines look like.
      do { text.push(lines[at]); at += 1 } while (at < lines.length && !lines[at].trimStart().startsWith(fence[1]))
      if (at < lines.length) { text.push(lines[at]); at += 1 }
      continue
    }
    const heading = HEADING.exec(line)?.[2] ?? BOLD_HEADING.exec(line)?.[1]
    if (heading !== undefined) {
      flush()
      sections.push({ heading: plain(heading), blocks: [], collapsed: false })
      at += 1
      continue
    }
    if (!ITEM.test(line)) { text.push(line); at += 1; continue }

    const start = at
    const items: RawItem[] = []
    const ordered = /^\s*\d/.test(line)
    while (at < lines.length) {
      const item = ITEM.exec(lines[at])
      if (item && /^\d/.test(item[2]) === ordered && item[1].length <= ITEM.exec(line)![1].length + 1) {
        items.push({ marker: item[2], lines: [item[3]] })
        at += 1
        continue
      }
      const blank = !lines[at].trim()
      const indented = /^[ \t]{2,}\S/.test(lines[at])
      if (blank) {
        // A blank line ends the list unless the list goes on after it.
        const next = lines.slice(at).find((candidate) => candidate.trim())
        const goesOn = next !== undefined && (/^[ \t]{2,}\S/.test(next) || (ITEM.test(next) && /^\s*\d/.test(next) === ordered))
        if (!goesOn) break
      } else if (!indented && (item || HEADING.test(lines[at]) || BOLD_HEADING.test(lines[at]) || FENCE.test(lines[at]))) break
      else if (!indented && !lines[at - 1].trim()) break
      items[items.length - 1].lines.push(lines[at])
      at += 1
    }
    const alone = text.every((before) => !before.trim())
    if (isActionList(items, section().heading || title, alone)) {
      flush()
      const rows = items.map((item) => toRow(item, seen))
      rowCount += rows.length
      section().blocks.push({ kind: 'actions', rows })
    } else text.push(...lines.slice(start, at))
  }
  flush()

  const kept = sections.filter((item) => item.heading || item.blocks.length)
  for (const item of kept) {
    const words = item.blocks.reduce((total, block) => total + (block.kind === 'markdown' ? block.text.length : 0), 0)
    item.collapsed = !!item.heading && words > LONG_SECTION && item.blocks.every((block) => block.kind === 'markdown')
  }
  return { sections: kept, rowCount, structured: rowCount > 0 || kept.some((item) => item.collapsed) }
}

// ─── conversation ───────────────────────────────────────────────────────────

export interface ThreadMessage { from: string; date: string; subject: string; body: string; href: string }
export interface DraftReply { to: string; subject: string; body: string; href: string; mailto: string }
export interface Conversation { thread: ThreadMessage[]; draft: DraftReply | null }

const words = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')
function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null
}
function openable(value: unknown): string {
  const found = linkTarget(words(value))
  return found && found.kind !== 'email' ? found.href : ''
}

// A mail program takes the address, subject and text from the link. Only real
// addresses go in, and a text too long for a link is left to be copied.
const MAILTO_BODY = 1500
function mailto(to: string, subject: string, body: string): string {
  const addresses = to.split(/[,;]/).map((part) => EMAIL.exec(part)?.[0]).filter(Boolean)
  if (!addresses.length) return ''
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && body.length <= MAILTO_BODY && `body=${encodeURIComponent(body)}`].filter(Boolean)
  return `mailto:${addresses.join(',')}${query.length ? `?${query.join('&')}` : ''}`
}

/** `metadata.thread` oldest first and `metadata.draft`; anything malformed is absent. */
export function readConversation(metadata: unknown): Conversation {
  const source = record(metadata)
  const thread = (Array.isArray(source?.thread) ? source.thread : []).flatMap((value): ThreadMessage[] => {
    const message = record(value)
    if (!message || !words(message.body)) return []
    return [{ from: words(message.from), date: words(message.date), subject: words(message.subject), body: words(message.body), href: openable(message.url) }]
  })
  const times = thread.map((message) => Date.parse(message.date))
  if (times.every((time) => !Number.isNaN(time))) thread.sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
  const reply = record(source?.draft)
  const body = words(reply?.body)
  if (!reply || !body) return { thread, draft: null }
  const to = words(reply.to)
  const subject = words(reply.subject)
  return { thread, draft: { to, subject, body, href: openable(reply.url), mailto: mailto(to, subject, body) } }
}
