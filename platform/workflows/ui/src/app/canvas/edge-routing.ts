// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure orthogonal rounded-corner bus routing and semantic tone classification for workflow edges.
// Keeps failure routes on a dedicated right-hand bus entering Error's left socket and routes
// long bypass edges (such as FALSE -> Finish) cleanly outside the central node spine.

import { Position, getBezierPath } from '@vue-flow/core'
import { isFailedSourcePort } from '../domain/node-policy'
import { portTone, type PortTone } from '../nodes/node-summary'

export type EdgeTone = PortTone

export function classifyEdgeTone(sourcePort?: string, targetKind?: string): EdgeTone {
  if (isFailedSourcePort(sourcePort) || targetKind === 'error') return 'err'
  return portTone(sourcePort)
}

export interface RoutedEdgeParams {
  sourceX: number
  sourceY: number
  sourcePosition: Position
  targetX: number
  targetY: number
  targetPosition: Position
  curvature?: number
  tone?: EdgeTone
  busX?: number
  bypassLaneX?: number
  bypassLandOffset?: number
}

export interface RoutedEdgeResult {
  path: string
  labelX: number
  labelY: number
  isBus: boolean
}

function roundedOrthogonalToLeft(
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  busX: number,
): RoutedEdgeResult {
  const r = 10
  const dropY = sy + 14
  const laneX = Math.max(busX, sx + r * 2)
  const dy = ty - dropY
  const dySign = dy >= 0 ? 1 : -1

  // If the target's left socket aligns almost horizontally with the port drop, make one smooth bend.
  if (Math.abs(dy) < r * 2) {
    const cornerY = ty
    const bendR = Math.min(r, Math.max(4, Math.abs(cornerY - sy) / 2))
    const path = `M ${sx} ${sy} L ${sx} ${cornerY - bendR} Q ${sx} ${cornerY} ${sx + bendR} ${cornerY} L ${tx} ${ty}`
    return { path, labelX: (sx + tx) / 2, labelY: cornerY, isBus: true }
  }

  // If target is to the right of the bus lane, go right along dropY -> vertical along laneX -> horizontal into left socket.
  const endDir = tx >= laneX ? 1 : -1
  const path = [
    `M ${sx} ${sy}`,
    `L ${sx} ${dropY - r}`,
    `Q ${sx} ${dropY} ${sx + r} ${dropY}`,
    `L ${laneX - r} ${dropY}`,
    `Q ${laneX} ${dropY} ${laneX} ${dropY + dySign * r}`,
    `L ${laneX} ${ty - dySign * r}`,
    `Q ${laneX} ${ty} ${laneX + endDir * r} ${ty}`,
    `L ${tx} ${ty}`,
  ].join(' ')
  return {
    path,
    labelX: laneX,
    labelY: (dropY + ty) / 2,
    isBus: true,
  }
}

function roundedOrthogonalBypassToTop(
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  laneX: number,
  landOffset = 20,
): RoutedEdgeResult {
  const r = 10
  const dropY = sy + 14
  const landY = ty - Math.max(16, landOffset)
  if (landY <= dropY + r * 2) {
    const [path, labelX, labelY] = getBezierPath({
      sourceX: sx,
      sourceY: sy,
      sourcePosition: Position.Bottom,
      targetX: tx,
      targetY: ty,
      targetPosition: Position.Top,
    })
    return { path, labelX, labelY, isBus: false }
  }

  const outDir = laneX >= sx ? 1 : -1
  const inDir = tx >= laneX ? 1 : -1
  const path = [
    `M ${sx} ${sy}`,
    `L ${sx} ${dropY - r}`,
    `Q ${sx} ${dropY} ${sx + outDir * r} ${dropY}`,
    `L ${laneX - outDir * r} ${dropY}`,
    `Q ${laneX} ${dropY} ${laneX} ${dropY + r}`,
    `L ${laneX} ${landY - r}`,
    `Q ${laneX} ${landY} ${laneX + inDir * r} ${landY}`,
    `L ${tx - inDir * r} ${landY}`,
    `Q ${tx} ${landY} ${tx} ${landY + r}`,
    `L ${tx} ${ty}`,
  ].join(' ')
  return {
    path,
    labelX: laneX,
    labelY: (dropY + landY) / 2,
    isBus: true,
  }
}

export function buildRoutedEdgePath(params: RoutedEdgeParams): RoutedEdgeResult {
  const {
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature,
    tone,
    busX,
    bypassLaneX,
    bypassLandOffset,
  } = params

  // Failure/error wires entering Error's left input socket route via a clean vertical bus lane.
  if (tone === 'err' && sourcePosition === Position.Bottom && targetPosition === Position.Left && targetX > sourceX + 24) {
    const lane = busX != null ? Math.min(targetX - 36, Math.max(busX, sourceX + 28)) : (sourceX + targetX) / 2
    return roundedOrthogonalToLeft(sourceX, sourceY, targetX, targetY, lane)
  }

  // Long bypass routes (e.g., FALSE skipping intermediate cards to Finish, or stacked error bus).
  if (
    bypassLaneX != null
    && sourcePosition === Position.Bottom
    && targetPosition === Position.Top
    && targetY - sourceY > 150
  ) {
    return roundedOrthogonalBypassToTop(sourceX, sourceY, targetX, targetY, bypassLaneX, bypassLandOffset)
  }

  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature,
  })
  return { path, labelX, labelY, isBus: false }
}
