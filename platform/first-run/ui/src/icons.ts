// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Icons come from the Tabler set the application uses. The setup page bundle
// ships it once as /kickside-first-run/icons/tabler.json; the setup page and
// the checklist both register it from there, never from the network.
import { addCollection, type IconifyJSON } from '@iconify/vue'

export const ICONS_URL = '/kickside-first-run/icons/tabler.json'

export async function loadIcons(): Promise<void> {
  const response = await fetch(ICONS_URL)
  if (response.ok) addCollection(await response.json() as IconifyJSON)
}
