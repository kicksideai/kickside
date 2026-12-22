// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import stylesText from './approval_item.css?inline'
import ApprovalItem from './app/ApprovalItem.vue'
import type { ApprovalItemProps } from './app/ApprovalItem.vue'

// Body of a tool approval Inbox item. The Inbox sets the attributes from the
// item and keeps them current; its own header and footer carry the title and
// the Approve / Reject actions.
class KicksideToolApprovalItemElement extends WippyVueElement<ApprovalItemProps> {
  static get wippyConfig(): WippyElementConfig<ApprovalItemProps> {
    return {
      propsSchema: {
        type: 'object',
        properties: {
          'item-id': { type: 'string' },
          content: { type: 'string' },
          'data-meta': { type: 'string' },
          'data-status': { type: 'string' },
          'data-action': { type: 'string' },
          'data-created-at': { type: 'string' },
          'data-resolved-at': { type: 'string' },
        },
      } as WippyPropsSchema,
      hostCssKeys: [],
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return { rootComponent: ApprovalItem }
  }
}

export async function webComponent() {
  return KicksideToolApprovalItemElement
}

define(import.meta.url, KicksideToolApprovalItemElement)
