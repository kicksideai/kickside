import { addCollection, addIcon } from '@iconify/vue'
import tabler from '@iconify-json/tabler/icons.json'

// @iconify-json/tabler does not include tabler:brand-kubernetes; register the
// local 24x24 helm-wheel stroke glyph so providers using it render offline.
export const KUBERNETES_ICON_NAME = 'tabler:brand-kubernetes'
const KUBERNETES_ICON = {
  width: 24,
  height: 24,
  body: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V2.5M13.7 10.6L19.4 6.1M14.1 12.5L21.3 14.1M13 14L16.1 20.6M11 14L7.9 20.6M9.9 12.5L2.7 14.1M10.3 10.6L4.6 6.1"/></g>',
}

export type CustomIcon = {
  body: string
  width?: number
  height?: number
  left?: number
  top?: number
  rotate?: number
  hFlip?: boolean
  vFlip?: boolean
}

export function registerShellIcons(customIcons?: Record<string, CustomIcon>) {
  addCollection(tabler)
  addIcon(KUBERNETES_ICON_NAME, KUBERNETES_ICON)
  if (customIcons) addCollection({ prefix: 'custom', icons: customIcons })
}
