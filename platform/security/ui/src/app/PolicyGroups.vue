<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import type { Policy } from '../types.ts'
import PolicyCard from './PolicyCard.vue'
import { groupPolicies } from './permissions.ts'

// Permissions grouped by the module surface that declares them.
const props = defineProps<{ policies: Policy[], titles: Map<string, string>, mode: 'palette' | 'locked' }>()
const emit = defineEmits<{ add: [id: string] }>()

const groups = computed(() => groupPolicies(props.policies, props.titles))
</script>

<template>
  <section v-for="group in groups" :key="group.surface" class="ks-pgroup" :aria-label="group.title">
    <header class="ks-pgroup-head">
      <span class="ks-pgroup-title">{{ group.title }}</span>
      <span v-if="group.policies.length > 1" class="ks-pane-sub">{{ group.policies.length }}</span>
    </header>
    <PolicyCard v-for="p in group.policies" :key="p.id" :policy="p" :mode="mode" module-shown @add="emit('add', p.id)" />
  </section>
</template>
