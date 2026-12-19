// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export function dialogControls(root: Element | ShadowRoot): HTMLElement[] {
  const controls: HTMLElement[] = []
  for (const child of root.children) {
    if (child instanceof HTMLElement && child.matches('button, input, select, textarea, a[href], summary, [tabindex], [contenteditable="true"]')
      && child.tabIndex >= 0 && !child.matches(':disabled') && child.checkVisibility({ visibilityProperty: true })) {
      controls.push(child)
    }
    const assigned = child instanceof HTMLSlotElement ? child.assignedElements({ flatten: true }) : []
    if (assigned.length) {
      for (const element of assigned) {
        if (element instanceof HTMLElement && element.tabIndex >= 0 && !element.matches(':disabled')
          && element.checkVisibility({ visibilityProperty: true })) controls.push(element)
        controls.push(...dialogControls(element.shadowRoot || element))
      }
    } else controls.push(...dialogControls(child.shadowRoot || child))
  }
  return controls
}

export function cycleDialogTab(event: KeyboardEvent) {
  if (event.key !== 'Tab' || event.defaultPrevented) return
  const dialog = event.currentTarget
  if (!(dialog instanceof HTMLDialogElement)) return
  const path = event.composedPath()
  // A contributed action can open a dialog of its own.
  const owner = path.find(node => node instanceof Element && node.matches('dialog[open], [role="dialog"][aria-modal="true"]'))
  if (owner !== dialog) return
  const controls = dialogControls(dialog)
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (event.shiftKey && path[0] === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && path[0] === last) {
    event.preventDefault()
    first.focus()
  }
}

function deepAll(root: Element | ShadowRoot, selector: string): HTMLElement[] {
  const found: HTMLElement[] = []
  for (const child of root.children) {
    if (child instanceof HTMLElement && child.matches(selector) && !child.matches(':disabled')) found.push(child)
    found.push(...deepAll(child.shadowRoot || child, selector))
  }
  return found
}

// The first stop of a dialog: the element its content marks with the standard
// autofocus attribute, else the first field, else the first control. The
// dialog's own close button is never the first stop.
export function initialDialogTarget(dialog: HTMLElement): HTMLElement | null {
  const usable = (element: HTMLElement) => !element.classList.contains('sp-close') && element.checkVisibility({ visibilityProperty: true })
  return deepAll(dialog, '[autofocus]').find(usable)
    ?? deepAll(dialog, 'input:not([type="hidden"]), select, textarea').find(usable)
    ?? dialogControls(dialog).find(usable)
    ?? null
}
