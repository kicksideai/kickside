// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { CMD, type WfDoc } from '../types'
import { buildDuplicateCommands, buildPasteCommands, copySelectionSnapshot, PASTE_GRID_STEP } from './canvas-clipboard'

function sampleDoc(): WfDoc {
  return {
    nodes: {
      start: { id: 'start', kind: 'start', title: 'Start', pinned: true },
      n1: { id: 'n1', kind: 'block', title: 'Fetch', ref: 'test:fetch', config: { url: 'https://example.test' } },
      n2: { id: 'n2', kind: 'block', title: 'Format', ref: 'test:format', config: { mode: 'md' } },
      n3: { id: 'n3', kind: 'block', title: 'Unselected', ref: 'test:other' },
      finish: { id: 'finish', kind: 'finish', title: 'Finish', pinned: true },
    },
    edges: {
      e0: { id: 'e0', source_id: 'start', target_id: 'n1' },
      e1: { id: 'e1', source_id: 'n1', target_id: 'n2', transform: '{ text: output.body }' },
      e2: { id: 'e2', source_id: 'n2', target_id: 'n3' },
    },
    notes: {
      note1: { id: 'note1', text: 'Remember rate limits', kind: 'note', color: 'amber', width: 240, height: 120 },
    },
    positions: {
      start: { x: 100, y: 0 },
      n1: { x: 100, y: 120 },
      n2: { x: 100, y: 260 },
      n3: { x: 400, y: 260 },
      finish: { x: 100, y: 400 },
      note1: { x: 320, y: 120, width: 240, height: 120 },
    },
    viewport: null,
    direction: 'TB',
    params: {},
    labels: [],
    headSeq: 1,
    definitionEditSeq: 1,
    canUndo: false,
    canRedo: false,
  }
}

describe('canvas-clipboard', () => {
  it('copies selected non-boundary nodes, internal edges, and notes while excluding locked boundaries', () => {
    const doc = sampleDoc()
    const snap = copySelectionSnapshot(doc, 'TB', ['start', 'n1', 'n2', 'finish'], ['note1'])
    expect(snap).not.toBeNull()
    expect(snap!.nodes.map((n) => n.id)).toEqual(['n1', 'n2'])
    expect(snap!.edges.map((e) => e.id)).toEqual(['e1'])
    expect(snap!.notes.map((n) => n.id)).toEqual(['note1'])
  })

  it('returns null when only locked boundary nodes are selected', () => {
    const doc = sampleDoc()
    expect(copySelectionSnapshot(doc, 'TB', ['start', 'finish'], [])).toBeNull()
  })

  it('mints unique IDs, remaps internal edges, and cascades grid-aligned offsets on paste', () => {
    const doc = sampleDoc()
    const snap = copySelectionSnapshot(doc, 'TB', ['n1', 'n2'], ['note1'])!
    const paste1 = buildPasteCommands(snap, 1)
    const paste2 = buildPasteCommands(snap, 2)

    expect(paste1.newNodeIds).toHaveLength(2)
    expect(paste1.newNoteIds).toHaveLength(1)
    expect(new Set([...paste1.newNodeIds, 'n1', 'n2']).size).toBe(4)

    const edgeCmd = paste1.commands.find((c) => c.type === 'edge.add')!
    expect(edgeCmd.body.source_id).toBe(paste1.newNodeIds[0])
    expect(edgeCmd.body.target_id).toBe(paste1.newNodeIds[1])
    expect(edgeCmd.body.transform).toBe('{ text: output.body }')

    const pos1 = paste1.commands.find((c) => c.type === CMD.LAYOUT_SET_POSITION && c.body.node_id === paste1.newNodeIds[0])!
    expect(pos1.body.x).toBe(100 + PASTE_GRID_STEP)
    expect(pos1.body.y).toBe(120 + PASTE_GRID_STEP)

    const pos2 = paste2.commands.find((c) => c.type === CMD.LAYOUT_SET_POSITION && c.body.node_id === paste2.newNodeIds[0])!
    expect(pos2.body.x).toBe(100 + 2 * PASTE_GRID_STEP)
    expect(pos2.body.y).toBe(120 + 2 * PASTE_GRID_STEP)
  })

  it('duplicates a selection in a single command batch', () => {
    const doc = sampleDoc()
    const dup = buildDuplicateCommands(doc, 'TB', ['n1'], [])
    expect(dup).not.toBeNull()
    expect(dup!.newNodeIds).toHaveLength(1)
    expect(dup!.commands.map((c) => c.type)).toEqual([CMD.NODE_ADD, CMD.LAYOUT_SET_POSITION])
  })
})
