// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { inputPreset } from '@widgets/app/inputPreset'

export function automationCreateRoute(route?: string) {
  const match = /^create\/([^/]+)(?:\/([^/]+))?$/.exec(route ?? '')
  if (!match) return null
  try {
    return {
      typeId: decodeURIComponent(match[1]),
      input: inputPreset(match[2] && decodeURIComponent(match[2])),
    }
  } catch {
    return null
  }
}
