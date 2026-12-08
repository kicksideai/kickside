<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { Account } from './permissions.ts'
import { holdersOf } from './permissions.ts'

// Accounts assigned the role, read from the Users module's account list.
const props = defineProps<{ roleId: string, accounts: Account[], error: string }>()

const holders = computed(() => holdersOf(props.roleId, props.accounts))
</script>

<template>
  <section class="ks-holders" aria-label="Assigned to">
    <Icon icon="tabler:users" class="ks-holders-icon" aria-hidden="true" />
    <span class="ks-holders-label">Assigned to</span>
    <span v-if="error" class="ks-holders-empty" role="alert">Assignments are unavailable: {{ error }}</span>
    <ul v-else-if="holders.length" class="ks-holders-list">
      <li v-for="h in holders" :key="h.user_id" class="ks-holder" :title="h.email || h.full_name">
        <Icon v-if="h.bot_account" icon="tabler:robot" aria-label="Bot" />
        {{ h.full_name || h.email }}
      </li>
    </ul>
    <span v-else class="ks-holders-empty">No one yet. Assign roles in System → Users.</span>
  </section>
</template>
