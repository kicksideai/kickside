// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { InjectionKey, Ref } from 'vue'

/** Asks about the draft of the page in front; true when it may be discarded. */
export type DraftQuestion = () => Promise<boolean>
/** Set while the page in front has a draft; the shell asks it before it signs the person out. */
export const DRAFT_QUESTION_KEY: InjectionKey<Ref<DraftQuestion | null>> = Symbol('kickside-draft-question')

/** A tab as /settings/tabs and /account/items return it. */
export interface TabDef {
  key: string
  label: string
  icon: string
  order: number
  render: string
  surface?: string
  // render: 'component' mounts a registry-declared web component by tag.
  component_tag?: string
  // render: 'link' renders as a header link to this URL (not a tab).
  url?: string
}
