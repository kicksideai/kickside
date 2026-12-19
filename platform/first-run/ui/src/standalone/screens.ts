// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Setup is two screens: this page, then the workspace. A hosted owner whose
// account exists sets a password here instead of creating the account.
export type Screen = 'account' | 'password' | 'workspace'

export const SCREEN_LABELS: Record<Screen, string> = {
  account: 'Your account',
  password: 'Your password',
  workspace: 'Your workspace',
}

export function screens(lead: 'account' | 'password'): Screen[] {
  return [lead, 'workspace']
}
