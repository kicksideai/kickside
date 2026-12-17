<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'

export interface KxTab { id: string; label: string; icon?: string; count?: number }
const props = defineProps<{ tabs: KxTab[]; active: string }>()
const emit = defineEmits<{ (e: 'select', id: string): void }>()

// Arrow keys move between tabs; the active tab is the only one in the tab order.
function onKey(event: KeyboardEvent, index: number): void {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step && event.key !== 'Home' && event.key !== 'End') return
  event.preventDefault()
  const count = props.tabs.length
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : (index + step + count) % count
  const target = props.tabs[next]!
  emit('select', target.id)
  ;((event.currentTarget as HTMLElement).parentElement?.children[next] as HTMLElement | undefined)?.focus()
}
</script>

<template>
  <div class="kx-tabs" role="tablist">
    <button
      v-for="(t, i) in tabs"
      :key="t.id"
      type="button"
      class="kx-tab"
      :class="{ on: active === t.id }"
      role="tab"
      :aria-selected="active === t.id"
      :tabindex="active === t.id ? 0 : -1"
      @click="emit('select', t.id)"
      @keydown="onKey($event, i)"
    >
      <Icon v-if="t.icon" :icon="t.icon" aria-hidden="true" />
      {{ t.label }}
      <span v-if="t.count !== undefined" class="kx-count">{{ t.count }}</span>
    </button>
  </div>
</template>
