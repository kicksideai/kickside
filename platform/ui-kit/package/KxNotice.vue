<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

// Inline banner with a dismiss control, over the kx-notice tones.
const props = withDefaults(defineProps<{ severity?: 'info' | 'danger' | 'success' }>(), { severity: 'info' })
const emit = defineEmits<{ (e: 'dismiss'): void }>()

const tone = computed(() => (props.severity === 'danger' ? 'error' : props.severity))
const icon = computed(() =>
  props.severity === 'danger' ? 'tabler:alert-triangle' : props.severity === 'success' ? 'tabler:circle-check' : 'tabler:info-circle',
)
</script>

<template>
  <div class="kx-notice" :class="tone" role="status">
    <Icon :icon="icon" aria-hidden="true" />
    <span class="kx-notice-text"><slot /></span>
    <button type="button" class="kx-iconbtn sm" aria-label="Dismiss" @click="emit('dismiss')">
      <Icon icon="tabler:x" aria-hidden="true" />
    </button>
  </div>
</template>
