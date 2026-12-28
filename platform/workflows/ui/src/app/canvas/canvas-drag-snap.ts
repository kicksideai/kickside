// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Cached node center-box index for 60fps drag alignment snap guides.
// Built once on drag-start instead of recomputing Dagre / resolvePositions()
// on every pointermove frame.

import type { LayoutDirection, WfDoc } from '../types'
import { nodeDimensionsFor, resolvePositions } from '../mapping/graph-sync'

export interface DragSnapBox {
  id: string
  cx: number
  cy: number
}

export interface DragViewport {
  x: number
  y: number
  zoom: number
}

export interface SnapGuideScreen {
  x: number | null
  y: number | null
}

export function buildDragSnapCache(
  doc: WfDoc,
  direction: LayoutDirection,
  excludeIds: ReadonlySet<string> = new Set(),
): DragSnapBox[] {
  const positions = resolvePositions(doc, direction)
  const boxes: DragSnapBox[] = []
  for (const [id, point] of Object.entries(positions)) {
    if (excludeIds.has(id)) continue
    const node = doc.nodes[id]
    if (!node) continue
    const dims = nodeDimensionsFor(node)
    boxes.push({
      id,
      cx: point.x + dims.width / 2,
      cy: point.y + dims.height / 2,
    })
  }
  return boxes
}

export function findSnapGuides(
  draggedId: string,
  position: { x: number; y: number },
  dims: { width: number; height: number },
  viewport: DragViewport,
  cache: readonly DragSnapBox[],
  threshold = 10,
): SnapGuideScreen {
  const cx = position.x + dims.width / 2
  const cy = position.y + dims.height / 2
  let snapX: number | null = null
  let snapY: number | null = null
  for (let i = 0; i < cache.length; i++) {
    const box = cache[i]
    if (box.id === draggedId) continue
    if (snapX === null && Math.abs(cx - box.cx) <= threshold) {
      snapX = box.cx * viewport.zoom + viewport.x
    }
    if (snapY === null && Math.abs(cy - box.cy) <= threshold) {
      snapY = box.cy * viewport.zoom + viewport.y
    }
    if (snapX !== null && snapY !== null) break
  }
  return { x: snapX, y: snapY }
}
