// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { Position } from '@vue-flow/core'
import { buildRoutedEdgePath, classifyEdgeTone } from './edge-routing'
import { buildFlowData } from './graph-projection'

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

  it('does not hijack long normal result edges into right-side orthogonal bypass lanes', () => {
    const doc = {
      id: 'w1',
      title: 'Fan-in',
      description: '',
      head_seq: 1,
      nodes: {
        start: { id: 'start', kind: 'start', title: 'Start', config: {} },
        s1: { id: 's1', kind: 'block', title: 'Page 1', ref: 'x:a', config: {} },
        s2: { id: 's2', kind: 'block', title: 'Page 2', ref: 'x:b', config: {} },
        s3: { id: 's3', kind: 'block', title: 'Page 3', ref: 'x:c', config: {} },
        join: { id: 'join', kind: 'combine', title: 'Join', config: {} },
        cond: { id: 'cond', kind: 'branch', title: 'Check', config: {} },
        finish: { id: 'finish', kind: 'finish', title: 'Finish', config: {} },
      },
      edges: {
        e1: { id: 'e1', source_id: 's1', source_port: 'result', target_id: 'join' },
        e2: { id: 'e2', source_id: 's2', source_port: 'result', target_id: 'join' },
        e_false: { id: 'e_false', source_id: 'cond', source_port: 'false', target_id: 'finish' },
      },
      notes: {},
      positions: {
        start: { x: 200, y: 0 },
        s1: { x: 200, y: 100 },
        s2: { x: 200, y: 260 },
        s3: { x: 200, y: 420 },
        join: { x: 200, y: 600 },
        cond: { x: 520, y: 100 },
        finish: { x: 520, y: 600 },
      },
      layout: { direction: 'TB' },
    } as unknown as Parameters<typeof buildFlowData>[0]

    const { flowEdges } = buildFlowData(doc)
    const byId = new Map(flowEdges.map((e) => [e.id, e]))
    expect(byId.get('e1')?.data?.bypassLaneX).toBeUndefined()
    expect(byId.get('e2')?.data?.bypassLaneX).toBeUndefined()
    expect(byId.get('e_false')?.data?.bypassLaneX).toBeTypeOf('number')
  })
})
