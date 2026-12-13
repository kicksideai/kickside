// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

// The browser session helper Users serves at this path.
declare module '*/password-setup.js' {
  export type PasswordSetupResult =
    | { ok: true; token: string }
    | { ok: false; error: string; signedOut?: undefined }
    | { ok: false; signedOut: true; error?: undefined }
  export function readToken(): string | null
  export function storeToken(token: string): void
  export function clearToken(): void
  export function setInitialPassword(credentials: { token: string; email: string; password: string }): Promise<PasswordSetupResult>
}
