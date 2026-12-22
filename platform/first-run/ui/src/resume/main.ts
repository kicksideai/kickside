// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The welcome element that offers the checklist of unfinished setup items, as a
// splash step. The splash host mounts it by tag and opens the path its navigate
// event names.
import { api, define } from '@wippy-fe/proxy'
import tokens from '@kickside/ui-kit/kx-tokens.css?inline'
import controls from '@kickside/ui-kit/kx-controls.css?inline'
import focus from '@kickside/ui-kit/focus.css?inline'

export const RESUME_PATH = '/setup/continue'
const SETUP = '/api/v1/first-run/setup'

// How the running KickSide says it is started again: the words of its startup banner.
interface StartAgain { start: string; data?: string }

const STYLE = `
:host { display: block; }
section { display: grid; gap: 12px; justify-items: start; font-family: var(--kx-font-body); color: var(--p-text-color); }
h2 { margin: 0; font-family: var(--kx-font-heading); font-size: 20px; line-height: 1.3; }
p { margin: 0; color: var(--p-text-muted-color); line-height: 1.55; }
.note { display: grid; gap: 8px; font-size: 13px; }
/* A click or a long press selects the whole path; a line of it ends after a folder. */
code { display: block; margin-top: 2px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: var(--p-text-color); -webkit-user-select: all; user-select: all; }
code span { display: inline-block; max-width: 100%; overflow-wrap: anywhere; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
`

export class FirstRunResumeElement extends HTMLElement {
  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${tokens}${controls}${focus}${STYLE}</style>
<section>
  <h2>Your workspace is ready</h2>
  <p>Name it, add a logo, connect an AI model, review the modules or connect an external agent. Every item is optional. This is offered at each sign-in until you finish or skip it.</p>
  <div class="note"><p>Keep the terminal that started KickSide open: it runs only while the terminal does, and Ctrl+C stops it.<span></span></p></div>
  <div class="actions">
    <button type="button" class="kx-btn kx-btn-primary lg kx-focus-outline" data-action="open">Open the checklist</button>
    <button type="button" class="kx-btn kx-btn-ghost lg kx-focus-outline" data-action="later">Later</button>
  </div>
</section>`
    // The splash host dismisses the dialog and opens the path.
    root.querySelector('[data-action="open"]')!.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('navigate', { detail: { path: RESUME_PATH } }))
    })
    // Later closes the dialog; the workspace offers it again at the next sign-in
    // until the administrator finishes or skips setup.
    root.querySelector('[data-action="later"]')!.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('done', { detail: { status: 'skipped' } }))
    })
  }

  async connectedCallback() {
    try {
      const { data } = await api.get<{ start_again?: StartAgain }>(SETUP)
      if (data.start_again) this.showStartAgain(data.start_again)
    } catch (cause) {
      console.warn('[first-run] how to start KickSide again could not be read', cause)
    }
  }

  private showStartAgain({ start, data }: StartAgain) {
    const note = this.shadowRoot!.querySelector('.note')!
    note.querySelector('span')!.textContent = ` To start it again, ${start}.`
    if (!data) return
    const folder = document.createElement('code')
    folder.append(...data.split(/(?<=[/\\])/).map(part => Object.assign(document.createElement('span'), { textContent: part })))
    const line = document.createElement('p')
    line.append('Your data is in this folder, keep it:', folder)
    note.replaceChildren(note.firstElementChild!, line)
  }
}

export async function webComponent() {
  return FirstRunResumeElement
}

// The host appends this entry with its declared tag and waits for the define.
define(import.meta.url, FirstRunResumeElement)
