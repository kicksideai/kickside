// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { InjectionKey } from 'vue'

// A checklist item provides it to the step it holds: the step then sits inside
// the item, whose header already names it, and leaves it with Close.
export const EMBEDDED: InjectionKey<boolean> = Symbol('first-run-embedded')
