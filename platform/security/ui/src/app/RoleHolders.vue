<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import Button from '@kickside/ui-kit/KxButton.vue'
import { messageOf } from './useSecurityApi'

interface Holder {
  user_id: string
  email: string
  full_name: string | null
  bot_account?: boolean
}

const props = defineProps<{ roleId: string, revision: number }>()

const PAGE_SIZE = 50
const holders = ref<Holder[]>([])
const offset = ref(0)
const hasNext = ref(false)
const loading = ref(false)
const error = ref('')
let request = 0

async function load(pageOffset: number): Promise<void> {
  const current = ++request
  const params = new URLSearchParams({
    group_id: props.roleId,
    limit: String(PAGE_SIZE + 1),
    offset: String(pageOffset),
  })
  error.value = ''
  loading.value = true
  try {
    const { data } = await api.get(`/api/v1/users?${params}`)
    if (current !== request) return
    const users = Array.isArray(data?.users) ? data.users as Holder[] : []
    holders.value = users.slice(0, PAGE_SIZE)
    offset.value = pageOffset
    hasNext.value = users.length > PAGE_SIZE
  }
  catch (e) {
    if (current === request) error.value = messageOf(e, 'Failed to load role holders')
  }
  finally {
    if (current === request) loading.value = false
  }
}

watch(() => [props.roleId, props.revision], () => {
  holders.value = []
  offset.value = 0
  hasNext.value = false
  void load(0)
}, { immediate: true })
</script>

<template>
  <section class="ks-holders" aria-label="Assigned to" :aria-busy="loading">
    <Icon icon="tabler:users" class="ks-holders-icon" aria-hidden="true" />
    <span class="ks-holders-label">Assigned to</span>
    <span v-if="error" class="ks-holders-empty" role="alert">Assignments are unavailable: {{ error }}</span>
    <ul v-if="holders.length" class="ks-holders-list">
      <li v-for="holder in holders" :key="holder.user_id" class="ks-holder" :title="holder.email || holder.full_name || undefined">
        <Icon v-if="holder.bot_account" icon="tabler:robot" aria-label="Bot" />
        {{ holder.full_name || holder.email }}
      </li>
    </ul>
    <span v-else-if="loading" class="ks-holders-empty">Loading assignments…</span>
    <span v-else-if="!error" class="ks-holders-empty">
      {{ offset ? 'No assignments on this page.' : 'No one yet. Assign roles in System → Users.' }}
    </span>
    <Button v-if="offset" small variant="soft" :disabled="loading" @click="load(offset - PAGE_SIZE)">Previous</Button>
    <Button v-if="hasNext" small variant="soft" :disabled="loading" @click="load(offset + PAGE_SIZE)">Next</Button>
  </section>
</template>
