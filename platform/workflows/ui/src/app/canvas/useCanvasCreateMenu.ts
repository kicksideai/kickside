import { ref, type Ref } from 'vue'
import type { Connection } from '@vue-flow/core'
import type { RunRow } from '../api/api'
import type { CatalogItem } from '../catalog/catalog'

interface CanvasCreateMenuOptions {
  viewingRun: Ref<RunRow | null>
  catalog: Ref<CatalogItem[]>
  paletteOpen: Ref<boolean>
  screenToFlowCoordinate: (point: { x: number; y: number }) => { x: number; y: number }
  placeItem: (item: CatalogItem, at?: { x: number; y: number }, into?: { edge?: string; bodyParent?: string }) => string
  placeNote: (at?: { x: number; y: number }) => void
  placeFrame: (at?: { x: number; y: number }) => void
  focusPaletteSearch: () => void
  onConnect: (connection: Connection) => void
  settleConnectHint: () => void
  onSelectNode?: (nodeId: string) => void
}

export const MENU_VIEWPORT_PAD = 8
export const NODE_MENU_ESTIMATED_WIDTH = 196
export const NODE_MENU_ESTIMATED_HEIGHT = 148
export const PANE_MENU_ESTIMATED_WIDTH = 196
export const PANE_MENU_ESTIMATED_HEIGHT = 132

function isMouseEventLike(event: unknown): event is MouseEvent {
  if (!event || typeof event !== 'object') return false
  if ('touches' in event) return false
  const candidate = event as Partial<MouseEvent>
  return typeof candidate.clientX === 'number' && typeof candidate.clientY === 'number'
}

export function clampMenuPosition(
  x: number,
  y: number,
  menuW: number,
  menuH: number,
): { x: number; y: number } {
  const vw = typeof window !== 'undefined' && typeof window.innerWidth === 'number' && window.innerWidth > 0
    ? window.innerWidth
    : x + menuW + MENU_VIEWPORT_PAD
  const vh = typeof window !== 'undefined' && typeof window.innerHeight === 'number' && window.innerHeight > 0
    ? window.innerHeight
    : y + menuH + MENU_VIEWPORT_PAD
  const maxX = Math.max(MENU_VIEWPORT_PAD, vw - menuW - MENU_VIEWPORT_PAD)
  const maxY = Math.max(MENU_VIEWPORT_PAD, vh - menuH - MENU_VIEWPORT_PAD)
  return {
    x: Math.max(MENU_VIEWPORT_PAD, Math.min(x, maxX)),
    y: Math.max(MENU_VIEWPORT_PAD, Math.min(y, maxY)),
  }
}

export function useCanvasCreateMenu(options: CanvasCreateMenuOptions) {
  const {
    viewingRun, catalog, paletteOpen, screenToFlowCoordinate,
    placeItem, placeNote, placeFrame, focusPaletteSearch, onConnect, settleConnectHint, onSelectNode,
  } = options
  const paneMenu = ref<{ x: number; y: number } | null>(null)
  const nodeMenu = ref<{ x: number; y: number; nodeId: string } | null>(null)
  const dropPicker = ref<{ x: number; y: number; source?: string; sourceHandle?: string; edgeId?: string } | null>(null)
  let paneMenuOrigin: { x: number; y: number } | null = null
  let dragSource: { node: string; handle?: string } | null = null
  let dragConnected = false

  function openPaneMenu(event: MouseEvent) {
    if (viewingRun.value) return
    event.preventDefault()
    event.stopPropagation()
    nodeMenu.value = null
    paneMenuOrigin = { x: event.clientX, y: event.clientY }
    paneMenu.value = clampMenuPosition(event.clientX, event.clientY, PANE_MENU_ESTIMATED_WIDTH, PANE_MENU_ESTIMATED_HEIGHT)
  }
  function onPaneContextMenu(event: MouseEvent) { openPaneMenu(event) }
  function onNodeContextMenu(payload: { event: MouseEvent | TouchEvent; node: { id: string; type?: string } }) {
    // Touch has no right-click; cross-realm-safe mouse check rejects TouchEvent.
    if (!isMouseEventLike(payload.event)) return
    if (payload.node.type === 'wfFrame' || payload.node.type === 'wfNote') {
      openPaneMenu(payload.event)
      return
    }
    if (payload.node.type === 'wfNode') {
      if (viewingRun.value) return
      payload.event.preventDefault()
      payload.event.stopPropagation()
      paneMenu.value = null
      paneMenuOrigin = null
      onSelectNode?.(payload.node.id)
      const clamped = clampMenuPosition(payload.event.clientX, payload.event.clientY, NODE_MENU_ESTIMATED_WIDTH, NODE_MENU_ESTIMATED_HEIGHT)
      nodeMenu.value = { x: clamped.x, y: clamped.y, nodeId: payload.node.id }
    }
  }
  function closePaneMenu() { paneMenu.value = null; paneMenuOrigin = null }
  function closeNodeMenu() { nodeMenu.value = null }
  function onMenuKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      closeNodeMenu()
      closePaneMenu()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    const container = e.currentTarget as HTMLElement | null
    if (!container) return
    const items = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)'))
    if (!items.length) return
    e.preventDefault()
    e.stopPropagation()
    const currentIndex = items.findIndex((el) => el === document.activeElement || el === e.target)
    let nextIndex = 0
    if (e.key === 'ArrowDown') nextIndex = currentIndex >= 0 ? (currentIndex + 1) % items.length : 0
    else if (e.key === 'ArrowUp') nextIndex = currentIndex >= 0 ? (currentIndex - 1 + items.length) % items.length : items.length - 1
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = items.length - 1
    items[nextIndex]?.focus()
  }
  function menuFlowPos(): { x: number; y: number } {
    const menu = paneMenuOrigin || paneMenu.value
    if (!menu) return { x: 0, y: 0 }
    const point = screenToFlowCoordinate({ x: menu.x, y: menu.y })
    return { x: Math.round(point.x), y: Math.round(point.y) }
  }
  function menuAddStep() {
    closePaneMenu()
    paletteOpen.value = true
    focusPaletteSearch()
  }
  function menuAddNote() { const point = menuFlowPos(); closePaneMenu(); placeNote(point) }
  function menuAddFrame() { const point = menuFlowPos(); closePaneMenu(); placeFrame(point) }

  // A connection released on empty canvas offers step creation at the drop point,
  // pre-wired through the existing connect path.
  function onConnectStart(params: { nodeId?: string | null; handleId?: string | null; handleType?: string | null }) {
    dragConnected = false
    dragSource = params?.nodeId && params?.handleType === 'source'
      ? { node: params.nodeId, handle: params.handleId ?? undefined }
      : null
  }
  function handleConnect(connection: Connection) {
    dragConnected = true
    onConnect(connection)
  }
  function onConnectEnd(event?: MouseEvent | TouchEvent) {
    settleConnectHint()
    const source = dragSource
    dragSource = null
    if (dragConnected || !source || viewingRun.value) return
    if (!isMouseEventLike(event)) return
    const target = event.target as HTMLElement | null
    if (!target || !target.classList.contains('vue-flow__pane')) return
    dropPicker.value = { x: event.clientX, y: event.clientY, source: source.node, sourceHandle: source.handle }
  }
  function openEdgeInsertPicker(edgeId: string, point: { x: number; y: number }) {
    if (viewingRun.value) return
    paneMenu.value = null
    paneMenuOrigin = null
    nodeMenu.value = null
    dropPicker.value = { x: point.x, y: point.y, edgeId }
  }
  function closeDropPicker() { dropPicker.value = null }
  function dropPickerPick(item: CatalogItem) {
    const picker = dropPicker.value
    if (!picker) return
    closeDropPicker()
    const point = screenToFlowCoordinate({ x: picker.x, y: picker.y })
    const flowPoint = { x: Math.round(point.x), y: Math.round(point.y) }
    if (picker.edgeId) {
      placeItem(item, flowPoint, { edge: picker.edgeId })
      return
    }
    const id = placeItem(item, flowPoint)
    if (picker.source) {
      onConnect({ source: picker.source, sourceHandle: picker.sourceHandle ?? null, target: id, targetHandle: null } as Connection)
    }
  }

  return {
    paneMenu, nodeMenu, openPaneMenu, onPaneContextMenu, onNodeContextMenu,
    closePaneMenu, closeNodeMenu, onMenuKeyDown, menuAddStep, menuAddNote, menuAddFrame,
    dropPicker, openEdgeInsertPicker, onConnectStart, onConnect: handleConnect,
    onConnectEnd, closeDropPicker, dropPickerPick,
  }
}
