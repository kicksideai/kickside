<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { api, apiMessage } from '@wippy-fe/proxy'
import type { SetupConfig } from './config.ts'
import SetupShell, { type ShellStep } from './components/SetupShell.vue'
import SoloView from './components/SoloView.vue'
import Alert from './components/Alert.vue'
import AccountStep from './steps/AccountStep.vue'
import PasswordStep from './steps/PasswordStep.vue'
import WorkspaceStep from './steps/WorkspaceStep.vue'
import BrandingStep from './steps/BrandingStep.vue'
import ModelsStep from './steps/ModelsStep.vue'
import InstrumentsStep from './steps/InstrumentsStep.vue'
import AgentStep from './steps/AgentStep.vue'
import DoneStep, { type SummaryRow } from './steps/DoneStep.vue'
import { useSetup } from './wizard/useSetup.ts'
import { useIdentity } from './wizard/identity.ts'
import { keeperFinishDeps } from './wizard/finish.ts'
import { instrumentsInstalled, type SkippableStep } from './wizard/steps.ts'

const props = defineProps<{ config: SetupConfig }>()
const setup = useSetup(props.config)
const { identity, load: loadIdentity, save: saveIdentity } = useIdentity()
const identityError = ref('')

const count = computed(() => `Step ${setup.index.value + 1} of ${setup.steps.value.length}`)
const shellSteps = computed<ShellStep[]>(() => setup.steps.value.map(id => ({
  id, label: setup.label(id), state: setup.stepState(id), reachable: setup.reachable(id),
})))
const signedIn = computed(() => setup.view.value === 'wizard')
const subtitle = computed(() => setup.owner.value?.email || 'Workspace setup')

async function start() {
  await setup.boot()
  if (setup.view.value !== 'wizard') return
  try {
    await loadIdentity()
  } catch (cause) {
    identityError.value = apiMessage(cause, 'The workspace settings could not be read.')
  }
}

async function accountCreated(token: string) {
  await setup.accountCreatedWith(token)
  if (setup.view.value === 'wizard') await loadIdentity().catch(() => undefined)
}

watch(() => setup.current.value, () => { window.scrollTo({ top: 0 }) })

function finishLater() { window.location.assign('/') }
function reload() { window.location.reload() }

async function workspaceSaved() {
  setup.facts.appearance = { ...setup.facts.appearance, title: true }
  await setup.complete('workspace')
}

async function brandingDone(changed: boolean) {
  if (!changed) return setup.skip('branding')
  setup.facts.appearance = {
    ...setup.facts.appearance,
    logo: setup.facts.appearance.logo || identity.saved.logoUrl !== '',
    layout: true,
  }
  await setup.complete('branding')
}

async function modelsDone() {
  setup.facts.modelReady = true
  await setup.complete('models')
}

async function instrumentsNext() {
  try {
    await setup.refreshInstalled()
  } catch (cause) {
    setup.checkpointError.value = apiMessage(cause, 'The installed modules could not be read. Try again.')
    return
  }
  if (instrumentsInstalled(setup.checkpoint.value, setup.facts)) await setup.complete('instruments')
  else await setup.skip('instruments')
}

async function agentDone() {
  const { data } = await api.get<{ count?: number }>('/api/v1/keeper/mcp/tokens').catch(() => ({ data: { count: setup.facts.agentTokens + 1 } }))
  setup.facts.agentTokens = data.count ?? setup.facts.agentTokens + 1
  await setup.complete('agent')
}

const summary = computed<SummaryRow[]>(() => setup.wizardSteps.map((step: SkippableStep) => {
  const state = setup.stepState(step)
  const row = { id: step, label: setup.label(step), state: state === 'done' ? 'done' as const : 'skipped' as const }
  switch (step) {
    case 'workspace': return { ...row, detail: identity.saved.name || identity.name }
    case 'branding': return { ...row, detail: `${identity.saved.logoUrl ? 'Your logo' : 'Default mark'}, ${identity.saved.layout === 'horizontal' ? 'top bar' : 'sidebar'} navigation` }
    case 'models': return { ...row, detail: setup.facts.modelReady ? 'A model backs every capability you picked' : 'Connect one later in Settings, Models' }
    case 'instruments': {
      const installed = setup.checkpoint.value.roots.filter(root => setup.facts.installed.has(root.toLowerCase())).length
      return { ...row, detail: installed ? `${installed} module${installed === 1 ? '' : 's'} installed` : 'Install modules later in Settings, Modules' }
    }
    case 'agent': return { ...row, detail: setup.facts.agentTokens ? `${setup.facts.agentTokens} agent token${setup.facts.agentTokens === 1 ? '' : 's'} issued` : 'Issue a token later in Keeper, MCP' }
  }
  return { ...row, detail: '' }
}))

const finishDeps = computed(() => keeperFinishDeps(setup.hub, props.config.component, async () => {
  await api.delete(`${props.config.ownerApi}/checkpoint`)
}))

function finished() {
  setup.view.value = 'finished'
  window.location.replace('/')
}

onMounted(start)
</script>

<template>
  <div v-if="setup.view.value === 'loading'" class="fr-solo-main fr-fill">
    <div class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading setup</div>
  </div>

  <SoloView v-else-if="setup.view.value === 'exposed'" title="Set up KickSide from its own machine" lead="This instance is reachable from other machines, so the account form is not offered here.">
    <p class="fr-hint">Restart it with the same data, a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup in a browser on the host, create the administrator, then restore the original network settings.</p>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'signin'" title="This workspace is set up" lead="Sign in to open it. The owner continues any unfinished setup from the workspace.">
    <template #actions><a class="kx-btn kx-btn-primary lg" href="/login">Sign in</a></template>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'not-owner'" title="Setup belongs to the workspace owner" lead="Only the account that created this workspace finishes its setup. Everything else is in the workspace.">
    <template #actions><a class="kx-btn kx-btn-primary lg" href="/">Open workspace</a></template>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'error'" title="Setup could not load" :lead="setup.loadError.value">
    <template #actions><button type="button" class="kx-btn kx-btn-primary lg" @click="start">Try again</button></template>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'finished'" title="Opening your workspace" />

  <SetupShell
    v-else
    :steps="shellSteps"
    :workspace-name="identity.name"
    :logo-url="identity.logoUrl"
    :subtitle="subtitle"
    :finish-later="signedIn"
    @go="setup.go"
    @finish-later="finishLater"
  >
    <Alert v-if="identityError" tone="warn">{{ identityError }}</Alert>
    <Alert v-if="setup.checkpointError.value">{{ setup.checkpointError.value }}</Alert>
    <Transition name="fr-step" mode="out-in">
      <AccountStep
        v-if="setup.view.value === 'account'"
        key="account"
        :account-api="props.config.accountApi"
        :count="count"
        @created="accountCreated"
        @sealed="reload"
        @exposed="setup.view.value = 'exposed'"
      />
      <PasswordStep
        v-else-if="setup.current.value === 'password'"
        key="password"
        :email="setup.owner.value?.email || ''"
        :count="count"
        @done="setup.passwordSet"
        @signed-out="setup.view.value = 'signin'"
      />
      <WorkspaceStep
        v-else-if="setup.current.value === 'workspace'"
        key="workspace"
        :identity="identity"
        :count="count"
        :can-back="false"
        :save="saveIdentity"
        @done="workspaceSaved"
      />
      <BrandingStep
        v-else-if="setup.current.value === 'branding'"
        key="branding"
        :identity="identity"
        :count="count"
        :save="saveIdentity"
        @done="brandingDone"
        @skip="setup.skip('branding')"
        @back="setup.back"
      />
      <ModelsStep
        v-else-if="setup.current.value === 'models'"
        key="models"
        :count="count"
        @done="modelsDone"
        @skip="setup.skip('models')"
        @back="setup.back"
      />
      <InstrumentsStep
        v-else-if="setup.current.value === 'instruments'"
        key="instruments"
        :count="count"
        :recommendations-endpoint="`${props.config.ownerApi}/recommendations`"
        :model-ready="setup.facts.modelReady"
        :progress="{ setups: setup.checkpoint.value.setups, ...setup.progress }"
        @next="instrumentsNext"
        @back="setup.back"
      />
      <AgentStep
        v-else-if="setup.current.value === 'agent'"
        key="agent"
        :count="count"
        :workspace-name="identity.saved.name || identity.name"
        :existing-tokens="setup.facts.agentTokens"
        @done="agentDone"
        @skip="setup.skip('agent')"
        @back="setup.back"
      />
      <DoneStep
        v-else
        key="done"
        :count="count"
        :rows="summary"
        :finish="finishDeps"
        @back="setup.back"
        @finished="finished"
      />
    </Transition>
  </SetupShell>
</template>
