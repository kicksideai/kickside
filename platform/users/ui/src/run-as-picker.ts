import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'

import stylesText from './run-as-picker.css?inline'
interface Props { value?: string; root?: string; disabled?: boolean; defaultMe?: boolean }
interface Events {
  'config-changed': { principal: { kind: 'user'; id: string }; label: string }
  load: undefined
  error: { message: string; error: unknown }
}
const propsSchema = { type: 'object', properties: {
  value: { type: 'string', default: '' }, root: { type: 'string', default: '' },
  disabled: { type: 'boolean', default: false },
  'default-me': { type: 'boolean', default: false },
} } as WippyPropsSchema


class KicksideRunAsPickerElement extends WippyVueElement<Props, Events> {
  static get wippyConfig(): WippyElementConfig<Props> {
    return { propsSchema, hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const, inlineCss: stylesText }
  }
  static get vueConfig() { return lazyVueConfig(() => import('./app/RunAsPickerElement.vue').then(module => ({ rootComponent: module.default })), { surface: 'compact', loading: 'Loading run-as picker…', failed: 'Could not load the run-as picker. Reload the page to try again.', delay: 200, timeout: 30000 }) }
}
export async function webComponent() { return KicksideRunAsPickerElement }
define(import.meta.url, KicksideRunAsPickerElement)
