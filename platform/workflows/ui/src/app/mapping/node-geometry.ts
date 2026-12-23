// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { OutPort } from '../domain/node-policy'

export interface NodeDimensions {
  width: number
  height: number
  columns: number
  rows: number
  cellWidth: number
}

// Refined Round-7 vertical card geometry: wide enough that real step titles
// ("Scan New KB Documents", "Screen for Red Flags", "Notify Inbox with Findings")
// never truncate, with a docked bottom port tray inside the card footer.
export const BASE_NODE_WIDTH = 268
export const BASE_NODE_HEIGHT = 96
export const PORT_LABEL_MIN_WIDTH = 64
export const PORT_GAP = 6
export const PORT_SIDE_INSET = 8
export const PORT_ROW_GUTTER = PORT_SIDE_INSET * 2
export const FAILED_PORT_GUTTER = 0
export const PORT_MAX_COLUMNS = 4
export const PORT_ROW_HEIGHT = 28
export const PORT_NODE_MAX_WIDTH = 304
export const PORT_BASE_BOTTOM_PADDING = 0

// One capacity rule for rendering and every graph-geometry consumer. Named outcomes and
// the clickable Failed pill share the docked card footer tray inside the card, wrapping
// cleanly downward one row at a time so large outcome sets never overflow or squeeze.
export function nodeDimensionsForPorts(outPorts: OutPort[], failedPort = false): NodeDimensions {
  const named = outPorts.length > 1 || (outPorts[0]?.id ?? '') !== ''
  const baseCount = named ? Math.max(outPorts.length, 1) : 1
  const totalPills = baseCount + (failedPort ? 1 : 0)
  const capacity = Math.max(
    1,
    Math.floor((PORT_NODE_MAX_WIDTH - PORT_ROW_GUTTER + PORT_GAP) / (PORT_LABEL_MIN_WIDTH + PORT_GAP)),
  )
  const columns = Math.min(totalPills, PORT_MAX_COLUMNS, capacity)
  const rows = Math.ceil(totalPills / columns)
  const idealWidth = totalPills <= 2
    ? BASE_NODE_WIDTH
    : PORT_ROW_GUTTER + columns * PORT_LABEL_MIN_WIDTH + (columns - 1) * PORT_GAP
  const width = Math.min(PORT_NODE_MAX_WIDTH, Math.max(BASE_NODE_WIDTH, idealWidth))
  const cellWidth = Math.floor((width - PORT_ROW_GUTTER - (columns - 1) * PORT_GAP) / columns)
  return {
    width,
    height: BASE_NODE_HEIGHT + Math.max(0, rows - 1) * PORT_ROW_HEIGHT,
    columns,
    rows,
    cellWidth,
  }
}
