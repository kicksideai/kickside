// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { WfDoc } from '../types'
import { buildDragSnapCache, findSnapGuides } from './canvas-drag-snap'

function docWithTwoNodes(): WfDoc {
  return {
    nodes: {
      a: { id: 'a', kind: 'block', title: 'Alpha' },
      b: { id: 'b', kind: 'block', title: 'Beta' },
    },
    edges: {},
    notes: {},
    positions: {
      a: { x: 100, y: 100 },
      b: { x: 100, y: 300 },
    },
    viewport: null,
    direction: 'TB',
    params: {},
    labels: [],
    headSeq: 0,
    definitionEditSeq: 0,
    canUndo: false,
    canRedo: false,
  }
}

describe('canvas-drag-snap', () => {
  it('caches non-dragged node centers once and resolves screen-space snap guides per frame', () => {
    const doc = docWithTwoNodes()
    const cache = buildDragSnapCache(doc, 'TB', new Set(['b']))
    expect(cache).toHaveLength(1)
    expect(cache[0].id).toBe('a')

    const dims = { width: 268, height: 96 }
    const vp = { x: 20, y: 40, zoom: 1.5 }

    // Within 10px of node a's center X (100 + 134 = 234), outside Y threshold.
    const snappedX = findSnapGuides('b', { x: 105, y: 300 }, dims, vp, cache)
    expect(snappedX.x).toBe(cache[0].cx * 1.5 + 20)
    expect(snappedX.y).toBeNull()

    // Outside both thresholds -> no guides.
    const none = findSnapGuides('b', { x: 350, y: 300 }, dims, vp, cache)
    expect(none).toEqual({ x: null, y: null })
  })
})
