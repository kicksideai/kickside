// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { autoLayout, nodeDimensionsFor } from './graph-sync'
import {
  BASE_NODE_HEIGHT,
  BASE_NODE_WIDTH,
  PORT_GAP,
  PORT_LABEL_MIN_WIDTH,
  PORT_NODE_MAX_WIDTH,
  PORT_ROW_GUTTER,
  PORT_ROW_HEIGHT,
  nodeDimensionsForPorts,
} from './node-geometry'
import { registerBlocks } from '../domain/node-policy'
import { emptyDoc } from './sync'

describe('node outcome capacity', () => {
  it('keeps standard cards wide enough for readable titles and wraps larger declarations predictably', () => {
    expect(nodeDimensionsForPorts([{ id: '', label: '' }]).width).toBe(BASE_NODE_WIDTH)
    expect(nodeDimensionsForPorts([{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }]).width).toBe(BASE_NODE_WIDTH)
    expect(nodeDimensionsForPorts(Array.from({ length: 4 }, (_, i) => ({ id: `p${i}`, label: `Outcome ${i}` }))).width).toBe(290)
    expect(nodeDimensionsForPorts(Array.from({ length: 8 }, (_, i) => ({ id: `p${i}`, label: `Outcome ${i}` }))).width).toBe(290)
    expect(nodeDimensionsForPorts(Array.from({ length: 12 }, (_, i) => ({ id: `p${i}`, label: `Outcome ${i}` }))).width).toBe(290)
  })

  it.each([1, 2, 4, 8, 12])('reserves non-overlapping docked cells for every one of %i outcomes', (count) => {
    const geometry = nodeDimensionsForPorts(Array.from({ length: count }, (_, i) => ({ id: `p${i}`, label: `Outcome ${i}` })))
    expect(geometry.width).toBeLessThanOrEqual(PORT_NODE_MAX_WIDTH)
    expect(geometry.cellWidth).toBeGreaterThanOrEqual(PORT_LABEL_MIN_WIDTH)
    expect(geometry.rows * geometry.columns).toBeGreaterThanOrEqual(count)
    expect(geometry.height).toBe(BASE_NODE_HEIGHT + (geometry.rows - 1) * PORT_ROW_HEIGHT)
    const occupiedWidth = PORT_ROW_GUTTER + geometry.columns * geometry.cellWidth + (geometry.columns - 1) * PORT_GAP
    expect(occupiedWidth).toBeLessThanOrEqual(geometry.width)
  })

  it('includes the clickable Failed pill cleanly inside the docked grid rows', () => {
    const ports = Array.from({ length: 12 }, (_, i) => ({ id: `p${i}`, label: `Outcome ${i}` }))
    const geometry = nodeDimensionsForPorts(ports, true)
    expect(geometry.columns).toBe(4)
    expect(geometry.rows).toBe(4) // 13 total pills across 4 columns
    expect(geometry.width).toBeLessThanOrEqual(PORT_NODE_MAX_WIDTH)
    expect(geometry.height).toBe(BASE_NODE_HEIGHT + 3 * PORT_ROW_HEIGHT)
  })

  it.each(['TB', 'LR'] as const)('keeps mixed-height multi-port cards disjoint in %s auto layout', (direction) => {
    const doc = emptyDoc()
    const counts = [1, 2, 4, 8, 12]
    doc.nodes = {
      root: { id: 'root', title: 'Root', kind: 'start' } as never,
    }
    doc.edges = {}
    for (const count of counts) {
      const ref = `test.blocks:layout_geometry_${direction}_${count}`
      registerBlocks([{ id: ref, label: `${count} routes`, ports: Array.from({ length: count }, (_, i) => ({ id: `p${i}`, label: `Port ${i}` })) }])
      const id = `n${count}`
      doc.nodes[id] = { id, title: `${count} outcomes`, kind: 'block', ref } as never
      doc.edges[`e${count}`] = { id: `e${count}`, source_id: 'root', target_id: id } as never
    }
    const positions = autoLayout(doc, direction)
    const ids = Object.keys(doc.nodes)
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      const a = positions[ids[i]], b = positions[ids[j]]
      const ad = nodeDimensionsFor(doc.nodes[ids[i]]), bd = nodeDimensionsFor(doc.nodes[ids[j]])
      const overlapX = Math.max(0, Math.min(a.x + ad.width, b.x + bd.width) - Math.max(a.x, b.x))
      const overlapY = Math.max(0, Math.min(a.y + ad.height, b.y + bd.height) - Math.max(a.y, b.y))
      expect(overlapX * overlapY, `${ids[i]} overlaps ${ids[j]}`).toBe(0)
    }
  })

  it.each([
    ['TB', 1318, 900], ['LR', 1318, 900],
    ['TB', 798, 740], ['LR', 798, 740],
    ['TB', 338, 680], ['LR', 338, 680],
    ['TB', 178, 640], ['LR', 178, 640],
  ] as const)('packs disconnected mixed cards within the readable %s canvas at %ipx', (direction, width, height) => {
    const doc = emptyDoc()
    for (const count of [1, 2, 4, 8, 12]) {
      const ref = `test.blocks:bounded_${direction}_${width}_${count}`
      registerBlocks([{ id: ref, label: `${count} routes`, ports: Array.from({ length: count }, (_, i) => ({ id: `p${i}`, label: `Port ${i}` })) }])
      doc.nodes[`n${count}`] = { id: `n${count}`, title: `${count} outcomes`, kind: 'block', ref } as never
    }
    const minZoom = 0.55
    const positions = autoLayout(doc, direction, { width, height, minZoom })
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (const [id, p] of Object.entries(positions)) {
      const d = nodeDimensionsFor(doc.nodes[id])
      minX = Math.min(minX, p.x); minY = Math.min(minY, p.y)
      maxX = Math.max(maxX, p.x + d.width); maxY = Math.max(maxY, p.y + d.height)
    }
    expect((maxX - minX) * minZoom).toBeLessThanOrEqual(width)
    expect((maxY - minY) * minZoom).toBeLessThanOrEqual(height)
  })
})
