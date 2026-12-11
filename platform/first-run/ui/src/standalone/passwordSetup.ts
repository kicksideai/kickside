// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The password setup helper Users serves to the sign-in page and to this page.
export type PasswordSetupResult =
  | { ok: true; token: string }
  | { ok: false; error: string; signedOut?: undefined }
  | { ok: false; signedOut: true; error?: undefined }

interface PasswordSetupModule {
  setInitialPassword: (credentials: { token: string; email: string; password: string }) => Promise<PasswordSetupResult>
}

export const PASSWORD_SETUP_URL = '/kickside-users/password-setup.js'

export async function setInitialPassword(credentials: { token: string; email: string; password: string }): Promise<PasswordSetupResult> {
  const module = await import(/* @vite-ignore */ PASSWORD_SETUP_URL) as PasswordSetupModule
  return module.setInitialPassword(credentials)
}
