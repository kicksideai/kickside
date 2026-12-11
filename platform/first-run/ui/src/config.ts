// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export type PageMode = 'local' | 'exposed' | 'sealed'

// The setup page's server-rendered configuration.
export interface SetupConfig {
  mode: PageMode
  // Public router path of the account endpoint, e.g. /api/public/setup.
  accountApi: string
  // Route of the setup wizard inside the workspace, e.g. /setup/continue.
  wizardPath: string
}

export function readConfig(root: HTMLElement): SetupConfig {
  const mode = root.dataset.mode
  return {
    mode: mode === 'local' || mode === 'exposed' ? mode : 'sealed',
    accountApi: root.dataset.api || '/api/public/setup',
    wizardPath: root.dataset.wizard || '/setup/continue',
  }
}
