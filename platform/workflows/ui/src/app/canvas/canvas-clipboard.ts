// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure clipboard & duplicate command builder for the workflow canvas.
// Filters locked boundary nodes, preserves internal edges between copied steps,
// mints fresh UUIDs, and offsets placements cleanly onto the 16px grid.

import type { LayoutDirection, WfDoc, WfEdge, WfNode, WfNote } from '../types'
import { RETRY_FIELDS } from '../types'
import { isBoundaryKind } from '../domain/node-policy'
import { resolvePositions } from '../mapping/graph-sync'
import * as C from '../api/commands'

export const PASTE_GRID_STEP = 48

export interface ClipboardBox {
  x: number
  y: number
  width?: number
  height?: number
}

export interface ClipboardSnapshot {
  nodes: WfNode[]
  edges: WfEdge[]
  notes: WfNote[]
  positions: Record<string, ClipboardBox>
}

export interface PasteResult {
  commands: C.Command[]
  newNodeIds: string[]
  newNoteIds: string[]
}

function isLockedBoundary(node: WfNode | undefined): boolean {
  if (!node) return true
  return isBoundaryKind(node.kind) || node.pinned === true || !!node.boundary
}

function cloneValue<T>(value: T): T {
  return value === undefined ? value : JSON.parse(JSON.stringify(value)) as T
}

export function copySelectionSnapshot(
  doc: WfDoc,
  direction: LayoutDirection,
  selectedNodeIds: string[],
  selectedNoteIds: string[],
): ClipboardSnapshot | null {
  const uniqueNodeIds = [...new Set(selectedNodeIds)].filter((id) => !isLockedBoundary(doc.nodes[id]))
  const uniqueNoteIds = [...new Set(selectedNoteIds)].filter((id) => !!doc.notes[id])
  if (!uniqueNodeIds.length && !uniqueNoteIds.length) return null

  const nodeSet = new Set(uniqueNodeIds)
  const resolved = resolvePositions(doc, direction)
  const positions: Record<string, ClipboardBox> = {}

  const nodes = uniqueNodeIds.map((id) => {
    const node = doc.nodes[id]
    const pos = resolved[id] || doc.positions[id] || { x: 120, y: 120 }
    positions[id] = { x: Math.round(pos.x), y: Math.round(pos.y) }
    return cloneValue(node)
  })

  const notes = uniqueNoteIds.map((id) => {
    const note = doc.notes[id]
    const saved = doc.positions[id]
    positions[id] = {
      x: Math.round(saved?.x ?? 120),
      y: Math.round(saved?.y ?? 120),
      width: saved?.width ?? note.width,
      height: saved?.height ?? note.height,
    }
    return cloneValue(note)
  })

  const edges = Object.values(doc.edges)
    .filter((edge) => nodeSet.has(edge.source_id) && nodeSet.has(edge.target_id))
    .map((edge) => cloneValue(edge))

  return { nodes, edges, notes, positions }
}

export function buildPasteCommands(
  snapshot: ClipboardSnapshot,
  offsetMultiplier = 1,
): PasteResult {
  const step = Math.max(1, offsetMultiplier) * PASTE_GRID_STEP
  const nodeIdMap = new Map<string, string>()
  const commands: C.Command[] = []
  const newNodeIds: string[] = []
  const newNoteIds: string[] = []

  for (const node of snapshot.nodes) {
    const newId = C.uid()
    nodeIdMap.set(node.id, newId)
    newNodeIds.push(newId)
    const addArgs: Parameters<typeof C.addNode>[0] = {
      id: newId,
      kind: node.kind,
      title: node.title,
      ref: node.ref,
      config: node.config ? cloneValue(node.config) : undefined,
    }
    for (const field of RETRY_FIELDS) {
      if (node[field] !== undefined) {
        (addArgs as Record<string, unknown>)[field] = cloneValue(node[field])
      }
    }
    commands.push(C.addNode(addArgs))
    const pos = snapshot.positions[node.id] || { x: 120, y: 120 }
    commands.push(C.setPosition(newId, pos.x + step, pos.y + step))
  }

  for (const note of snapshot.notes) {
    const newId = C.uid()
    newNoteIds.push(newId)
    const pos = snapshot.positions[note.id] || { x: 120, y: 120 }
    commands.push(C.addNote({
      id: newId,
      text: note.text,
      kind: note.kind,
      width: pos.width,
      height: pos.height,
      color: note.color,
    }))
    commands.push(C.setPosition(newId, pos.x + step, pos.y + step, pos.width, pos.height))
  }

  for (const edge of snapshot.edges) {
    const sourceId = nodeIdMap.get(edge.source_id)
    const targetId = nodeIdMap.get(edge.target_id)
    if (!sourceId || !targetId) continue
    commands.push(C.addEdge({
      id: C.uid(),
      source_id: sourceId,
      target_id: targetId,
      source_port: edge.source_port,
      target_port: edge.target_port,
      transform: edge.transform,
    }))
  }

  return { commands, newNodeIds, newNoteIds }
}

export function buildDuplicateCommands(
  doc: WfDoc,
  direction: LayoutDirection,
  selectedNodeIds: string[],
  selectedNoteIds: string[],
): PasteResult | null {
  const snapshot = copySelectionSnapshot(doc, direction, selectedNodeIds, selectedNoteIds)
  if (!snapshot) return null
  return buildPasteCommands(snapshot, 1)
}

export async function applyPastedResult(
  result: PasteResult,
  apply: (commands: C.Command[]) => Promise<boolean | void>,
  select: (kind: 'node' | 'note', id: string) => void,
  onError?: (cause: unknown) => void,
): Promise<boolean> {
  if (!result.commands.length) return false
  let ok: boolean | void
  try {
    ok = await apply(result.commands)
  } catch (cause) {
    if (onError) {
      onError(cause)
      return false
    }
    throw cause
  }
  if (ok === false) return false
  if (result.newNodeIds.length) select('node', result.newNodeIds[0])
  else if (result.newNoteIds.length) select('note', result.newNoteIds[0])
  return true
}
