// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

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
