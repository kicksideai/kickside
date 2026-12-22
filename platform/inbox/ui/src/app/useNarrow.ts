// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onUnmounted, ref, type Ref } from 'vue'

/** Whether the screen is too narrow for the list and an item side by side. */
export function useNarrow(): Ref<boolean> {
  const query = window.matchMedia('(max-width: 760px)')
  const narrow = ref(query.matches)
  const follow = () => { narrow.value = query.matches }
  query.addEventListener('change', follow)
  onUnmounted(() => query.removeEventListener('change', follow))
  return narrow
}
