<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { api, host } from '@wippy-fe/proxy'
import { apiMessage } from '../apiMessage.ts'
import SetupShell, { type ShellStep } from '../components/SetupShell.vue'
import SoloView from '../components/SoloView.vue'
import Alert from '../components/Alert.vue'
import WorkspaceStep from '../steps/WorkspaceStep.vue'
import BrandingStep from '../steps/BrandingStep.vue'
import ModelsStep from '../steps/ModelsStep.vue'
import InstrumentsStep from '../steps/InstrumentsStep.vue'
import AgentStep from '../steps/AgentStep.vue'
import DoneStep, { type SummaryRow } from '../steps/DoneStep.vue'
import { COMPONENT, OWNER_API, useSetup } from './useSetup.ts'
import { useIdentity } from './identity.ts'
import { keeperFinishDeps } from './finish.ts'
import { instrumentsInstalled, type SkippableStep } from './steps.ts'

// The setup wizard inside the workspace: the host renders it at its own route,
// so it navigates the same tab and loads components the way the workspace does.
const setup = useSetup()
const { identity, logoUpload, load: loadIdentity, save: saveIdentity } = useIdentity()
const identityError = ref('')

const count = computed(() => `Step ${setup.index.value + 1} of ${setup.steps.value.length}`)
const shellSteps = computed<ShellStep[]>(() => setup.steps.value.map(id => ({
  id, label: setup.label(id), state: setup.stepState(id), reachable: setup.reachable(id),
})))

async function start() {
  await setup.boot()
  if (setup.view.value !== 'wizard') return
  try {
    await loadIdentity()
  } catch (cause) {
    identityError.value = apiMessage(cause, 'The workspace settings could not be read.')
  }
}

watch(() => setup.current.value, () => { window.scrollTo({ top: 0 }) })

function openWorkspace() { host.navigate('/') }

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

async function modelsDone(configured: boolean) {
  try {
    await setup.refreshModels()
  } catch (cause) {
    setup.checkpointError.value = apiMessage(cause, 'The model setup could not be read. Try again.')
    return
  }
  if (configured && setup.facts.modelReady) await setup.complete('models')
  else await setup.skip('models')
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
  try {
    await setup.refreshTokens()
  } catch (cause) {
    setup.checkpointError.value = apiMessage(cause, 'The agent tokens could not be read. Try again.')
    return
  }
  if (setup.facts.agentTokens > 0) await setup.complete('agent')
  else await setup.skip('agent')
}

const summary = computed<SummaryRow[]>(() => setup.wizardSteps.map((step: SkippableStep) => {
  const state = setup.stepState(step)
  const row = { id: step, label: setup.label(step), state: state === 'done' ? 'done' as const : 'skipped' as const }
  switch (step) {
    case 'workspace': return { ...row, detail: identity.saved.name || identity.name }
    case 'branding': return { ...row, detail: `${identity.saved.logoUrl ? 'Your logo' : 'Default mark'}, ${identity.saved.layout === 'horizontal' ? 'top bar' : 'sidebar'} navigation` }
    case 'models': return { ...row, detail: setup.facts.modelReady ? 'A model backs the capabilities you picked' : 'Connect one later in Settings, Models' }
    case 'instruments': {
      const installed = setup.checkpoint.value.roots.filter(root => setup.facts.installed.has(root.toLowerCase())).length
      return { ...row, detail: installed ? `${installed} module${installed === 1 ? '' : 's'} installed` : 'Install modules later in Settings, Modules' }
    }
    case 'agent': return { ...row, detail: setup.facts.agentTokens ? `${setup.facts.agentTokens} agent token${setup.facts.agentTokens === 1 ? '' : 's'} issued` : 'Issue a token later in Keeper, MCP' }
  }
  return { ...row, detail: '' }
}))

const finishDeps = keeperFinishDeps(setup.hub, COMPONENT, api)

function finished() {
  setup.view.value = 'finished'
  openWorkspace()
}

onMounted(start)
</script>

<template>
  <div v-if="setup.view.value === 'loading'" class="fr-solo-main fr-fill">
    <div class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading setup</div>
  </div>

  <SoloView v-else-if="setup.view.value === 'not-owner'" title="Setup belongs to the workspace owner" lead="Only the account that created this workspace finishes its setup. Everything else is in the workspace.">
    <template #actions><button type="button" class="kx-btn kx-btn-primary lg" @click="openWorkspace">Open workspace</button></template>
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
    :subtitle="setup.owner.value?.email || 'Workspace setup'"
    finish-later
    @go="setup.go"
    @finish-later="openWorkspace"
  >
    <Alert v-if="identityError" tone="warn">{{ identityError }}</Alert>
    <Alert v-if="setup.checkpointError.value">{{ setup.checkpointError.value }}</Alert>
    <Transition name="fr-step" mode="out-in">
      <WorkspaceStep
        v-if="setup.current.value === 'workspace'"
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
        :logo-upload="logoUpload"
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
        :recommendations-endpoint="`${OWNER_API}/recommendations`"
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
        @open-workspace="openWorkspace"
      />
    </Transition>
  </SetupShell>
</template>
