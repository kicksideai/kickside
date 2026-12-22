<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Chips on one line: the ones that fit are shown, the rest become "+N" whose tooltip
// names them. Style the chips with `chipClass`; import kx-cut.css for the line itself.
const props = defineProps<{ items: readonly string[]; chipClass?: string }>()

const line = ref<HTMLElement | null>(null)
const shown = ref(props.items.length)
let observer: ResizeObserver | null = null
let pending = false

const MORE_ROOM = 44

async function fit() {
  const el = line.value
  if (!el || pending) return
  pending = true
  shown.value = props.items.length
  await nextTick()
  const chips = Array.from(el.querySelectorAll<HTMLElement>('[data-chip]'))
  const room = el.clientWidth
  // The line starts at its first chip; offsetLeft alone counts from the nearest positioned ancestor.
  const end = (chip: HTMLElement) => chip.offsetLeft + chip.offsetWidth - chips[0].offsetLeft
  let count = chips.length
  if (chips.length && end(chips[chips.length - 1]) > room) {
    count = 0
    for (const chip of chips) {
      if (end(chip) > room - MORE_ROOM) break
      count++
    }
  }
  shown.value = count
  pending = false
}

onMounted(() => {
  if (typeof ResizeObserver !== 'undefined' && line.value) {
    observer = new ResizeObserver(() => { void fit() })
    observer.observe(line.value)
  }
  void fit()
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => props.items, () => { void fit() })
</script>

<template>
  <div ref="line" class="kx-chipline">
    <span v-for="(item, index) in items.slice(0, shown)" :key="index" data-chip :class="chipClass">{{ item }}</span>
    <span v-if="shown < items.length" class="kx-chipline-more" :class="chipClass" :title="items.slice(shown).join(', ')">+{{ items.length - shown }}</span>
  </div>
</template>
