<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'

const props = withDefaults(defineProps<{ tone?: 'error' | 'info' | 'ok' | 'warn' }>(), { tone: 'error' })
const ICONS = { error: 'tabler:alert-circle', info: 'tabler:info-circle', ok: 'tabler:circle-check', warn: 'tabler:alert-triangle' }
</script>

<template>
  <div class="fr-alert" :class="props.tone !== 'error' && props.tone" :role="props.tone === 'error' ? 'alert' : 'status'">
    <Icon :icon="ICONS[props.tone]" aria-hidden="true" />
    <div class="fr-alert-body">
      <slot />
      <div v-if="$slots.actions" class="fr-alert-actions"><slot name="actions" /></div>
    </div>
  </div>
</template>
