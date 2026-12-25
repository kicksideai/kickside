// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { addCollection } from '@iconify/vue'
import hostIcons from 'virtual:sessions-host-icons'

// Register the Tabler glyphs used by host-mounted sessions web components
// synchronously before first render so neither @iconify/vue nor <iconify-icon>
// falls back to the public Iconify CDN in the top-level Facade window.
let registered = false

export { hostIcons }

type IconifyElementCtor = CustomElementConstructor & {
  addCollection?: (data: typeof hostIcons) => unknown
}

function registerOnIconifyElement(): void {
  if (typeof customElements === 'undefined') return
  const apply = (ctor?: IconifyElementCtor) => {
    if (ctor && typeof ctor.addCollection === 'function') ctor.addCollection(hostIcons)
  }
  const existing = customElements.get('iconify-icon') as IconifyElementCtor | undefined
  if (existing) {
    apply(existing)
    return
  }
  if (typeof customElements.whenDefined === 'function') {
    void customElements.whenDefined('iconify-icon').then(ctor => apply(ctor as IconifyElementCtor)).catch(() => {})
  }
}

export function registerHostIcons(): void {
  if (registered) return
  addCollection(hostIcons)
  registerOnIconifyElement()
  registered = true
}
