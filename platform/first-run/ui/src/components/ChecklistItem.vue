<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { provide, ref, useId, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { EMBEDDED } from './embedded.ts'
import type { ItemState } from '../wizard/items.ts'

// One checklist item: its name, what it holds now and its state. Opening it
// shows the item's step in place; the step stays mounted once opened, so
// closing the item keeps what the owner entered.
const props = defineProps<{ label: string; detail: string; state: ItemState; open: boolean }>()
const emit = defineEmits<{ toggle: [] }>()

provide(EMBEDDED, true)
const bodyId = useId()
const opened = ref(props.open)
watch(() => props.open, open => { if (open) opened.value = true })

const CHIPS: Record<ItemState, string> = { done: 'Done', optional: 'Optional', installing: 'Installing', attention: 'Needs setup' }
</script>

<template>
  <li class="fr-item" :class="[props.state, { open: props.open }]" :data-state="props.state">
    <button type="button" class="fr-item-head" :aria-expanded="props.open" :aria-controls="bodyId" @click="emit('toggle')">
      <span class="fr-item-marker" aria-hidden="true">
        <span v-if="props.state === 'installing'" class="fr-spin" />
        <Icon v-else :icon="props.state === 'done' ? 'tabler:check' : props.state === 'attention' ? 'tabler:alert-triangle' : 'tabler:circle-dashed'" />
      </span>
      <span class="fr-item-text">
        <span class="fr-item-label">{{ props.label }}</span>
        <span class="fr-item-detail">{{ props.detail }}</span>
      </span>
      <span class="fr-item-chip">{{ CHIPS[props.state] }}</span>
      <Icon class="fr-item-chevron" :icon="props.open ? 'tabler:chevron-up' : 'tabler:chevron-down'" aria-hidden="true" />
    </button>
    <div v-if="opened" v-show="props.open" :id="bodyId" class="fr-item-body">
      <slot />
    </div>
  </li>
</template>
