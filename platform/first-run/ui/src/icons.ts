// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Icons come from the bundled Tabler set, the one the application uses. The
// set ships as its own asset and loads beside the page, never from the network.
import { addCollection, type IconifyJSON } from '@iconify/vue'
import tablerUrl from '@iconify-json/tabler/icons.json?url'

export async function loadIcons(): Promise<void> {
  const response = await fetch(tablerUrl)
  if (response.ok) addCollection(await response.json() as IconifyJSON)
}
