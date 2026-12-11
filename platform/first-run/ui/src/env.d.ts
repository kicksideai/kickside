// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
