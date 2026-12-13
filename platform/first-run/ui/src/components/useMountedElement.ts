// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Mounts a module's published web component by its tag and wires its events.
// When the element cannot load, the step shows the failure and offers Retry.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'

export function useMountedElement(tag: string, listeners: Record<string, (event: Event) => void>, failure: string) {
  const hostEl = ref<HTMLElement | null>(null)
  const loading = ref(true)
  const failed = ref('')
  let element: HTMLElement | null = null

  function detach() {
    if (!element) return
    for (const [name, listener] of Object.entries(listeners)) element.removeEventListener(name, listener)
    element.remove()
    element = null
  }

  async function mount() {
    loading.value = true
    failed.value = ''
    try {
      await loadByTagName(tag, { timeoutMs: 15000 })
      if (!hostEl.value) return
      detach()
      element = document.createElement(tag)
      for (const [name, listener] of Object.entries(listeners)) element.addEventListener(name, listener)
      hostEl.value.replaceChildren(element)
    } catch {
      failed.value = failure
    } finally {
      loading.value = false
    }
  }

  onMounted(mount)
  onBeforeUnmount(detach)

  return { hostEl, loading, failed, mount }
}
