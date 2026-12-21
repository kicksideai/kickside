// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { normalizePath } from "../router/path"

/** The label of the menu entry that owns the path: the deepest entry the path is on or below. */
export function activeNavLabel(items: { label: string; path: string }[], current: string): string {
  let best = ''
  let depth = -1
  for (const item of items) {
    const path = normalizePath(item.path || '/')
    const matches = path === '/' ? current === '/' : current === path || current.startsWith(path + '/')
    if (matches && path.length > depth) { best = item.label; depth = path.length }
  }
  return best
}
