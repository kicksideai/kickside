// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { host } from '@wippy-fe/proxy'
import { readConversation, readNotice, type ActionLink, type ActionRow, type Conversation, type Section, type ThreadMessage } from './notice-content'

// Draws a notice body. Text from the item reaches the page as text nodes, or as the
// `source` of the shared Markdown renderer, which sanitises it. Nothing here writes
// markup from an item, and a link opens only what `linkTarget` allows.

export interface NoticeState {
  ticked: Set<string>
  unticked?: Set<string>
  onTick: (key: string, on: boolean, defaultDone: boolean) => void
}

export interface NoticeViewHandle {
  element: HTMLElement
  syncTicks: () => void
}

type Child = Node | string | null | undefined | false
function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value)
  el.append(...children.filter((child): child is Node | string => !!child))
  return el
}

export function markdown(source: string, className = 'content'): HTMLElement {
  const el = document.createElement('wc-render-markdown')
  el.className = className
  el.setAttribute('source', source)
  return el
}

function linkButton(link: Pick<ActionLink, 'kind' | 'href' | 'label'>): HTMLElement {
  if (link.kind !== 'app') {
    const el = h('a', { class: 'button', href: link.href }, link.label)
    if (link.kind === 'web') { el.target = '_blank'; el.rel = 'noopener noreferrer' }
    return el
  }
  const el = h('a', { class: 'button', href: link.href }, link.label)
  el.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    void host.navigate(link.href)
  })
  return el
}

function urlButton(href: string, label: string): HTMLElement {
  return linkButton({ kind: href.startsWith('/') ? 'app' : 'web', href, label })
}

function isRowDone(row: ActionRow, ticked: Set<string>, unticked: Set<string>): boolean {
  if (unticked.has(row.key)) return false
  if (ticked.has(row.key)) return true
  return row.done
}

interface RowBinding {
  row: ActionRow
  item: HTMLElement
  box: HTMLInputElement
}

function rowView(
  row: ActionRow,
  state: NoticeState,
  unticked: Set<string>,
  bindings: RowBinding[],
  changed: () => void,
): HTMLElement {
  const box = h('input', { type: 'checkbox', 'aria-label': `Done: ${row.label}` })
  box.checked = isRowDone(row, state.ticked, unticked)
  const item = h('li', { class: 'row' },
    h('label', { class: 'tick', title: 'Mark as done' }, box),
    h('div', { class: 'row-main' },
      markdown(row.text, 'row-text'),
      row.links.length > 0 && h('div', { class: 'buttons' }, ...row.links.map(linkButton))))
  item.classList.toggle('done', box.checked)
  bindings.push({ row, item, box })
  box.addEventListener('change', () => {
    item.classList.toggle('done', box.checked)
    if (!state.unticked) {
      if (!box.checked && row.done) unticked.add(row.key)
      else unticked.delete(row.key)
    }
    state.onTick(row.key, box.checked, row.done)
    changed()
  })
  return item
}

function sectionView(
  section: Section,
  state: NoticeState,
  unticked: Set<string>,
  bindings: RowBinding[],
  changed: () => void,
): HTMLElement {
  const body = section.blocks.map((block) => block.kind === 'markdown'
    ? markdown(block.text)
    : h('ul', { class: 'rows' }, ...block.rows.map((row) => rowView(row, state, unticked, bindings, changed))))
  if (section.collapsed) return h('details', { class: 'fold' }, h('summary', {}, section.heading), ...body)
  return h('section', {}, section.heading !== '' && h('h3', {}, section.heading), ...body)
}

// ─── conversation ───────────────────────────────────────────────────────────

const LONG_BODY = 1200

function when(value: string): string {
  const at = new Date(value)
  if (!value || Number.isNaN(at.getTime())) return value
  return at.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

function letter(text: string): Node[] {
  const body = h('p', { class: 'letter' }, text)
  if (text.length <= LONG_BODY) return [body]
  body.classList.add('cut')
  const more = h('button', { type: 'button', class: 'text-button', 'aria-expanded': 'false' }, 'Show all')
  more.addEventListener('click', () => {
    const open = body.classList.toggle('cut') === false
    more.textContent = open ? 'Show less' : 'Show all'
    more.setAttribute('aria-expanded', String(open))
  })
  return [body, more]
}

function messageView(message: ThreadMessage, newest: boolean): HTMLElement {
  const from = h('strong', {}, message.from || 'Unknown sender')
  const date = h('time', message.date ? { datetime: message.date } : {}, when(message.date))
  const body = [
    ...letter(message.body),
    message.href !== '' && h('div', { class: 'buttons' }, urlButton(message.href, 'Open the email')),
  ]
  if (!newest) return h('details', { class: 'message' }, h('summary', {}, from, date), ...body)
  return h('article', { class: 'message' },
    h('header', {}, from, date), message.subject !== '' && h('p', { class: 'subject' }, message.subject), ...body)
}

function copyButton(text: string): Node[] {
  const button = h('button', { type: 'button', class: 'button' }, 'Copy reply')
  const status = h('span', { class: 'sr-only', role: 'status', 'aria-live': 'polite' })
  let resetTimer: ReturnType<typeof setTimeout> | undefined
  let clickSeq = 0
  button.addEventListener('click', async () => {
    const seq = ++clickSeq
    clearTimeout(resetTimer)
    status.textContent = ''
    let message: string
    try { await navigator.clipboard.writeText(text); message = 'Copied' }
    catch { message = 'Could not copy' }
    if (seq !== clickSeq) return
    button.textContent = message
    status.textContent = message
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      if (seq !== clickSeq) return
      button.textContent = 'Copy reply'
      status.textContent = ''
    }, 2000)
  })
  return [button, status]
}

function conversationView({ thread, draft }: Conversation): HTMLElement[] {
  const out: HTMLElement[] = []
  if (thread.length) {
    const messages = [...thread].reverse().map((message, index) => messageView(message, index === 0))
    out.push(h('section', { class: 'thread' }, h('h3', {}, thread.length > 1 ? `Last email, and ${thread.length - 1} before it` : 'Last email'), ...messages))
  }
  if (draft) {
    out.push(h('section', { class: 'draft' },
      h('h3', {}, 'Suggested reply'),
      h('article', { class: 'message reply' },
        draft.to !== '' && h('p', { class: 'line' }, h('span', { class: 'label' }, 'To'), draft.to),
        draft.subject !== '' && h('p', { class: 'line' }, h('span', { class: 'label' }, 'Subject'), draft.subject),
        ...letter(draft.body),
        h('div', { class: 'buttons' },
          draft.href !== '' && urlButton(draft.href, 'Open the draft'),
          draft.mailto !== '' && linkButton({ kind: 'email', href: draft.mailto, label: 'Write it in my mail app' }),
          ...copyButton(draft.body))),
      h('p', { class: 'note' }, 'Not sent. Inbox never sends email.')))
  }
  return out
}

function formatFieldValue(v: unknown): string {
  if (v === null || v === undefined) return ''
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (Array.isArray(v) && v.every((x) => typeof x === 'string' || typeof x === 'number' || typeof x === 'boolean')) {
    return v.map(String).join(', ')
  }
  try { return JSON.stringify(v, null, 2) } catch { return String(v) }
}

function fieldsView(metadata: unknown): HTMLElement | null {
  const fields = (metadata as { fields?: unknown } | null)?.fields
  if (!Array.isArray(fields) || !fields.length) return null
  return h('div', { class: 'fields' }, ...fields.map((value) => {
    const field = (value ?? {}) as { label?: unknown; value?: unknown }
    return h('div', { class: 'field' },
      h('span', { class: 'label' }, String(field.label ?? '')),
      h('span', { class: 'value' }, formatFieldValue(field.value)))
  }))
}

export function createNoticeView(content: string, title: string, metadata: unknown, state: NoticeState): NoticeViewHandle {
  const root = h('div', { class: 'notice' })
  const notice = readNotice(content, title)
  const unticked = state.unticked ?? new Set<string>()
  const bindings: RowBinding[] = []
  let updateProgress = () => {}

  // Nothing to act on and nothing to fold: the body as it was written.
  if (!notice.structured) { if (content) root.append(markdown(content)) }
  else {
    const rows = notice.sections.flatMap((section) => section.blocks.flatMap((block) => (block.kind === 'actions' ? block.rows : [])))
    if (rows.length) {
      const progress = h('p', { class: 'progress', role: 'status' })
      const bar = h('progress', { max: String(rows.length), 'aria-hidden': 'true' })
      const text = h('span')
      progress.append(text, bar)
      updateProgress = () => {
        const done = rows.filter((row) => isRowDone(row, state.ticked, unticked)).length
        text.textContent = done === rows.length ? `All ${rows.length} done` : `${done} of ${rows.length} done`
        bar.value = done
      }
      updateProgress()
      root.append(progress, ...notice.sections.map((section) => sectionView(section, state, unticked, bindings, updateProgress)))
    } else root.append(...notice.sections.map((section) => sectionView(section, state, unticked, bindings, () => {})))
  }
  root.append(...conversationView(readConversation(metadata)))
  const fields = fieldsView(metadata)
  if (fields) root.append(fields)
  if (notice.structured) {
    const original = h('details', { class: 'fold original' }, h('summary', {}, 'Original text'))
    original.addEventListener('toggle', () => { if (original.open && original.childElementCount === 1) original.append(markdown(content)) })
    root.append(original)
  }

  const syncTicks = () => {
    for (const { row, item, box } of bindings) {
      const done = isRowDone(row, state.ticked, unticked)
      box.checked = done
      item.classList.toggle('done', done)
    }
    updateProgress()
  }

  return { element: root, syncTicks }
}

export function noticeView(content: string, title: string, metadata: unknown, state: NoticeState): HTMLElement {
  return createNoticeView(content, title, metadata, state).element
}
