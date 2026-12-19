// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The welcome element that offers the checklist of unfinished setup items, as a splash step and as the Finish setup
// surface of the navigation. The host mounts it by tag and opens the path its
// navigate event names.
import { define, host } from '@wippy-fe/proxy'
import tokens from '@kickside/ui-kit/kx-tokens.css?inline'
import controls from '@kickside/ui-kit/kx-controls.css?inline'
import focus from '@kickside/ui-kit/focus.css?inline'

export const RESUME_PATH = '/setup/continue'

const STYLE = `
:host { display: block; }
section { display: grid; gap: 12px; justify-items: start; font-family: var(--kx-font-body); color: var(--p-text-color); }
:host(:not([splash-id])) section { max-width: 640px; padding: 40px 32px; }
h2 { margin: 0; font-family: var(--kx-font-heading); font-size: 20px; line-height: 1.3; }
p { margin: 0; color: var(--p-text-muted-color); line-height: 1.55; }
.note { font-size: 13px; }
:host(:not([splash-id])) [data-action="later"] { display: none; }
code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; overflow-wrap: anywhere; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
`

export class FirstRunResumeElement extends HTMLElement {
  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${tokens}${controls}${focus}${STYLE}</style>
<section>
  <h2>Your workspace is ready</h2>
  <p>Name it, add a logo, connect an AI model, review the modules or connect an external agent. Every item is optional and can wait.</p>
  <p class="note">Keep the terminal that started KickSide open: it runs only while the terminal does, and Ctrl+C stops it. To start it again, run <code>wippy run kickside/kickside -c --profile quickstart</code> in the same folder.</p>
  <div class="actions">
    <button type="button" class="kx-btn kx-btn-primary lg kx-focus-outline" data-action="open">Open the checklist</button>
    <button type="button" class="kx-btn kx-btn-ghost lg kx-focus-outline" data-action="later">Later</button>
  </div>
</section>`
    // The splash host dismisses the dialog and opens the path; on the navigation
    // surface the element asks the Web Host, which renders the setup page.
    root.querySelector('[data-action="open"]')!.addEventListener('click', () => {
      if (this.hasAttribute('splash-id')) this.dispatchEvent(new CustomEvent('navigate', { detail: { path: RESUME_PATH } }))
      else host.navigate(RESUME_PATH)
    })
    // Later closes the splash dialog, where the host sets splash-id; the Finish
    // setup entry of the navigation stays. The navigation surface has no Later.
    root.querySelector('[data-action="later"]')!.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('done', { detail: { status: 'skipped' } }))
    })
  }

  // The navigation surface host waits for this event before it counts the element as mounted.
  connectedCallback() {
    this.dispatchEvent(new Event('load'))
  }
}

export async function webComponent() {
  return FirstRunResumeElement
}

// The host appends this entry with its declared tag and waits for the define.
define(import.meta.url, FirstRunResumeElement)
