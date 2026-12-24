// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Lightweight injection seam connecting VueFlow WorkflowNode cards with the canvas's
// interactive port popover and node hover spotlighting without prop-drilling.

import type { InjectionKey, Ref } from 'vue'

export interface PortAnchorRect {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

export interface CanvasPortInteraction {
  activePortKey: Ref<string | null>
  hoveredNodeId: Ref<string | null>
  onPortClick: (nodeId: string, portId: string, rect: PortAnchorRect) => void
  onNodeHover: (nodeId: string | null) => void
}

export const CANVAS_PORT_INTERACTION_KEY: InjectionKey<CanvasPortInteraction> = Symbol('wf-canvas-port-interaction')
