// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The setup page before the workspace: it owns the password step and returns
// to the workspace once the password is set. It is a document of its own, so the
// whole window opens it.
export const SETUP_PAGE = '/setup'

export function openSetupPage(): void {
  const target = window.top ?? window
  target.location.replace(SETUP_PAGE)
}
