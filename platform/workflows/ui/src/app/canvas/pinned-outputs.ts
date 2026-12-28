// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Per-workflow client draft store for locally pinned sample outputs.
// Lets builders save a local snapshot for inspecting this step and downstream Input
// tabs while authoring; test runs still execute all steps on the server.

const STORAGE_PREFIX = 'kickside.wf.pinned_outputs:'

function storageKey(workflowId: string): string {
  return `${STORAGE_PREFIX}${workflowId}`
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null
  } catch {
    return null
  }
}

export function loadPinnedOutputs(workflowId: string): Record<string, unknown> {
  if (!workflowId) return {}
  const store = safeStorage()
  if (!store) return {}
  try {
    const raw = store.getItem(storageKey(workflowId))
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {}
  } catch {
    return {}
  }
}

export function persistPinnedOutputs(workflowId: string, pinned: Record<string, unknown>): void {
  if (!workflowId) return
  const store = safeStorage()
  if (!store) return
  try {
    if (Object.keys(pinned).length === 0) store.removeItem(storageKey(workflowId))
    else store.setItem(storageKey(workflowId), JSON.stringify(pinned))
  } catch {
    // Ignore storage quota or private-mode errors gracefully.
  }
}
