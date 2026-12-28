import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'

import type { ComponentProps } from './types.ts'
import type { Events } from './constants.ts'
import stylesText from './styles.css?inline'
import pkg from '../package.json'

const BINDING_CONFIG_TAG = 'kickside-automation-binding-config'

class KicksideAutomationElement extends WippyVueElement<ComponentProps, Events> {
  static get wippyConfig(): WippyElementConfig<ComponentProps> {
    return {
      propsSchema: pkg.wippy.props as WippyPropsSchema,
      hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const,
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return {
      ...lazyVueConfig(() => import('./lazy-mount').then((module) => module.mountConfig), { surface: 'page', loading: 'Loading…', failed: 'Could not load Automations. Reload the page to try again.', timeout: 30000 }),
    }
  }

  override connectedCallback() {
    if (this.tagName.toLowerCase() === BINDING_CONFIG_TAG && !this.hasAttribute('mode')) {
      this.setAttribute('mode', 'create')
    }
    super.connectedCallback()
  }
}

export async function webComponent() {
  return KicksideAutomationElement
}

define(import.meta.url, KicksideAutomationElement)
