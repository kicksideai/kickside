// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { normalizePath } from "../router/path"
import { PROFILE_PATH, PROFILE_TITLE } from "./shellAccount"

// The Profile page opens from the account menu and has no entry in the navigation.
const PROFILE = { label: PROFILE_TITLE, path: PROFILE_PATH }

/** The label of the page that owns the path: the deepest menu entry the path is on or below, or Profile. */
export function activeNavLabel(items: { label: string; path: string }[], current: string): string {
  let best = ''
  let depth = -1
  for (const item of [...items, PROFILE]) {
    const path = normalizePath(item.path || '/')
    const matches = path === '/' ? current === '/' : current === path || current.startsWith(path + '/')
    if (matches && path.length > depth) { best = item.label; depth = path.length }
  }
  return best
}
