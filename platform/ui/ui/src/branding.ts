// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types.ts'
import type { BrandingEvents } from './constants.ts'

import stylesText from './styles.css?inline'

// Separate entry point for the branding form element: the host loads a
// view.component's entry module and uses its webComponent() export, so this
// tag ships its own module next to the full Appearance surface.
class KicksideAppearanceBrandingElement extends WippyVueElement<ComponentProps, BrandingEvents> {
  static get wippyConfig(): WippyElementConfig<ComponentProps> {
    return {
      propsSchema: { type: 'object', properties: {} } as WippyPropsSchema,
      hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const,
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return lazyVueConfig(() => import('./app/BrandingSetup.vue').then(module => ({ rootComponent: module.default })), { surface: 'compact', loading: 'Loading…', failed: 'Could not load the logo and layout settings. Reload the page to try again.', delay: 200, timeout: 30000 })
  }
}

export async function webComponent() {
  return KicksideAppearanceBrandingElement
}

define(import.meta.url, KicksideAppearanceBrandingElement)
