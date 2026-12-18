import { WippyElement, define } from '@wippy-fe/webcomponent-core'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-core'
import { loadByTagName } from '@wippy-fe/proxy'
import { noticeStyles } from './notice-styles'
import { loadTicks, saveTicks } from './notice-ticks'
import { noticeView } from './notice-view'

/** Parsed props: schema keys are the literal attribute names, camelCased. */
interface NoticeProps {
  content: string
  dataMeta: string
  itemId: string
  itemTitle: string
}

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
      inlineCss: noticeStyles,
    }
  }

  private container: HTMLElement | null = null
  private ticked = new Set<string>()
  private ticksFor = ''
  private shown = ''
  private note: HTMLElement | null = null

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
  }

  private draw(props: NoticeProps): void {
    if (!this.container) return
    const content = props.content ?? ''
    const id = props.itemId ?? ''
    if (id !== this.ticksFor) { this.ticksFor = id; this.ticked = new Set(); this.shown = '' }
    // A refresh that changes nothing keeps what the reader opened and where they are.
    const shown = JSON.stringify([content, props.itemTitle ?? '', props.dataMeta ?? ''])
    if (shown === this.shown) return
    const first = this.shown === ''
    this.shown = shown
    this.note = null
    this.container.replaceChildren(noticeView(content, props.itemTitle ?? '', readMeta(props.dataMeta ?? ''), {
      ticked: this.ticked,
      onTick: (key, on) => this.tick(key, on),
    }))
    if (first && id && this.container.querySelector('.row')) void this.restore(id, props)
  }

  private async restore(id: string, props: NoticeProps): Promise<void> {
    let keys: string[]
    try { keys = await loadTicks(id) } catch { return }
    if (id !== this.ticksFor || !keys.length) return
    keys.forEach((key) => this.ticked.add(key))
    this.shown = ' '
    this.draw(props)
  }

  private tick(key: string, on: boolean): void {
    if (on) this.ticked.add(key)
    else this.ticked.delete(key)
    const id = this.ticksFor
    if (!id) return
    saveTicks(id, [...this.ticked]).then(() => this.say(''), () => this.say('Could not save what you ticked. It stays ticked until you leave this page.'))
  }

  private say(text: string): void {
    if (!this.container || (!text && !this.note)) return
    if (!this.note) {
      this.note = document.createElement('p')
      this.note.className = 'note'
      this.note.setAttribute('role', 'status')
      this.container.querySelector('.progress')?.after(this.note)
    }
    this.note.textContent = text
  }
}

export async function webComponent() {
  return KicksideInboxNoticeElement
}

define(import.meta.url, KicksideInboxNoticeElement)
