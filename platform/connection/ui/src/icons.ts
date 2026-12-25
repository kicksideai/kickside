// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { addIcon, getIcon } from '@iconify/vue'

// @iconify-json/tabler does not ship tabler:brand-kubernetes. Register the
// 24x24 helm-wheel stroke glyph locally so every surface renders it offline.
export const KUBERNETES_ICON_NAME = 'tabler:brand-kubernetes'
export const KUBERNETES_ICON = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V2.5M13.7 10.6L19.4 6.1M14.1 12.5L21.3 14.1M13 14L16.1 20.6M11 14L7.9 20.6M9.9 12.5L2.7 14.1M10.3 10.6L4.6 6.1"/></g>',
}

export function registerConnectionIcons() {
  if (!getIcon(KUBERNETES_ICON_NAME)) {
    addIcon(KUBERNETES_ICON_NAME, KUBERNETES_ICON)
  }
}
