<script setup lang="ts">
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onBeforeUnmount, ref, useId } from 'vue'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'

// What a knowledge base holds, beside its name. The tip says what the name does not:
// the description, and the full name where the row cuts it short. It opens for a
// pointer that rests on the name and at once for keyboard focus, and a knowledge base
// with nothing to add opens none.
const props = defineProps<{ name: string; description?: string }>()

const OPEN_DELAY_MS = 300
const CLOSE_DELAY_MS = 120
const id = useId()
const trigger = ref<HTMLElement | null>(null)
const open = ref(false)
const cutName = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function show() {
  clearTimeout(timer)
  const el = trigger.value
  // The name is the trigger's own text; a heading or button clips it.
  const label = el?.querySelector<HTMLElement>('[data-kb-name]') ?? el
  cutName.value = !!label && label.scrollWidth > label.clientWidth
  open.value = !!props.description?.trim() || cutName.value
}
function later(run: () => void, wait: number) { clearTimeout(timer); timer = setTimeout(run, wait) }
function hide() { clearTimeout(timer); open.value = false }
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span
    ref="trigger"
    class="kx-tip-trigger"
    @mouseenter="later(show, OPEN_DELAY_MS)"
    @mouseleave="later(hide, CLOSE_DELAY_MS)"
    @focusin="show"
    @focusout="hide"
    @click="hide"
  >
    <slot :describedby="open ? id : undefined" />
    <AnchoredPanel v-model:open="open" :anchor="trigger" :width="320">
      <div :id="id" role="tooltip" class="kx-tip">
        <strong v-if="cutName">{{ name }}</strong>
        <span v-if="description?.trim()">{{ description }}</span>
      </div>
    </AnchoredPanel>
  </span>
</template>
