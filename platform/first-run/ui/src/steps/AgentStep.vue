<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'

// Issues a Keeper administrator token so an external AI client can connect to
// this workspace over MCP. The token shows once and never enters setup progress.
const props = defineProps<{ count: string; workspaceName: string; existingTokens: number }>()
const emit = defineEmits<{ done: []; skip: []; back: [] }>()

const token = ref('')
const serverUrl = ref('')
const busy = ref(false)
const error = ref('')
const copied = ref('')
const saved = ref(false)
type Client = 'claude-code' | 'cursor' | 'other'
const client = ref<Client>('claude-code')
const CLIENTS: { id: Client; label: string }[] = [
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'cursor', label: 'Cursor' },
  { id: 'other', label: 'Other client' },
]

// A cloud connector (claude.ai, Claude Desktop connectors) calls the server from the
// internet, so it reaches this workspace only through a public address.
const isLocal = computed(() => {
  try { return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(serverUrl.value).hostname) } catch { return false }
})

const claudeCodeCommand = computed(() =>
  `claude mcp add --transport http kickside ${serverUrl.value} --header "Authorization: Bearer ${token.value}"`)

const clientConfig = computed(() => JSON.stringify(
  { mcpServers: { kickside: { type: 'http', url: serverUrl.value, headers: { Authorization: `Bearer ${token.value}` } } } },
  null, 2,
))

async function issue() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    if (!serverUrl.value) {
      const { data } = await api.get<{ config?: { url?: string } }>('/api/v1/keeper/mcp/scopes')
      serverUrl.value = data.config?.url || ''
    }
    const label = `${props.workspaceName.trim() || 'Workspace'} agent`
    const { data } = await api.post<{ success?: boolean; error?: string; token?: { token?: string } }>(
      '/api/v1/keeper/mcp/tokens', { label, preset: 'root' })
    if (data?.success && data.token?.token) token.value = data.token.token
    else error.value = data?.error || 'The token could not be issued.'
  } catch (cause) {
    error.value = errMsg(cause, 'The token could not be issued. Try again.')
  } finally {
    busy.value = false
  }
}

async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = what
    setTimeout(() => { if (copied.value === what) copied.value = '' }, 1600)
  } catch {
    error.value = 'The browser blocked copying. Select the text and copy it.'
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Connect an external agent"
    lead="Optional. An AI client such as Claude Code or Cursor can use this workspace's tools, knowledge and automations over MCP with an administrator token. You can skip this and connect later from MCP in the sidebar."
    :error="error"
    :primary="token ? 'Continue' : 'Issue a token'"
    :primary-busy="busy"
    :primary-disabled="Boolean(token) && !saved"
    can-back
    :skip-label="token ? undefined : props.existingTokens ? 'Continue without a new token' : 'Skip for now'"
    @primary="token ? emit('done') : issue()"
    @skip="props.existingTokens ? emit('done') : emit('skip')"
    @back="emit('back')"
  >
    <Alert v-if="props.existingTokens && !token" tone="info">
      This workspace already has {{ props.existingTokens }} agent token{{ props.existingTokens === 1 ? '' : 's' }}. Manage tokens in MCP, in the sidebar.
    </Alert>
    <template v-if="token">
      <Alert tone="warn">This token can read and change everything in the workspace. Store it like a password; it is not shown again. Revoke it in MCP, in the sidebar, if it leaks.</Alert>
      <div class="fr-secret">
        <div class="fr-secret-row">
          <span class="fr-secret-key">Server URL</span>
          <code class="fr-code">{{ serverUrl }}</code>
          <button type="button" class="kx-btn kx-btn-ghost" @click="copy(serverUrl, 'url')">
            <Icon :icon="copied === 'url' ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />{{ copied === 'url' ? 'Copied' : 'Copy' }}
          </button>
        </div>
        <div class="fr-secret-row">
          <span class="fr-secret-key">Token</span>
          <code class="fr-code">{{ token }}</code>
          <button type="button" class="kx-btn kx-btn-ghost" @click="copy(token, 'token')">
            <Icon :icon="copied === 'token' ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />{{ copied === 'token' ? 'Copied' : 'Copy' }}
          </button>
        </div>
      </div>
      <div class="fr-field">
        <div role="tablist" aria-label="Your AI client" class="fr-section-head">
          <button
            v-for="option in CLIENTS"
            :key="option.id"
            type="button"
            role="tab"
            class="kx-btn"
            :class="client === option.id ? 'kx-btn-soft' : 'kx-btn-ghost'"
            :aria-selected="client === option.id"
            @click="client = option.id"
          >{{ option.label }}</button>
        </div>
        <template v-if="client === 'claude-code'">
          <div class="fr-section-head">
            <span class="fr-field-label">Run this once in a terminal</span>
            <button type="button" class="kx-btn kx-btn-ghost" @click="copy(claudeCodeCommand, 'command')">
              <Icon :icon="copied === 'command' ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />{{ copied === 'command' ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <pre class="fr-code">{{ claudeCodeCommand }}</pre>
        </template>
        <template v-else>
          <div class="fr-section-head">
            <span class="fr-field-label">{{ client === 'cursor' ? 'Paste into ~/.cursor/mcp.json, or .cursor/mcp.json in a project' : 'Client configuration (the mcpServers format)' }}</span>
            <button type="button" class="kx-btn kx-btn-ghost" @click="copy(clientConfig, 'config')">
              <Icon :icon="copied === 'config' ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />{{ copied === 'config' ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <pre class="fr-code">{{ clientConfig }}</pre>
        </template>
      </div>
      <Alert v-if="isLocal" tone="info">
        This address works for clients on this computer. claude.ai and Claude Desktop connectors call the server from the internet, so they cannot reach it; they need a public address for this workspace.
      </Alert>
      <label class="fr-check">
        <input v-model="saved" type="checkbox">
        <span>I saved the token. It is not shown again.</span>
      </label>
      <span class="fr-sr" aria-live="polite">{{ copied ? 'Copied to the clipboard' : '' }}</span>
    </template>
  </StepFrame>
</template>
