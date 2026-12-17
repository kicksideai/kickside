<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
// The wire-drop picker: a connection drag released on empty canvas opens this
// searchable step list at the drop point; picking a step creates it there,
// already wired to the drag source. Add, place, and connect in one gesture —
// the pattern every serious workflow tool converges on. Schema mismatches stay
// permitted (they connect as mappable warnings), so the list is search-driven,
// not type-gated.
import { computed, nextTick, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import KxNote from '@kickside/ui-kit/KxNote.vue'
import KxSearchField from '@kickside/ui-kit/KxSearchField.vue'
import type { CatalogItem } from '../catalog/catalog'

const props = defineProps<{ items: CatalogItem[]; x: number; y: number }>()
const emit = defineEmits<{ pick: [item: CatalogItem]; close: [] }>()

const query = ref('')
const cursor = ref(0)
const root = ref<HTMLElement | null>(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  const base = q
    ? props.items.filter(i => `${i.title} ${i.subtitle} ${i.category}`.toLowerCase().includes(q))
    : props.items
  return base.slice(0, 12)
})

function move(delta: number) {
  const n = filtered.value.length
  if (!n) return
  cursor.value = (cursor.value + delta + n) % n
}
function pickCurrent() {
  const item = filtered.value[cursor.value]
  if (item) emit('pick', item)
}
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') { e.preventDefault(); move(1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1) }
  else if (e.key === 'Enter') { e.preventDefault(); pickCurrent() }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); emit('close') }
  else { cursor.value = 0 }
}

onMounted(() => { void nextTick(() => root.value?.querySelector<HTMLInputElement>('.kx-search-input')?.focus()) })
</script>

<template>
  <AnchoredPanel :open="true" :anchor="{ x, y }" :width="264" :max-height="340" :gap="0" @update:open="open => { if (!open) emit('close') }">
    <div class="wf-drop-picker" role="dialog" aria-label="Add a connected step" ref="root">
      <KxSearchField v-model="query" placeholder="Add a step…" class="wf-drop-search" @keydown="onKeydown" />
      <ul class="wf-drop-list" role="listbox">
        <li v-for="(item, i) in filtered" :key="item.paletteId">
          <button
            class="wf-drop-item"
            role="option"
            :aria-selected="i === cursor"
            :class="{ on: i === cursor }"
            @mouseenter="cursor = i"
            @click="emit('pick', item)"
          >
            <Icon :icon="item.icon" aria-hidden="true" />
            <span v-cut-title class="wf-drop-title kx-cut">{{ item.title }}</span>
            <span class="wf-drop-cat">{{ item.category }}</span>
          </button>
        </li>
        <li v-if="!filtered.length"><KxNote>No steps match.</KxNote></li>
      </ul>
    </div>
  </AnchoredPanel>
</template>
