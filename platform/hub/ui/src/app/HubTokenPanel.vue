<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import type { useModulesPage } from './useModulesPage.ts'

const props = defineProps<{ page: ReturnType<typeof useModulesPage> }>()
const {
  HUB_PORTAL, hubStatus, hubToken, hubConnecting, hubOrgs, hubIdentity, hubTokenStored, hubTokenExpired,
  hubExpiry, saveHubToken, clearHubToken,
} = props.page
</script>

<template>
  <div class="km-hub-auth-panel">
    <div class="km-hub-auth-title">Wippy Hub token</div>

    <!-- Active token: show who it belongs to and the orgs it grants. -->
    <div v-if="hubTokenStored" class="km-hub-auth-active" :class="hubTokenExpired && 'is-expired'">
      <div class="km-hub-auth-row">
        <Icon :icon="hubTokenExpired ? 'tabler:alert-triangle' : 'tabler:circle-check-filled'" :class="['km-i-sm', hubTokenExpired ? 'km-hub-warn' : 'km-hub-ok']" aria-hidden="true" />
        <span>{{ hubTokenExpired ? 'Token expired' : 'Token active' }}<template v-if="hubIdentity"> — <strong>{{ hubIdentity }}</strong></template></span>
      </div>
      <div v-if="hubStatus?.registry" class="km-hub-auth-meta">{{ hubStatus.registry }}</div>
      <div v-if="hubExpiry" class="km-hub-auth-meta">Expires {{ hubExpiry }}</div>
      <div v-if="hubOrgs.length" class="km-hub-auth-orgs">
        <div class="km-hub-auth-orgs-label">Organizations</div>
        <div v-for="org in hubOrgs" :key="org.id || org.name" class="km-hub-auth-org">
          <Icon icon="tabler:building" class="km-i-sm" aria-hidden="true" />
          <span class="km-hub-auth-org-name">{{ org.display_name || org.name }}</span>
          <span v-if="org.role" class="km-hub-auth-org-role">{{ org.role }}</span>
        </div>
      </div>
    </div>

    <p class="km-hub-auth-hint">
      {{ hubTokenStored ? 'Replace the token, or' : 'Paste a Hub registry token to browse and install private modules.' }}
      <template v-if="hubTokenStored">create a new one</template>
      <a :href="HUB_PORTAL" target="_blank" rel="noopener">{{ hubTokenStored ? '↗' : 'Create one →' }}</a>
    </p>
    <input
      v-model="hubToken"
      type="password"
      class="km-input km-hub-auth-input"
      placeholder="wpy_…"
      autocomplete="off"
      @keyup.enter="saveHubToken"
    />
    <div class="km-hub-auth-actions">
      <Button size="small" :disabled="hubConnecting" @click="saveHubToken">
        <Icon :icon="hubConnecting ? 'tabler:loader-2' : 'tabler:device-floppy'" :class="['km-i', hubConnecting && 'spin']" aria-hidden="true" />
        {{ hubConnecting ? 'Saving…' : hubTokenStored ? 'Replace token' : 'Save token' }}
      </Button>
      <Button v-if="hubTokenStored" size="small" severity="secondary" outlined @click="clearHubToken">
        <Icon icon="tabler:trash" class="km-i" aria-hidden="true" /> Clear
      </Button>
    </div>
  </div>
</template>
