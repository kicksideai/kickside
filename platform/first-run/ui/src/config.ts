// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The setup page's server-rendered configuration.
export interface SetupConfig {
  // Route of the setup wizard inside the workspace, e.g. /setup/continue.
  wizardPath: string
}

export function readConfig(root: HTMLElement): SetupConfig {
  return { wizardPath: root.dataset.wizard || '/setup/continue' }
}
