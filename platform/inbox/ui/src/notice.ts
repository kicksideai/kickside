import { WippyElement, define } from '@wippy-fe/webcomponent-core'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-core'
import { loadByTagName } from '@wippy-fe/proxy'
import checkboxStyles from '@kickside/ui-kit/kx-checkbox.css?inline'
import { noticeStyles } from './notice-styles'
import { loadTicks, patchTicks } from './notice-ticks'
import { createNoticeView } from './notice-view'

/** Parsed props: schema keys are the literal attribute names, camelCased. */
interface NoticeProps {
  content: string
  dataMeta: string
  itemId: string
  itemTitle: string
}

const SAVE_ERROR = 'Could not save your checklist change. It stays on this page until you leave.'

function readMeta(dataMeta: string): unknown {
  try { return dataMeta ? JSON.parse(dataMeta) : null } catch { return null }
}

/**
 * Built-in renderer for inbox "notice" items, and the body of any item type that
 * declares no component. Lightweight, non-Vue: extends the framework-agnostic
 * `WippyElement` so the markup lives in shadow DOM (where the `:host` rule applies).
 * Reads the `content`, `data-meta`, `item-id` and `item-title` attributes.
 */
class KicksideInboxNoticeElement extends WippyElement<NoticeProps> {
  // Return type is the base's un-parameterized config: the static getter on
  // WippyElement is declared as WippyElementConfig<Record<string, unknown>>, and
  // a narrower WippyElementConfig<NoticeProps> would break static-side variance
  // via the contravariant `validateProps` param (which this component omits).
  static get wippyConfig(): WippyElementConfig {
    return {
      propsSchema: {
        type: 'object',
        properties: {
          content: { type: 'string' },
          'data-meta': { type: 'string' },
          'item-id': { type: 'string' },
          'item-title': { type: 'string' },
        },
      } as WippyPropsSchema,
      // Self-styled body; no host CSS needed (theme vars have fallbacks).
      hostCssKeys: [],
      inlineCss: checkboxStyles + noticeStyles,
    }
  }

  private container: HTMLElement | null = null
  private ticked = new Set<string>()
  private unticked = new Set<string>()
  private touched = new Set<string>()
  private failedKeys = new Set<string>()
  private ticksFor = ''
  private restoringFor = ''
  private restoreSeq = 0
  private shown = ''
  private note: HTMLElement | null = null
  private syncTicks: (() => void) | null = null

  protected onMount(_shadow: ShadowRoot, container: HTMLElement, initialProps: NoticeProps): void {
    this.container = container
    this.draw(initialProps)
    void loadByTagName('wc-render-markdown', { timeoutMs: 8000 }).catch((error: unknown) => this.onError(error))
  }

  protected onPropsChanged(props: NoticeProps): void {
    this.draw(props)
  }

  protected onUnmount(): void {
    this.container = null
    this.syncTicks = null
    this.note = null
    this.ticksFor = ''
    this.restoringFor = ''
    this.restoreSeq += 1
    this.ticked.clear()
    this.unticked.clear()
    this.touched.clear()
    this.failedKeys.clear()
    this.shown = ''
  }

  private draw(props: NoticeProps): void {
    if (!this.container) return
    const content = props.content ?? ''
    const id = props.itemId ?? ''
    if (id !== this.ticksFor) {
      this.ticksFor = id
      this.restoringFor = ''
      this.restoreSeq += 1
      this.ticked = new Set()
      this.unticked = new Set()
      this.touched = new Set()
      this.failedKeys = new Set()
      this.shown = ''
    }
    // A refresh that changes nothing keeps what the reader opened and where they are.
    const shown = JSON.stringify([content, props.itemTitle ?? '', props.dataMeta ?? ''])
    if (shown === this.shown) return
    this.shown = shown
    this.note = null
    const view = createNoticeView(content, props.itemTitle ?? '', readMeta(props.dataMeta ?? ''), {
      ticked: this.ticked,
      unticked: this.unticked,
      onTick: (key, on, defaultDone) => this.tick(key, on, defaultDone),
    })
    this.syncTicks = view.syncTicks
    this.container.replaceChildren(view.element)
    if (this.failedKeys.size > 0) this.say(SAVE_ERROR)
    if (id && this.restoringFor !== id && this.container.querySelector('.row')) {
      this.restoringFor = id
      void this.restore(id)
    }
  }

  private async restore(id: string): Promise<void> {
    const seq = this.restoreSeq
    let entries: string[]
    try {
      entries = await loadTicks(id)
    } catch {
      if (seq === this.restoreSeq && this.restoringFor === id) this.restoringFor = ''
      return
    }
    if (seq !== this.restoreSeq || id !== this.ticksFor || !this.container || !entries.length) return
    for (const entry of entries) {
      if (entry.startsWith('!')) {
        const key = entry.slice(1)
        if (key && !this.touched.has(key)) {
          this.unticked.add(key)
          this.ticked.delete(key)
        }
      } else if (entry && !this.touched.has(entry)) {
        this.ticked.add(entry)
        this.unticked.delete(entry)
      }
    }
    // Update checkboxes and progress in place so open <details> and newer props stay intact.
    this.syncTicks?.()
  }

  private tick(key: string, on: boolean, defaultDone: boolean): void {
    this.touched.add(key)
    if (on === defaultDone) {
      this.ticked.delete(key)
      this.unticked.delete(key)
    } else if (on) {
      this.ticked.add(key)
      this.unticked.delete(key)
    } else {
      this.ticked.delete(key)
      this.unticked.add(key)
    }
    const id = this.ticksFor
    if (!id) return
    const state = on === defaultDone ? 'default' : (on ? 'on' : 'off')
    patchTicks(id, { [key]: state }).then(
      () => {
        if (id !== this.ticksFor || !this.container) return
        this.failedKeys.delete(key)
        if (this.failedKeys.size === 0) this.say('')
      },
      () => {
        if (id !== this.ticksFor || !this.container) return
        this.failedKeys.add(key)
        this.say(SAVE_ERROR)
      },
    )
  }

  private say(text: string): void {
    if (!this.container) return
    if (!text) {
      this.note?.remove()
      this.note = null
      return
    }
    if (!this.note) {
      this.note = document.createElement('p')
      this.note.className = 'note'
      this.note.setAttribute('role', 'status')
      const progress = this.container.querySelector('.progress')
      if (progress) progress.after(this.note)
      else this.container.prepend(this.note)
    }
    this.note.textContent = text
  }
}

export async function webComponent() {
  return KicksideInboxNoticeElement
}

define(import.meta.url, KicksideInboxNoticeElement)
