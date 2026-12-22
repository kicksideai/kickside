// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onBeforeUnmount, watch, type Ref } from 'vue'

// Calls `reached` when `end` comes within 200 px of the visible part of
// `scroller`, and again after each change of `content` that leaves it there.
export function useEndReached(end: Ref<HTMLElement | null>, scroller: Ref<HTMLElement | null>, content: () => unknown, reached: () => void) {
  let observer: IntersectionObserver | undefined

  watch([end, content], () => {
    observer?.disconnect()
    observer = undefined
    if (!end.value) return
    observer = new IntersectionObserver((entries) => {
      if (entries.at(-1)?.isIntersecting) reached()
    }, { root: scroller.value, rootMargin: '200px' })
    observer.observe(end.value)
  }, { flush: 'post' })

  onBeforeUnmount(() => observer?.disconnect())
}
