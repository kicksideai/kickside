// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// Gives text that the layout cuts (ellipsis, clipping or a line clamp) its full text as a
// tooltip, and gives the element its own tooltip back (or none) while the text fits. Use it on every element
// that carries `kx-cut` or `kx-clamp-2`, or any other rule that truncates text:
//
//   <span v-cut-title class="kx-cut">{{ name }}</span>
//
// The optional binding value replaces the element's own text as the tooltip.
import type { Directive } from 'vue'

const OWN = 'data-kx-cut-title'

interface Watched extends HTMLElement {
  __kxCut?: { observer: ResizeObserver | null; text: string | undefined }
}

export function isCut(el: HTMLElement): boolean {
  if (el.scrollWidth > el.clientWidth + 1) return true
  return el.scrollHeight > el.clientHeight + 1
}

export function syncCutTitle(el: HTMLElement, text?: string): void {
  const full = (text ?? el.textContent ?? '').replace(/\s+/g, ' ').trim()
  if (full && isCut(el)) {
    if (!el.hasAttribute(OWN)) el.setAttribute(OWN, el.getAttribute('title') ?? '')
    el.setAttribute('title', full)
  } else if (el.hasAttribute(OWN)) {
    const written = el.getAttribute(OWN) ?? ''
    if (written) el.setAttribute('title', written)
    else el.removeAttribute('title')
    el.removeAttribute(OWN)
  }
}

export const vCutTitle: Directive<HTMLElement, string | undefined> = {
  mounted(el: Watched, binding) {
    const state = { observer: null as ResizeObserver | null, text: binding.value }
    el.__kxCut = state
    if (typeof ResizeObserver !== 'undefined') {
      state.observer = new ResizeObserver(() => syncCutTitle(el, state.text))
      state.observer.observe(el)
    }
    syncCutTitle(el, state.text)
  },
  updated(el: Watched, binding) {
    const state = el.__kxCut
    if (state) state.text = binding.value
    syncCutTitle(el, binding.value)
  },
  unmounted(el: Watched) {
    el.__kxCut?.observer?.disconnect()
    delete el.__kxCut
  },
}
