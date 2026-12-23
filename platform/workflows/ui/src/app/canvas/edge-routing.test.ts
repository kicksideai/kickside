// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { Position } from '@vue-flow/core'
import { buildRoutedEdgePath, classifyEdgeTone } from './edge-routing'

describe('edge-routing orthogonal bus & semantic tones', () => {
  it('classifies failed/error/branch/review ports cleanly', () => {
    expect(classifyEdgeTone('failed')).toBe('err')
    expect(classifyEdgeTone('result', 'error')).toBe('err')
    expect(classifyEdgeTone('true')).toBe('ok')
    expect(classifyEdgeTone('false')).toBe('false')
    expect(classifyEdgeTone('reject')).toBe('reject')
  })

  it('routes failed edges via an orthogonal rounded-corner vertical bus into Error left socket', () => {
    const routed = buildRoutedEdgePath({
      sourceX: 280,
      sourceY: 420,
      sourcePosition: Position.Bottom,
      targetX: 540,
      targetY: 360,
      targetPosition: Position.Left,
      tone: 'err',
      busX: 480,
    })
    expect(routed.isBus).toBe(true)
    expect(routed.path).toContain('Q ')
    expect(routed.path).toContain('L 540 360')
  })

  it('routes long bypass edges cleanly around the central spine into Finish top socket', () => {
    const routed = buildRoutedEdgePath({
      sourceX: 300,
      sourceY: 260,
      sourcePosition: Position.Bottom,
      targetX: 240,
      targetY: 740,
      targetPosition: Position.Top,
      tone: 'false',
      bypassLaneX: 450,
      bypassLandOffset: 24,
    })
    expect(routed.isBus).toBe(true)
    expect(routed.path).toContain('Q 450')
    expect(routed.path).toContain('L 240 740')
  })

  it('uses smooth Bezier curves for direct vertical spine connections', () => {
    const routed = buildRoutedEdgePath({
      sourceX: 200,
      sourceY: 100,
      sourcePosition: Position.Bottom,
      targetX: 200,
      targetY: 180,
      targetPosition: Position.Top,
      tone: 'ok',
    })
    expect(routed.isBus).toBe(false)
    expect(routed.path).toContain('C')
  })
})
