// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The browser session the sign-in page, the application shell and this page
// share, through the helper Users serves; the build keeps it external.
export type UsersSession = typeof import('/kickside-users/password-setup.js')

export function usersSession(): Promise<UsersSession> {
  return import('/kickside-users/password-setup.js')
}
