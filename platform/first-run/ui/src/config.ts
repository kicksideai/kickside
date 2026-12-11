// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export type PageMode = 'local' | 'exposed' | 'sealed'

export interface SetupConfig {
  mode: PageMode
  // Public router path of the account endpoint, e.g. /api/public/setup.
  accountApi: string
  // Authenticated router path of the owner's setup endpoints, e.g. /api/v1/first-run.
  ownerApi: string
  // This package's component ID, the one Enter workspace uninstalls.
  component: string
}

export function readConfig(root: HTMLElement): SetupConfig {
  const mode = root.dataset.mode
  return {
    mode: mode === 'local' || mode === 'exposed' ? mode : 'sealed',
    accountApi: root.dataset.api || '/api/public/setup',
    ownerApi: root.dataset.ownerApi || '/api/v1/first-run',
    component: root.dataset.component || 'kickside/first-run',
  }
}
