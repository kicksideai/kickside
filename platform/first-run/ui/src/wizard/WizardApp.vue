<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api, host } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import SoloView from '../components/SoloView.vue'
import Alert from '../components/Alert.vue'
import ChecklistItem from '../components/ChecklistItem.vue'
import FeatureShowcase from '../components/FeatureShowcase.vue'
import WorkspaceStep from '../steps/WorkspaceStep.vue'
import BrandingStep from '../steps/BrandingStep.vue'
import ModelsStep from '../steps/ModelsStep.vue'
import InstrumentsStep from '../steps/InstrumentsStep.vue'
import AgentStep from '../steps/AgentStep.vue'
import FinishBar from '../steps/FinishBar.vue'
import { OWNER_API, useSetup } from './useSetup.ts'
import { useIdentity } from './identity.ts'
import { finishSetup } from './finish.ts'
import { addedInstalled, includedInstalled, installRunCounts, installRunNeedsAttention, ITEMS, itemState, type ItemId } from './items.ts'
import type { NavLayout } from './identity.ts'

// The Finish setup checklist inside the workspace: the host renders it at its
// own route, so it navigates the same tab and loads components the way the
// workspace does. Every item is optional and holds the step of its owner.
const setup = useSetup()
const { identity, load: loadIdentity, save: saveIdentity } = useIdentity()
const identityError = ref('')
const openItem = ref<ItemId | null>(null)

// The items edit the identity Appearance holds, so they open once it is read;
// otherwise a late read would overwrite what the owner already typed.
const identityRead = ref(false)

async function start() {
  await setup.boot()
  if (setup.view.value === 'closed') return openWorkspace()
  if (setup.view.value !== 'checklist') return
  // A module install that is going, stopped or left failures opens the Modules item, where it shows.
  if (setup.facts.installRun.state === 'running' || installRunNeedsAttention(setup.facts)) openItem.value = 'instruments'
  try {
    await loadIdentity()
  } catch (cause) {
    identityError.value = errMsg(cause, 'The workspace settings could not be read. Reload the page to try again.')
  } finally {
    identityRead.value = true
  }
}

function openWorkspace() { host.navigate('/') }

function toggle(id: ItemId) { openItem.value = openItem.value === id ? null : id }
function close() { openItem.value = null }

// readFacts re-reads one fact from its owner after an item; a failed read keeps
// the item open with what to do. One read runs at a time, so a repeated
// click cannot close the item twice.
const checking = ref(false)

async function readFacts(read: () => Promise<unknown>, what: string): Promise<boolean> {
  if (checking.value) return false
  checking.value = true
  setup.stepError.value = ''
  try {
    await read()
    return true
  } catch (cause) {
    setup.stepError.value = errMsg(cause, `${what} could not be read. Check the connection and try again.`)
    return false
  } finally {
    checking.value = false
  }
}

async function workspaceSaved() {
  if (!await readFacts(setup.refreshAppearance, 'The workspace settings')) return
  if (setup.facts.appearance.title) close()
  else setup.stepError.value = 'The workspace name did not save. Try again.'
}

// The header shows each logo and layout edit before Appearance saves it; a
// left item shows the saved identity again.
function brandingEdited(edit: { logoUrl: string; layout: NavLayout }) {
  identity.logoUrl = edit.logoUrl
  identity.layout = edit.layout
}

function brandingClosed() {
  brandingEdited(identity.saved)
  close()
}

async function brandingDone(changed: boolean) {
  if (!changed) return brandingClosed()
  if (!await readFacts(() => Promise.all([setup.refreshAppearance(), loadIdentity()]), 'The workspace settings')) return
  close()
}

async function modelsDone() {
  if (!await readFacts(setup.refreshModels, 'The model setup')) return
  close()
}

async function instrumentsDone() {
  if (!await readFacts(() => Promise.all([setup.refreshInstalled(), setup.refreshSetups(), setup.markModulesReviewed()]), 'The installed modules')) return
  close()
}

async function agentDone() {
  if (!await readFacts(setup.refreshTokens, 'The agent tokens')) return
  close()
}

function plural(count: number, one: string, many: string) { return count === 1 ? one : many }

function detail(id: ItemId): string {
  const facts = setup.facts
  switch (id) {
    case 'workspace': return identity.saved.name || 'KickSide'
    case 'branding': return `${identity.saved.logoUrl ? 'Your logo' : 'Default mark'}, ${identity.saved.layout === 'horizontal' ? 'top bar' : 'sidebar'} navigation`
    case 'models': return facts.modelReady ? 'Ready — your AI model is connected.' : 'No model yet. Connect one in System → Models any time.'
    case 'instruments': {
      const run = installRunCounts(facts)
      if (facts.installRun.state === 'running') return `Installing ${run.installed} of ${run.total} ${plural(run.total, 'module', 'modules')}`
      if (facts.installRun.state === 'interrupted') return 'The module install stopped. Open Modules to resume it.'
      if (run.failed) return `${run.failed} ${plural(run.failed, 'module', 'modules')} failed to install. Open Modules to retry.`
      const pending = facts.pendingSetups.length
      if (pending) return `${pending} required ${plural(pending, 'setup', 'setups')} to finish in System → Modules`
      const included = includedInstalled(facts).length
      if (!included) return 'Add modules in System → Modules any time.'
      const added = addedInstalled(facts).length
      if (added) return `${included} built in, ${added} added. Add more in System → Modules.`
      return `${included} built-in ${plural(included, 'module', 'modules')} installed. Add more in System → Modules.`
    }
    case 'agent': return facts.agentTokens
      ? `${facts.agentTokens} agent ${plural(facts.agentTokens, 'token', 'tokens')} issued`
      : 'None connected. Issue a token in MCP, in the sidebar, any time.'
  }
}

const hasProgress = computed(() => ITEMS.some(item => itemState(item.id, setup.facts) === 'done'))

const finish = () => finishSetup(api)

function finished() {
  setup.view.value = 'finished'
  openWorkspace()
}

onMounted(start)
</script>

<template>
  <div v-if="setup.view.value === 'loading'" class="fr-solo-main fr-fill">
    <div class="fr-loading" role="status"><span class="fr-spin" aria-hidden="true" /> Loading setup</div>
  </div>

  <SoloView v-else-if="setup.view.value === 'password'" title="Set your password first">
    <div class="fr-loading" role="status"><span class="fr-spin" aria-hidden="true" /> Opening the password step</div>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'error'" title="Setup could not load" :lead="setup.loadError.value">
    <template #actions><button type="button" class="kx-btn kx-btn-primary lg" @click="start">Try again</button></template>
  </SoloView>

  <SoloView v-else-if="setup.view.value === 'finished'" title="Opening your workspace">
    <div class="fr-loading" role="status"><span class="fr-spin" aria-hidden="true" /> Loading the workspace</div>
  </SoloView>

  <div v-else-if="setup.view.value === 'checklist'" class="fr-check-page">
    <header class="fr-check-top">
      <div class="fr-identity">
        <span class="fr-mark"><img v-if="identity.logoUrl" :src="identity.logoUrl" alt=""><template v-else>{{ (identity.name.trim() || 'K').slice(0, 1).toUpperCase() }}</template></span>
        <span class="fr-identity-text">
          <span class="fr-identity-name">{{ identity.name || 'Your workspace' }}</span>
          <span class="fr-identity-sub">{{ setup.owner.value?.email || 'Workspace setup' }}</span>
        </span>
      </div>
    </header>
    <main class="fr-check-main">
      <h1 class="fr-title">Finish setting up your workspace</h1>
      <p class="fr-lead">Your workspace is ready to use. Every item below is optional and can be changed any time in System.</p>
      <FeatureShowcase />
      <div class="fr-check-body">
        <Alert v-if="identityError" tone="warn">{{ identityError }}</Alert>
        <Alert v-if="setup.stepError.value">{{ setup.stepError.value }}</Alert>
        <div v-if="checking" class="fr-loading" role="status"><span class="fr-spin" aria-hidden="true" /> Checking your progress</div>
        <div v-if="!identityRead" class="fr-loading" role="status"><span class="fr-spin" aria-hidden="true" /> Loading your workspace</div>
        <ul v-else class="fr-items" aria-label="Setup items">
          <ChecklistItem
            v-for="item in ITEMS"
            :key="item.id"
            :label="item.label"
            :detail="detail(item.id)"
            :state="itemState(item.id, setup.facts)"
            :open="openItem === item.id"
            @toggle="toggle(item.id)"
          >
            <WorkspaceStep v-if="item.id === 'workspace'" :identity="identity" :save="saveIdentity" @done="workspaceSaved" />
            <BrandingStep
              v-else-if="item.id === 'branding'"
              @done="brandingDone"
              @change="brandingEdited"
              @skip="brandingClosed"
              @back="brandingClosed"
            />
            <ModelsStep v-else-if="item.id === 'models'" @done="modelsDone" @back="close" />
            <InstrumentsStep
              v-else-if="item.id === 'instruments'"
              :recommendations-endpoint="`${OWNER_API}/recommendations`"
              :model-ready="setup.facts.modelReady"
              @next="instrumentsDone"
              @back="close"
            />
            <AgentStep
              v-else
              :workspace-name="identity.saved.name || identity.name"
              :existing-tokens="setup.facts.agentTokens"
              @done="agentDone"
              @back="close"
            />
          </ChecklistItem>
        </ul>
        <FinishBar :finish="finish" :installing="setup.facts.installRun.state === 'running'" :has-progress="hasProgress" @finished="finished" @open-workspace="openWorkspace" />
      </div>
    </main>
  </div>
</template>
