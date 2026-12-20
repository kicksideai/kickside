// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { InjectionKey, Ref } from 'vue'

/** What the narrow-screen top bar offers; the shell provides it, the bar panel renders it. */
export interface ShellBarActions {
  sessionsRoute: Readonly<Ref<boolean>>
  openNavigation: () => void
  openSessions: () => void
}

export const SHELL_BAR_KEY: InjectionKey<ShellBarActions> = Symbol('kickside-shell-bar')
