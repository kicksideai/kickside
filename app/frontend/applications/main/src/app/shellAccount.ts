// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { InjectionKey, Ref } from 'vue'
import type { TabDef } from './tabbedPage'

/** The account state the Profile page shares with the menu; the shell provides it. */
export interface ShellAccount {
  /** Tabs that modules declare for the Profile page; null until they are loaded. */
  tabs: Readonly<Ref<TabDef[] | null>>
  loadError: Readonly<Ref<string>>
  /** Reads the person again after a tab changed their details. */
  refresh: () => void
}

export const SHELL_ACCOUNT_KEY: InjectionKey<ShellAccount> = Symbol('kickside-shell-account')
export const PROFILE_PATH = '/profile'
export const PROFILE_TITLE = 'Profile'
