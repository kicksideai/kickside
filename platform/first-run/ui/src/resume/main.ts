// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The splash step that offers the checklist of unfinished setup items. The
// splash host mounts it by tag and opens the path its navigate event names.
import { define } from '@wippy-fe/proxy'
import tokens from '@kickside/ui-kit/kx-tokens.css?inline'
import controls from '@kickside/ui-kit/kx-controls.css?inline'
import focus from '@kickside/ui-kit/focus.css?inline'

export const RESUME_PATH = '/setup/continue'

const STYLE = `
:host { display: block; }
section { display: grid; gap: 12px; justify-items: start; font-family: var(--kx-font-body); color: var(--p-text-color); }
h2 { margin: 0; font-family: var(--kx-font-heading); font-size: 20px; line-height: 1.3; }
p { margin: 0; color: var(--p-text-muted-color); line-height: 1.55; }
.kx-btn { margin-top: 4px; }
`

export class FirstRunResumeElement extends HTMLElement {
  constructor() {
    super()
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${tokens}${controls}${focus}${STYLE}</style>
<section>
  <h2>Your workspace is ready</h2>
  <p>Name it, add a logo, connect an AI model, review the modules or connect an external agent. Every item is optional and can wait.</p>
  <button type="button" class="kx-btn kx-btn-primary lg kx-focus-outline">Open the checklist</button>
</section>`
    root.querySelector('button')!.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('navigate', { detail: { path: RESUME_PATH } }))
    })
  }
}

export async function webComponent() {
  return FirstRunResumeElement
}

// The host appends this entry with its declared tag and waits for the define.
define(import.meta.url, FirstRunResumeElement)
