<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import SettingsGroup from '@kickside/ui-kit/SettingsGroup.vue'
import { formatDate } from '@widgets/app/datetime'

// Linked accounts. Generate a short link code, then prove ownership of an external
// account by DMing the bot "link <code>". Lists the user's linked accounts and lets
// them unlink. Talks to the kickside/identity API through the host's authenticated
// client.

interface ExternalLink {
  provider: string
  external_id: string
  display_name?: string
  created_at?: number | string
}

interface AgentOption {
  id: string
  title: string
}

// Matches kickside.dm:consts GREETER_AGENT_ID; the default starting agent.
const GREETER_AGENT_ID = 'kickside.dm.agents:greeter'

const links = ref<ExternalLink[]>([])
const loading = ref(true)
const error = ref('')
const generating = ref(false)
const code = ref('')
const expiresIn = ref(0)
let codeExpiresAt = 0
let listed: Set<string> | undefined
const unlinking = ref('')
const agents = ref<AgentOption[]>([])
const selectedAgent = ref(GREETER_AGENT_ID)

const agentOptions = computed(() => [
  { label: 'Greeter (default)', value: GREETER_AGENT_ID },
  ...agents.value.map((a) => ({ label: a.title, value: a.id })),
])

const keyOf = (l: ExternalLink) => `${l.provider}:${l.external_id}`
const linkOf = (l: ExternalLink) => `${keyOf(l)}:${l.created_at}`
const linkedOn = (l: ExternalLink) => formatDate(l.created_at, { year: 'numeric', month: 'long', day: 'numeric' })

async function loadLinks() {
  loading.value = links.value.length === 0
  error.value = ''
  try {
    const { data } = await api.get('/api/v1/identity/links')
    if (!data?.success) throw new Error(data?.error || 'failed to load linked accounts')
    links.value = (data.links || []) as ExternalLink[]
    if (listed && links.value.some((l) => !listed?.has(linkOf(l)))) code.value = ''
    listed = new Set(links.value.map(linkOf))
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    loading.value = false
  }
}

async function loadAgents() {
  try {
    const { data } = await api.get('/api/v1/user-agents')
    if (!data?.success) return
    agents.value = ((data.agents || []) as Array<{ id: string; title?: string }>).map((a) => ({
      id: String(a.id),
      title: a.title || String(a.id),
    }))
  } catch {
    // Agent list is optional chrome; a failure leaves the greeter default.
  }
}

async function generate() {
  generating.value = true
  error.value = ''
  try {
    const body: Record<string, string> = {}
    if (selectedAgent.value && selectedAgent.value !== GREETER_AGENT_ID) {
      body.agent_id = `user_agent:${selectedAgent.value}`
    }
    const { data } = await api.post('/api/v1/identity/link-codes', body)
    if (!data?.success) throw new Error(data?.error || 'failed to generate code')
    code.value = String(data.code || '')
    expiresIn.value = Number(data.expires_in_seconds || 0)
    codeExpiresAt = Date.now() + expiresIn.value * 1000
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    generating.value = false
  }
}

async function unlink(l: ExternalLink) {
  const id = keyOf(l)
  unlinking.value = id
  error.value = ''
  try {
    const { data } = await api.post('/api/v1/identity/unlink', { provider: l.provider, external_id: l.external_id })
    if (!data?.success) throw new Error(data?.error || 'failed to unlink')
    await loadLinks()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    unlinking.value = ''
  }
}

// An account is linked in the chat app, so the list is read again on every return.
// The code stays for the way to the chat app and back, until it has run out or the
// list holds an account that the last read did not.
useHostVisibilityRefresh(async () => {
  if (Date.now() >= codeExpiresAt) code.value = ''
  await loadLinks()
  await loadAgents()
})
</script>

<template>
  <div class="ks-body">
    <SettingsGroup title="Link an account">
      <div class="ks-panel">
        <p class="ks-hint">Connect a chat account, such as Discord, so the bot knows it is you.</p>
        <div class="ks-generate">
          <div class="ks-field">
            <span class="ks-field-label">Starting agent</span>
            <Select
              v-model="selectedAgent"
              class="ks-select"
              :options="agentOptions"
              option-label="label"
              option-value="value"
              aria-label="Starting agent"
            />
          </div>
          <Button
            type="button"
            data-testid="identity-generate"
            :label="generating ? 'Generating…' : 'Generate link code'"
            :loading="generating"
            :disabled="generating"
            @click="generate" />
        </div>
        <span v-if="code" class="ks-code">{{ code }}</span>
        <p v-if="code" class="ks-hint">Send <code>link {{ code }}</code> to the bot in a direct message within {{ Math.round(expiresIn / 60) }} minutes.</p>
        <p v-else class="ks-hint">Generate a code, then send <code>link &lt;code&gt;</code> to the bot in a direct message.</p>
      </div>
    </SettingsGroup>

    <p v-if="error" class="ks-error" role="alert">{{ error }}</p>

    <SettingsGroup title="Your linked accounts">
      <p v-if="loading" class="ks-empty">Loading…</p>
      <p v-else-if="links.length === 0" class="ks-empty">No accounts linked yet.</p>
      <template v-else>
        <div v-for="l in links" :key="keyOf(l)" class="ks-item">
          <span class="ks-provider">{{ l.provider }}</span>
          <div class="ks-item-main">
            <span class="ks-item-name">{{ l.display_name || l.external_id }}</span>
            <span class="ks-item-sub">{{ l.external_id }}<template v-if="linkedOn(l)"> · linked {{ linkedOn(l) }}</template></span>
          </div>
          <Button
            type="button"
            class="ks-item-action"
            data-testid="identity-unlink"
            :data-link-key="keyOf(l)"
            :label="unlinking === keyOf(l) ? 'Removing…' : 'Unlink'"
            severity="danger"
            outlined
            :loading="unlinking === keyOf(l)"
            :disabled="unlinking === keyOf(l)"
            @click="unlink(l)" />
        </div>
      </template>
    </SettingsGroup>
  </div>
</template>
