<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { type CSSProperties, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface KxMenuItem { label: string; action: () => void; danger?: boolean; disabled?: boolean }

// Context menu at a viewport point. The menu owns its overlay layer rather than a
// teleported one, because shadow-root retargeting takes a document-level outside
// click away. Arrow keys, Home and End move focus, Escape closes and returns focus.
const props = defineProps<{ x: number; y: number; items: KxMenuItem[] }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const layer = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const placement = ref<CSSProperties>({ left: '0px', top: '0px', visibility: 'hidden' })
let opener: HTMLElement | null = null

function place() {
  const bounds = layer.value?.getBoundingClientRect()
  const size = panel.value?.getBoundingClientRect()
  if (!bounds || !size) return
  const left = Math.max(0, Math.min(props.x - bounds.left, bounds.width - size.width))
  const top = Math.max(0, Math.min(props.y - bounds.top, bounds.height - size.height))
  placement.value = { left: `${left}px`, top: `${top}px`, visibility: 'visible' }
}

// The element with the focus. Inside a component, the document knows only its host.
function focused(): Element | null {
  const root = layer.value?.getRootNode()
  return root instanceof ShadowRoot || root instanceof Document ? root.activeElement : document.activeElement
}
function enabled(): HTMLButtonElement[] {
  return Array.from(panel.value?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
}
function move(step: number | 'first' | 'last') {
  const list = enabled()
  if (!list.length) return
  const at = list.indexOf(focused() as HTMLButtonElement)
  const next = step === 'first' ? 0 : step === 'last' ? list.length - 1 : (at + step + list.length) % list.length
  list[next]?.focus()
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') { event.preventDefault(); move(1) }
  else if (event.key === 'ArrowUp') { event.preventDefault(); move(-1) }
  else if (event.key === 'Home') { event.preventDefault(); move('first') }
  else if (event.key === 'End') { event.preventDefault(); move('last') }
  else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); emit('close') }
  else if (event.key === 'Tab') { event.preventDefault(); move(event.shiftKey ? -1 : 1) }
}
function pick(item: KxMenuItem) { item.action(); emit('close') }

watch(() => [props.x, props.y], () => { void nextTick(place) })
onMounted(() => {
  const before = focused()
  opener = before instanceof HTMLElement ? before : null
  // A hidden menu takes no focus, so the focus comes after the place is drawn.
  void nextTick(async () => { place(); await nextTick(); move('first') })
  window.addEventListener('resize', place)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', place)
  opener?.focus?.()
})
</script>

<template>
  <div ref="layer" class="kx-ctx-overlay" @click="emit('close')" @contextmenu.prevent="emit('close')">
    <div ref="panel" class="kx-ctx" role="menu" :style="placement" @click.stop @contextmenu.prevent.stop @keydown="onKeydown">
      <button
        v-for="(item, i) in items"
        :key="i"
        type="button"
        role="menuitem"
        class="kx-ctx-item"
        :class="{ danger: item.danger }"
        :disabled="item.disabled"
        @click="pick(item)"
      >{{ item.label }}</button>
    </div>
  </div>
</template>
