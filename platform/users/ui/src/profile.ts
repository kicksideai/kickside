import { WippyVueElement, define } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import Profile from './app/profile.vue'
import type { ProfileEvents, ProfileProps } from './app/useProfile.ts'
import stylesText from './profile.css?inline'

// kickside-profile — the self-service account element, built as its own bundle
// (profile.js) and registered as its own view.component. It reads the current user
// from GET /user/me and writes editable fields via PUT /user/me. With `base-path`
// it is a tab of the Profile page and emits `dirty-change`; without it, it is a
// popup that owns its full modal chrome and emits `close`. A successful save emits
// `updated`. No props are required.

const PROPS_SCHEMA = {
  type: 'object',
  properties: {
    config: {
      type: 'object',
      description: 'Optional: { readonly } to force the read-only view of the popup.',
    },
    'base-path': {
      type: 'string',
      description: 'Address of the page the element fills. Without it the element opens as a popup.',
    },
    route: { type: 'string', description: 'Address below base-path.' },
  },
} as unknown as WippyPropsSchema

class KicksideProfileElement extends WippyVueElement<ProfileProps, ProfileEvents> {
  static get wippyConfig(): WippyElementConfig<ProfileProps> {
    return {
      propsSchema: PROPS_SCHEMA,
      hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const,
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return { rootComponent: Profile, plugins: [PrimeVuePlugin] }
  }
}

export async function webComponent() {
  return KicksideProfileElement
}

define(import.meta.url, KicksideProfileElement)
