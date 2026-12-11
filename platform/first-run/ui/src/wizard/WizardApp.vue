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
import { factComplete, type WizardStep } from './steps.ts'
import type { NavLayout } from './identity.ts'

// The setup wizard inside the workspace: the host renders it at its own route,
// so it navigates the same tab and loads components the way the workspace does.
const setup = useSetup()
const { identity, load: loadIdentity, save: saveIdentity } = useIdentity()
const identityError = ref('')

const count = computed(() => `Step ${setup.index.value + 1} of ${setup.steps.value.length}`)
const shellSteps = computed<ShellStep[]>(() => setup.steps.value.map(id => ({
  id, label: setup.label(id), state: setup.stepState(id), reachable: setup.reachable(id),
})))

// The steps edit the identity Appearance holds, so they open once it is read;
// otherwise a late read would overwrite what the owner already typed.
const identityRead = ref(false)

async function start() {
  await setup.boot()
  if (setup.view.value !== 'wizard') return
  try {
    await loadIdentity()
  } catch (cause) {
    identityError.value = apiMessage(cause, 'The workspace settings could not be read. Reload the page to try again.')
  } finally {
    identityRead.value = true
  }
}

watch(() => setup.current.value, () => { window.scrollTo({ top: 0 }) })

function openWorkspace() { host.navigate('/') }

// readFacts re-reads one fact from its owner after a step; a failed read keeps
// the owner on the step with what to do. One read runs at a time, so a repeated
// click cannot move the wizard twice.
const checking = ref(false)

async function readFacts(read: () => Promise<unknown>, what: string): Promise<boolean> {
  if (checking.value) return false
  checking.value = true
  try {
    await read()
    return true
  } catch (cause) {
    setup.stepError.value = apiMessage(cause, `${what} could not be read. Check the connection and try again.`)
    return false
  } finally {
    checking.value = false
  }
}

async function workspaceSaved() {
  if (!await readFacts(setup.refreshAppearance, 'The workspace settings')) return
  if (setup.facts.appearance.title) setup.complete('workspace')
  else setup.stepError.value = 'The workspace name did not save. Try again.'
}

// The rail shows each logo and layout edit before Appearance saves it; a
// skipped step shows the saved identity again.
function brandingEdited(edit: { logoUrl: string; layout: NavLayout }) {
  identity.logoUrl = edit.logoUrl
  identity.layout = edit.layout
}

function brandingSkipped() {
  brandingEdited(identity.saved)
  setup.skip('branding')
}

async function brandingDone(changed: boolean) {
  if (!changed) return brandingSkipped()
  if (!await readFacts(() => Promise.all([setup.refreshAppearance(), loadIdentity()]), 'The workspace settings')) return
  if (factComplete('branding', setup.facts)) setup.complete('branding')
  else setup.skip('branding')
}

async function modelsDone(configured: boolean) {
  if (!await readFacts(setup.refreshModels, 'The model setup')) return
  if (configured && setup.facts.modelReady) setup.complete('models')
  else setup.skip('models')
}

async function instrumentsNext() {
  if (!await readFacts(() => Promise.all([setup.refreshInstalled(), setup.refreshSetups()]), 'The installed modules')) return
  if (factComplete('instruments', setup.facts)) setup.complete('instruments')
  else setup.skip('instruments')
}

async function agentDone() {
  if (!await readFacts(setup.refreshTokens, 'The agent tokens')) return
  if (setup.facts.agentTokens > 0) setup.complete('agent')
  else setup.skip('agent')
}

const summary = computed<SummaryRow[]>(() => setup.wizardSteps.map((step: WizardStep) => {
  const state = setup.stepState(step)
  const row = { id: step, label: setup.label(step), state: state === 'done' ? 'done' as const : 'skipped' as const }
  switch (step) {
    case 'workspace': return { ...row, detail: identity.saved.name || identity.name }
    case 'branding': return { ...row, detail: `${identity.saved.logoUrl ? 'Your logo' : 'Default mark'}, ${identity.saved.layout === 'horizontal' ? 'top bar' : 'sidebar'} navigation` }
    case 'models': return { ...row, detail: setup.facts.modelReady ? 'A model backs the capabilities you picked' : 'Connect one later in Settings, Models' }
    case 'instruments': {
      const pending = setup.facts.pendingSetups.length
      if (pending) return { ...row, detail: `${pending} required setup${pending === 1 ? '' : 's'} to finish in Settings, Modules` }
      const included = setup.facts.included.filter(component => setup.facts.installed.has(component)).length
      return { ...row, detail: included ? `${included} included module${included === 1 ? '' : 's'} installed` : 'Install modules later in Settings, Modules' }
    }
    case 'agent': return { ...row, detail: setup.facts.agentTokens ? `${setup.facts.agentTokens} active agent token${setup.facts.agentTokens === 1 ? '' : 's'}` : 'Issue a token later in Keeper, MCP' }
  }
}))

const finishDeps = keeperFinishDeps(api, COMPONENT)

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

  <SoloView v-else-if="setup.view.value === 'password'" title="Set your password first">
    <div class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Opening the password step</div>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'error'" title="Setup could not load" :lead="setup.loadError.value">
    <template #actions><button type="button" class="kx-btn kx-btn-primary lg" @click="start">Try again</button></template>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'finished'" title="Opening your workspace">
    <div class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading the workspace</div>
  </SoloView>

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
    <Alert v-if="setup.stepError.value">{{ setup.stepError.value }}</Alert>
    <div v-if="checking" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Checking your progress</div>
    <div v-if="!identityRead" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading your workspace</div>
    <Transition v-else name="fr-step" mode="out-in">
      <KeepAlive>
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
          :count="count"
          @done="brandingDone"
          @change="brandingEdited"
          @skip="brandingSkipped"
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
      </KeepAlive>
    </Transition>
  </SetupShell>
</template>
