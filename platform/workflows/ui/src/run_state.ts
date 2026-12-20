// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import stylesText from './run-state.css?inline'

// A run in the chat: the component tag artifact a run started from a chat carries
// (kickside.workflows.runs:run_state_artifact). It reads the run's state itself and
// follows the run's dataflow events, so the tag needs only these props.
const config = lazyVueConfig(
  () => import('./app/run-state/RunState.vue').then(({ default: rootComponent }) => ({ rootComponent })),
  { surface: 'compact', loading: 'Loading the run…', failed: 'Could not show this run. Reload the page to try again.' },
)

interface Props {
  'dataflow-id'?: string
  'run-id'?: string
  'workflow-id'?: string
  title?: string
}

const PROPS_SCHEMA: WippyPropsSchema = {
  type: 'object',
  properties: {
    'dataflow-id': { type: 'string' },
    'run-id': { type: 'string' },
    'workflow-id': { type: 'string' },
    title: { type: 'string' },
  },
}

class KicksideRunStateElement extends WippyVueElement<Props, Record<string, never>> {
  static get wippyConfig(): WippyElementConfig<Props> {
    return {
      propsSchema: PROPS_SCHEMA,
      hostCssKeys: ['themeConfigUrl'] as const,
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return config
  }
}

export async function webComponent() {
  return KicksideRunStateElement
}

define(import.meta.url, KicksideRunStateElement)
