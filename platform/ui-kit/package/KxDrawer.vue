<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import KxOverlay from './KxOverlay.vue'

// Right-docked drawer. An optional back control steps within a multi-stage flow;
// the footer slot stays pinned under the body.
defineProps<{ open: boolean; title: string; icon?: string; wide?: boolean; back?: boolean }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'back'): void }>()
</script>

<template>
  <KxOverlay :open="open" kind="drawer" @close="emit('close')">
    <aside class="kx-drawer" :class="{ wide }" role="dialog" aria-modal="true" :aria-label="title">
      <div class="kx-drawer-h">
        <span class="kx-drawer-title">
          <button v-if="back" type="button" class="kx-iconbtn" aria-label="Back" title="Back" @click="emit('back')">
            <Icon icon="tabler:chevron-left" aria-hidden="true" />
          </button>
          <Icon v-if="icon" :icon="icon" aria-hidden="true" />{{ title }}
        </span>
        <button type="button" class="kx-iconbtn" data-overlay-initial aria-label="Close" title="Close" @click="emit('close')">
          <Icon icon="tabler:x" aria-hidden="true" />
        </button>
      </div>
      <div class="kx-drawer-b"><slot /></div>
      <div v-if="$slots.footer" class="kx-drawer-f"><slot name="footer" /></div>
    </aside>
  </KxOverlay>
</template>
