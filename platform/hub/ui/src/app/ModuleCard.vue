<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { relativeTime } from '@widgets/app/datetime'
import type { HubModuleListItem } from '../keeper-hub.ts'
import {
  fmtNum, formatLicense, isAppModule, moduleAccent, moduleComponent, moduleIcon, moduleIsPrivate, moduleLabel,
} from '../lib.ts'

// One module of the catalog. The width of its .mod-grid decides the shape: a tile, or on a phone a two-line row.
const props = defineProps<{ module: HubModuleListItem }>()
defineEmits<{ open: [] }>()
const m = computed(() => props.module)
</script>

<template>
  <button type="button" class="hub-card" :style="{ '--accent': moduleAccent(m) }" @click="$emit('open')">
    <span class="mod-icon"><Icon :icon="moduleIcon(m)" aria-hidden="true" /></span>
    <span v-cut-title class="mod-name kx-cut">{{ moduleLabel(m) }}</span>
    <span class="mod-tags">
      <span v-if="isAppModule(m)" class="hub-tag kx-tag-sm badge-app">app</span>
      <span v-if="moduleIsPrivate(m)" class="hub-tag kx-tag-sm badge-private" title="Private Hub module"><Icon icon="tabler:lock" aria-hidden="true" />private</span>
      <span v-if="m.deprecated" class="hub-tag kx-tag-sm badge-warn">deprecated</span>
      <span class="hub-tag kx-tag-sm">{{ m.latest_version || '—' }}</span>
    </span>
    <span v-cut-title class="mod-org kx-cut">{{ moduleComponent(m) }}</span>
    <span v-cut-title class="mod-desc">{{ m.description }}</span>
    <span class="mod-foot">
      <span class="foot-stat"><Icon icon="tabler:download" class="km-i-xs" aria-hidden="true" /> {{ fmtNum(m.total_downloads) }}</span>
      <span v-if="m.favorites_count" class="foot-stat"><Icon icon="tabler:star" class="km-i-xs" aria-hidden="true" /> {{ m.favorites_count }}</span>
      <span v-if="m.license" class="foot-stat km-dim" :title="m.license">{{ formatLicense(m.license) }}</span>
      <span v-if="m.update_time" class="foot-stat km-dim km-ml-auto">{{ relativeTime(m.update_time, { maxUnit: 'year' }) }}</span>
    </span>
  </button>
</template>
