// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

export interface AdvancedSettings {
  lazy: boolean
  traits: string[]
  context: string
  rotateAfterIdle: boolean
  idleMinutes: number
  runtimeIdleMinutes: number
}

// How many Advanced settings differ from what a new responder starts with.
export function advancedChanges(settings: AdvancedSettings): number {
  return [
    settings.lazy,
    settings.traits.length > 0,
    settings.context.trim() !== '',
    !settings.rotateAfterIdle || settings.idleMinutes !== 120,
    settings.runtimeIdleMinutes !== 10,
  ].filter(Boolean).length
}
