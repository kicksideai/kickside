<script setup lang="ts">
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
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
const labelEl = ref<HTMLElement | null>(null)
const tipEl = ref<HTMLElement | null>(null)
const teleportTarget = ref<HTMLElement | null>(null)
const open = ref(false)
const cutName = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let resizeObserver: ResizeObserver | null = null
let scrollHost: HTMLElement | null = null
let triggerHovered = false
let tipHovered = false

const hasTip = computed(() => !!props.description?.trim() || cutName.value)

function isTriggerFocused(): boolean {
  const root = trigger.value?.getRootNode() as (Document | ShadowRoot) | undefined
  const active = root?.activeElement
  return !!(active && trigger.value?.contains(active))
}

function measure() {
  const el = labelEl.value ?? trigger.value
  cutName.value = !!el && el.scrollWidth > el.clientWidth
}

function later(run: () => void, wait: number) { clearTimeout(timer); timer = setTimeout(run, wait) }
function show() { clearTimeout(timer); measure(); open.value = hasTip.value }
function hide() { clearTimeout(timer); tipHovered = false; open.value = false }
function onScrollHide() { triggerHovered = false; hide() }

function onLabelEnter() {
  triggerHovered = true
  clearTimeout(timer)
  if (!open.value) later(show, OPEN_DELAY_MS)
}
function onLabelLeave() {
  triggerHovered = false
  if (isTriggerFocused() || tipHovered) return
  later(hide, CLOSE_DELAY_MS)
}
function onTipEnter() { tipHovered = true; clearTimeout(timer) }
function onTipLeave() {
  tipHovered = false
  if (isTriggerFocused() || triggerHovered) return
  later(hide, CLOSE_DELAY_MS)
}
function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (next && (trigger.value?.contains(next) || tipEl.value?.contains(next))) return
  hide()
}
function detachScroll() {
  if (scrollHost) { scrollHost.removeEventListener('scroll', onScrollHide); scrollHost = null }
}

onMounted(() => {
  const el = trigger.value
  teleportTarget.value = el?.closest<HTMLElement>('.kx') ?? null
  const label = el?.querySelector<HTMLElement>('[data-kb-name]') ?? el
  labelEl.value = label
  if (label) {
    label.addEventListener('mouseenter', onLabelEnter)
    label.addEventListener('mouseleave', onLabelLeave)
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measure)
      resizeObserver.observe(label)
    }
  }
  measure()
})

watch(() => props.name, () => { void nextTick(measure) })
watch(hasTip, (available) => { if (!available && open.value) hide() })
// Scroll events on `.kx` inside a ShadowRoot are not composed and do not reach
// window; listen directly on `.kx` while open so the tip never floats detached.
watch(open, (isOpen) => {
  detachScroll()
  if (!isOpen) { clearTimeout(timer); tipHovered = false; return }
  if (teleportTarget.value) {
    scrollHost = teleportTarget.value
    scrollHost.addEventListener('scroll', onScrollHide, { passive: true })
  }
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  detachScroll()
  if (labelEl.value) {
    labelEl.value.removeEventListener('mouseenter', onLabelEnter)
    labelEl.value.removeEventListener('mouseleave', onLabelLeave)
  }
  resizeObserver?.disconnect()
  resizeObserver = null
})
</script>

<template>
  <span
    ref="trigger"
    class="kx-tip-trigger"
    @focusin="show"
    @focusout="onFocusOut"
    @click="hide"
  >
    <slot :describedby="open ? id : undefined" :has-tip="hasTip" :tabindex="hasTip ? 0 : undefined" />
    <Teleport v-if="open" :to="teleportTarget" :disabled="!teleportTarget">
      <AnchoredPanel :open="open" :anchor="labelEl ?? trigger" :width="320" @update:open="v => { if (!v) hide() }">
        <div
          ref="tipEl"
          :id="id"
          role="tooltip"
          class="kx-tip"
          @mouseenter="onTipEnter"
          @mouseleave="onTipLeave"
          @click.stop="hide"
        >
          <strong v-if="cutName">{{ name }}</strong>
          <span v-if="description?.trim()">{{ description }}</span>
        </div>
      </AnchoredPanel>
    </Teleport>
  </span>
</template>
