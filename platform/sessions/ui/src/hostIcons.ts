// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { addCollection } from '@iconify/vue'
import hostIcons from 'virtual:sessions-host-icons'

// Register the Tabler glyphs used by host-mounted sessions web components
// synchronously before first render so @iconify/vue never falls back to the
// public Iconify CDN in the top-level Facade window.
let registered = false

export { hostIcons }

export function registerHostIcons(): void {
  if (registered) return
  addCollection(hostIcons)
  registered = true
}
