// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { inputPreset } from '@widgets/app/inputPreset'

const CREATE_SEGMENT = 'create'

export function automationCreatePath(surfacePath: string, typeId: string, input: Record<string, unknown>): string {
  return [surfacePath.replace(/\/$/, ''), CREATE_SEGMENT, encodeURIComponent(typeId),
    encodeURIComponent(JSON.stringify(input))].join('/')
}

export function automationCreateRoute(route?: string) {
  const [segment, typeId, preset, ...extra] = (route ?? '').split('/')
  if (segment !== CREATE_SEGMENT || !typeId || preset === '' || extra.length) return null
  try {
    return {
      typeId: decodeURIComponent(typeId),
      input: inputPreset(preset && decodeURIComponent(preset)),
    }
  } catch {
    return null
  }
}
