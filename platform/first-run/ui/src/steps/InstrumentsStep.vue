<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import { apiMessage } from '../apiMessage.ts'
import { keeperHub } from '@hub/keeper-hub.ts'
import { moduleComponent, moduleIcon, moduleIsPrivate, moduleLabel } from '@hub/lib.ts'
import FirstBootStatus from '@hub/app/FirstBootStatus.vue'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import { useCatalog } from '../instruments/useCatalog.ts'
import { useInstallQueue } from '../instruments/useInstallQueue.ts'
import { useRecommendations } from '../instruments/useRecommendations.ts'
import type { OnboardingProfile } from '../instruments/profiles.ts'
import type { PendingSetup } from '../wizard/steps.ts'

// Capability bundles, an optional AI shortlist or a catalog search fill one
// review list; nothing installs until the owner confirms it. Each module is
// planned by Keeper and installed from the payload Keeper returns.
const props = defineProps<{
  count: string
  recommendationsEndpoint: string
  modelReady: boolean
  // Required setups of installed modules that are not ready, from the wizard's facts.
  pendingSetups: readonly PendingSetup[]
  refreshSetups: () => Promise<void>
}>()
// next asks to leave the step; the wizard decides from Keeper's inventory and
// the Hub's setup status whether the step is complete or the owner skipped it.
const emit = defineEmits<{ next: []; back: [] }>()

const hub = keeperHub(api)
const prompt = ref('')
const browseQuery = ref('')
const customMode = ref(false)
const customMethod = ref<'recommend' | 'browse'>('recommend')

const catalog = useCatalog({ hub, prompt, browseQuery, initializeProfileSelection })
const {
  loading, error, profileError, profiles, selectedProfileIds, installed, installedCount, tokens,
  matchingGroups, catalogGroups, browseGroups, browseResultCount, workspaceComponents, selectedProfiles,
  requiredProfiles, optionalProfiles, optionalProfileCount, candidateKey, candidateById, queuedLabel,
  profilePackageLabels, profileParameters, mergeCandidates, loadInstalled, load, profileSelection, profileUsable,
} = catalog

const installQueue = useInstallQueue({
  hub, installed, installedCount, error,
  selectableCandidates: () => catalog.selectableCandidates.value,
  candidateKey, candidateById, queuedLabel, profileParameters, loadInstalled, apiMessage: catalog.apiMessage,
  pendingSetups: () => props.pendingSetups,
  refreshSetups: props.refreshSetups,
})
const { queue, advancing, finishingSetups, queueCompleted, queueTotal, queueLedger, toggleQueued, addQueued, isQueued, resetRunProgress, startQueue, finishSetups } = installQueue
const working = computed(() => advancing.value || finishingSetups.value)
const engine = useRecommendations({
  hub, endpoint: props.recommendationsEndpoint, modelReady: () => props.modelReady,
  prompt, tokens, catalogGroups, matchingGroups, workspaceComponents, mergeCandidates, addQueued,
  apiMessage: catalog.apiMessage, error,
})
const { searching, recommendationNotice, recommend, matchCatalog } = engine

const queueTerminal = computed(() => !advancing.value && queue.value.length === 0)
const queueHasFailures = computed(() => queueLedger.value.some(item => item.status === 'failed'))
const queuePercent = computed(() => queueTotal.value ? Math.round((queueCompleted.value / queueTotal.value) * 100) : 0)
const queueHeading = computed(() => {
  if (advancing.value) return 'Installing modules'
  if (queueHasFailures.value) return 'Some modules need attention'
  return 'Modules installed'
})
const ledgerRows = computed(() => queueLedger.value.length
  ? queueLedger.value
  : queue.value.map(component => ({ component, label: queuedLabel(component), status: 'pending' as const, message: undefined })))
const primaryLabel = computed(() => {
  if (queue.value.length && !queueTotal.value) return `Install ${queue.value.length} module${queue.value.length === 1 ? '' : 's'}`
  if (queue.value.length) return queueHasFailures.value ? 'Retry failed' : 'Install'
  if (props.pendingSetups.length) return 'Finish setup'
  return 'Continue'
})

function selectedProfileQueue(): string[] {
  const result: string[] = []
  const seen = new Set<string>()
  for (const profile of selectedProfiles.value) {
    for (const pkg of profileSelection(profile).selected) {
      const module = candidateById(pkg.component)
      const component = module ? moduleComponent(module).trim() : pkg.component
      const key = component.toLowerCase()
      if (!component || seen.has(key)) continue
      seen.add(key)
      result.push(component)
    }
  }
  return result
}

function syncProfileQueue() {
  queue.value = selectedProfileQueue()
  resetRunProgress()
}

function initializeProfileSelection() {
  selectedProfileIds.value = new Set(profiles.value
    .filter(profile => (profile.required || profile.selected) && profileUsable(profile))
    .map(profile => profile.id))
  syncProfileQueue()
}

function chooseProfile(profile: OnboardingProfile) {
  if (advancing.value || !profileUsable(profile) || profile.required) return
  const next = new Set(selectedProfileIds.value)
  if (next.has(profile.id)) next.delete(profile.id)
  else next.add(profile.id)
  selectedProfileIds.value = next
  syncProfileQueue()
}

function chooseCustom(method: 'recommend' | 'browse') {
  if (advancing.value) return
  customMode.value = true
  customMethod.value = method
  recommendationNotice.value = null
}

function backToBundles() {
  if (advancing.value) return
  customMode.value = false
  recommendationNotice.value = null
}

async function primary() {
  if (queue.value.length) return startQueue()
  if (props.pendingSetups.length) return finishSetups()
  if (queueTerminal.value) emit('next')
}

function back() {
  if (customMode.value) backToBundles()
  else emit('back')
}

onMounted(load)
onBeforeUnmount(engine.abort)
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Choose your modules"
    lead="Pick the capabilities this workspace needs. You review the full list before anything installs."
    :error="error"
    :primary="loading ? undefined : primaryLabel"
    :primary-busy="working"
    :primary-disabled="loading"
    can-back
    :skip-label="!queue.length && props.pendingSetups.length ? 'Skip for now' : undefined"
    :busy="working"
    @primary="primary"
    @skip="emit('next')"
    @back="back"
  >
    <FirstBootStatus />

    <Alert v-if="profileError" tone="info">{{ profileError }}</Alert>
    <div v-if="loading" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Checking the module catalog</div>

    <template v-else-if="!queueTotal">
      <template v-if="!customMode">
        <div v-if="requiredProfiles.length" class="fr-field">
          <div class="fr-section-head"><h2>Included</h2><span>Ready in every workspace</span></div>
          <ul class="fr-list" aria-label="Included capabilities">
            <li v-for="profile in requiredProfiles" :key="profile.id">
              <span class="fr-list-icon"><Icon :icon="profile.icon" aria-hidden="true" /></span>
              <span class="fr-list-body">
                <span class="fr-list-title">{{ profile.title }}</span>
                <span class="fr-list-sub wrap">{{ profile.description }}</span>
              </span>
              <span class="fr-list-state ok"><Icon icon="tabler:check" aria-hidden="true" /> Included</span>
            </li>
          </ul>
        </div>

        <div v-if="optionalProfiles.length" class="fr-field">
          <div class="fr-section-head">
            <h2>Add capabilities</h2>
            <span>{{ optionalProfileCount ? `${optionalProfileCount} selected` : 'Choose any you need' }}</span>
          </div>
          <div class="fr-choices" role="group" aria-label="Optional capabilities">
            <button
              v-for="profile in optionalProfiles"
              :key="profile.id"
              type="button"
              class="fr-choice"
              :aria-pressed="selectedProfileIds.has(profile.id)"
              :disabled="advancing || !profileUsable(profile)"
              @click="chooseProfile(profile)"
            >
              <span class="fr-choice-icon"><Icon :icon="profile.icon" aria-hidden="true" /></span>
              <span class="fr-choice-title">{{ profile.title }}</span>
              <span class="fr-choice-text">{{ profile.description }}</span>
              <span class="fr-choice-text">{{ profilePackageLabels(profile) }}</span>
              <span v-if="profileSelection(profile).unavailable.length" class="fr-choice-text">Not available in this catalog</span>
              <span class="fr-choice-state" aria-hidden="true">
                <Icon :icon="selectedProfileIds.has(profile.id) ? 'tabler:circle-check-filled' : 'tabler:circle-plus'" />
              </span>
            </button>
          </div>
        </div>

        <div class="fr-row">
          <button type="button" class="kx-btn kx-btn-ghost" :disabled="advancing" @click="chooseCustom('recommend')">
            <Icon icon="tabler:sparkles" aria-hidden="true" /> Describe what you need
          </button>
          <button type="button" class="kx-btn kx-btn-ghost" :disabled="advancing" @click="chooseCustom('browse')">
            <Icon icon="tabler:search" aria-hidden="true" /> Browse the catalog
          </button>
        </div>
      </template>

      <template v-else>
        <div class="fr-section-head">
          <h2>{{ customMethod === 'recommend' ? 'Describe what you need' : 'Browse the catalog' }}</h2>
          <button type="button" class="fr-link" @click="backToBundles">Back to capabilities</button>
        </div>

        <div v-if="customMethod === 'recommend'" class="fr-field" :aria-busy="searching">
          <label for="fr-need">What should this workspace do?</label>
          <div class="fr-row">
            <input id="fr-need" v-model="prompt" class="fr-input fr-grow" placeholder="Track sales leads and write weekly reports" @keydown.enter.prevent="recommend">
            <button type="button" class="kx-btn kx-btn-soft" :disabled="searching || tokens.length === 0 || advancing" @click="recommend">
              <span v-if="searching" class="kx-spin" aria-hidden="true" />
              <Icon v-else icon="tabler:sparkles" aria-hidden="true" />
              {{ searching ? 'Finding modules' : 'Recommend' }}
            </button>
          </div>
          <span class="fr-hint">Recommendations come only from installable catalog modules and join your review list.</span>
          <Alert v-if="recommendationNotice" :tone="recommendationNotice.tone === 'success' ? 'ok' : recommendationNotice.tone === 'warning' ? 'warn' : 'info'">
            {{ recommendationNotice.message }}
            <template v-if="recommendationNotice.tone === 'warning'" #actions>
              <button type="button" class="kx-btn kx-btn-ghost" :disabled="advancing" @click="matchCatalog">Match the catalog</button>
            </template>
          </Alert>
        </div>

        <template v-else>
          <div class="fr-field">
            <label for="fr-browse">Search modules</label>
            <input id="fr-browse" v-model="browseQuery" class="fr-input" type="search" placeholder="Name or keyword">
            <span class="fr-hint">{{ browseResultCount }} available</span>
          </div>
          <template v-for="group in browseGroups" :key="group.id">
            <div class="fr-section-head"><h2>{{ group.title }}</h2><span>{{ group.modules.length }}</span></div>
            <ul class="fr-list">
              <li v-for="module in group.modules" :key="moduleComponent(module)">
                <span class="fr-list-icon"><Icon :icon="moduleIcon(module)" aria-hidden="true" /></span>
                <span class="fr-list-body">
                  <span class="fr-list-title">{{ moduleLabel(module) }}<template v-if="moduleIsPrivate(module)"> (private)</template></span>
                  <span class="fr-list-sub wrap">{{ module.description || moduleComponent(module) }}</span>
                </span>
                <button
                  type="button"
                  class="kx-btn"
                  :class="isQueued(module) ? 'kx-btn-soft' : 'kx-btn-ghost'"
                  :aria-pressed="isQueued(module)"
                  :aria-label="`${isQueued(module) ? 'Remove' : 'Add'} ${moduleLabel(module)}`"
                  :disabled="advancing"
                  @click="toggleQueued(module)"
                >
                  <Icon :icon="isQueued(module) ? 'tabler:check' : 'tabler:plus'" aria-hidden="true" />
                  {{ isQueued(module) ? 'Added' : 'Add' }}
                </button>
              </li>
            </ul>
          </template>
          <p v-if="!browseGroups.length" class="fr-hint">{{ browseQuery ? 'No modules match this search.' : 'Everything available is already installed.' }}</p>
        </template>
      </template>

      <div v-if="queue.length" class="fr-field">
        <div class="fr-section-head"><h2>Ready to install</h2><span>{{ queue.length }} module{{ queue.length === 1 ? '' : 's' }}</span></div>
        <ul class="fr-list" aria-label="Modules ready to install">
          <li v-for="component in queue" :key="component">
            <span class="fr-list-icon"><Icon icon="tabler:package" aria-hidden="true" /></span>
            <span class="fr-list-body">
              <span class="fr-list-title">{{ queuedLabel(component) }}</span>
              <span class="fr-list-sub">{{ component }}</span>
            </span>
          </li>
        </ul>
      </div>
      <Alert v-else-if="installedCount" tone="ok">{{ installedCount }} module{{ installedCount === 1 ? '' : 's' }} added to this workspace.</Alert>
    </template>

    <section v-else class="fr-field" aria-live="polite" aria-labelledby="fr-install-title">
      <div class="fr-section-head"><h2 id="fr-install-title">{{ queueHeading }}</h2><span>{{ queueCompleted }} of {{ queueTotal }}</span></div>
      <div class="fr-progress" role="progressbar" aria-label="Installation progress" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="queuePercent">
        <span :style="{ width: `${queuePercent}%` }" />
      </div>
      <ul class="fr-list" aria-label="Modules">
        <li v-for="item in ledgerRows" :key="item.component">
          <span class="fr-list-icon"><Icon icon="tabler:package" aria-hidden="true" /></span>
          <span class="fr-list-body">
            <span class="fr-list-title">{{ item.label }}</span>
            <span class="fr-list-sub wrap">{{ item.message || item.component }}</span>
          </span>
          <span class="fr-list-state" :class="{ ok: item.status === 'installed', bad: item.status === 'failed', busy: item.status === 'installing' }">
            <span v-if="item.status === 'installing'" class="kx-spin" aria-hidden="true" />
            <Icon v-else :icon="item.status === 'installed' ? 'tabler:circle-check' : item.status === 'failed' ? 'tabler:alert-circle' : 'tabler:clock'" aria-hidden="true" />
            {{ item.status === 'installed' ? 'Installed' : item.status === 'failed' ? 'Failed' : item.status === 'installing' ? 'Installing' : 'Waiting' }}
          </span>
        </li>
      </ul>
    </section>

    <div v-if="props.pendingSetups.length" class="fr-field">
      <div class="fr-section-head"><h2>Required setup</h2><span>{{ props.pendingSetups.length }} to finish</span></div>
      <ul class="fr-list" aria-label="Required setup to finish">
        <li v-for="setup in props.pendingSetups" :key="setup.descriptor">
          <span class="fr-list-icon"><Icon icon="tabler:settings" aria-hidden="true" /></span>
          <span class="fr-list-body">
            <span class="fr-list-title">{{ setup.title }}</span>
            <span class="fr-list-sub">{{ setup.descriptor }}</span>
          </span>
          <span class="fr-list-state" :class="{ busy: finishingSetups }">
            <span v-if="finishingSetups" class="kx-spin" aria-hidden="true" />
            {{ finishingSetups ? 'Running' : 'Not ready' }}
          </span>
        </li>
      </ul>
    </div>
  </StepFrame>
</template>
