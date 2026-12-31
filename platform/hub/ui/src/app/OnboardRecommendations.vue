<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import SystemTabs from '@kickside/ui-kit/SystemTabs.vue'
import { useComponentEvents } from '../constants.ts'
import { keeperHub, type HubModuleListItem } from '../keeper-hub.ts'
import { moduleComponent } from '../lib.ts'
import {
  addExtras, chooseOption, emptySelection, initialSelection, plannedPackages, selectedProfileIds,
  toggleAddon, toggleConnection, toggleExtra, toggleOffer, type OnboardingSelection,
} from '../onboardingSelection.ts'
import { useInstallRun } from './useInstallRun.ts'
import { useOnboardingCatalog } from './useOnboardingCatalog.ts'
import { useOnboardingRecommendationEngine } from './useOnboardingRecommendationEngine.ts'
import { useModelCapabilities } from './useModelCapabilities.ts'
import { useInstalledRequiredSetups } from './useInstalledRequiredSetups.ts'
import OnboardOffer from './OnboardOffer.vue'
import OnboardConnections from './OnboardConnections.vue'
import OnboardBrowse from './OnboardBrowse.vue'
import OnboardReview, { type LedgerRow, type ReviewAction, type ReviewRow } from './OnboardReview.vue'

type Tab = 'offers' | 'connections' | 'browse'

const emit = useComponentEvents()
const hub = keeperHub(api)

const prompt = ref('')
const browseQuery = ref('')
const selectedTags = ref<string[]>([])
const tab = ref<Tab>('offers')
const selection = ref<OnboardingSelection>(emptySelection())

const catalog = useOnboardingCatalog({ hub, prompt, browseQuery, selectedTags })
const {
  profilesLoading, profileError, error, catalogReady, catalogError, profiles, installed, installedState,
  tokens, catalogTags, catalogGroups, matchingGroups, browseGroups,
  browseResultCount, workspaceComponents, apiMessage, candidateKey, candidateById, queuedLabel,
  availability, mergeCandidates, loadInstalled, load,
} = catalog
const exploreTags = computed(() => catalogTags.value.slice(0, 7))
const modelCapabilities = useModelCapabilities(emit)
const capabilities = modelCapabilities.capabilities

const offers = computed(() => profiles.value.filter(profile => profile.placement === 'offer'))
const connections = computed(() => profiles.value.filter(profile => profile.placement === 'connection'))
const included = computed(() => profiles.value.filter(profile => profile.placement === 'included'))
const appCount = computed(() => connections.value.reduce((total, profile) => total + profile.packages.length, 0))
const planned = computed(() => plannedPackages(profiles.value, selection.value, installedState.value, capabilities.value))
const reviewRows = computed<ReviewRow[]>(() => planned.value.map(row => ({
  component: row.component,
  label: row.title || queuedLabel(row.component),
  availability: availability(row.component),
})))
const plannedParameters = computed(() => new Map(planned.value.map(row => [row.component.toLowerCase(), row.parameters])))

const installRun = useInstallRun(hub, installed, apiMessage)
const { run, rows: runRows, failed: runFailed, completed: runCompleted, running: runRunning, interrupted, starting } = installRun
const requiredSetups = useInstalledRequiredSetups(hub, apiMessage)
const { pending: pendingSetups, finishing: finishingSetups, setupError, runnable: runnableSetups, finishSetups } = requiredSetups

const recommendationEngine = useOnboardingRecommendationEngine({
  hub, emit, prompt, tokens, catalogGroups, matchingGroups, workspaceComponents,
  mergeCandidates, addQueued: ids => change(addExtras(selection.value, ids.map(canonical))),
  isSelected: id => selection.value.extras.some(extra => extra.toLowerCase() === canonical(id).toLowerCase()),
  apiMessage, error,
})
const { searching, recommendationNotice, recommend, matchCatalog } = recommendationEngine

// One run at a time: the picks stay locked while the server installs.
const busy = computed(() => runRunning.value || starting.value)
// The latest run stays in view, also after leaving and coming back; a settled one until the administrator
// changes the picks. A run that is going or stopped always shows.
const dismissed = ref<string | null>(null)
const showRun = computed(() => !!run.value?.id
  && (run.value.status === 'running' || dismissed.value !== run.value.id))
const ledger = computed<LedgerRow[]>(() => showRun.value
  ? runRows.value.map(row => ({ ...row, label: queuedLabel(row.component) }))
  : [])
const installable = computed(() => reviewRows.value.filter(row => row.availability !== 'unavailable'))
const action = computed<ReviewAction>(() => {
  if (busy.value) return { label: 'Installing…', icon: 'tabler:loader-2', disabled: true }
  if (showRun.value && interrupted.value) return { label: 'Resume install', icon: 'tabler:player-play', disabled: false }
  if (showRun.value && runFailed.value.length) return { label: 'Retry failed', icon: 'tabler:refresh', disabled: false }
  if (installable.value.length) {
    const count = installable.value.length
    const checking = installable.value.some(row => row.availability === 'checking')
    return { label: `Install ${count} module${count === 1 ? '' : 's'}`, icon: 'tabler:download', disabled: checking }
  }
  return { label: 'Continue', icon: 'tabler:arrow-right', disabled: profilesLoading.value }
})

function canonical(id: string): string {
  const module = candidateById(id)
  return module ? moduleComponent(module).trim() : id
}

function change(next: OnboardingSelection) {
  if (busy.value) return
  selection.value = next
  if (run.value?.id) dismissed.value = run.value.id
}

// The request leaves with the click, because leaving setup tears this page down and ends whatever it still waits for.
async function install() {
  if (busy.value) return
  dismissed.value = null
  await installRun.start(installable.value.map(row => {
    const parameters = plannedParameters.value.get(row.component.toLowerCase())
    return parameters?.length ? { component: row.component, parameters } : { component: row.component }
  }))
}

// Installed modules join the workspace as the run reaches them; a settled run may leave setup to finish.
watch(runCompleted, () => { void loadInstalled() })
watch(runRunning, (now, before) => {
  if (before && !now) void requiredSetups.refreshSetups()
})

function finish() {
  const profileIds = selectedProfileIds(profiles.value, selection.value)
  emit('done', {
    status: runCompleted.value === 0 && profileIds.length === 0 ? 'skipped' : 'completed',
    installed_count: runCompleted.value,
    ...(profileIds.length === 1 ? { profile: profileIds[0] } : {}),
    ...(profileIds.length ? { profiles: profileIds } : {}),
  })
}

function runAction() {
  if (showRun.value && interrupted.value) void installRun.resume()
  else if (showRun.value && runFailed.value.length) void installRun.retry()
  else if (installable.value.length) void install()
  else finish()
}

function plannedSource(module: HubModuleListItem) {
  const key = candidateKey(module)
  return planned.value.find(row => row.component.toLowerCase() === key)?.source ?? null
}

// A module the plan carries is picked, whichever tab put it there.
function isPicked(module: HubModuleListItem): boolean {
  return plannedSource(module) !== null
}

// Only a pick made in Browse can be removed in Browse; the others are undone where they were made.
function pickedElsewhere(module: HubModuleListItem): boolean {
  const source = plannedSource(module)
  return source !== null && source !== 'extra'
}

function toggleTag(tag: string) {
  const key = tag.trim().toLowerCase()
  if (!key) return
  selectedTags.value = selectedTags.value.includes(key)
    ? selectedTags.value.filter(item => item !== key)
    : [...selectedTags.value, key]
}

function clearTags() {
  selectedTags.value = []
}

function exploreTag(tag: string) {
  const key = tag.trim().toLowerCase()
  if (!key) return
  selectedTags.value = [key]
  browseQuery.value = ''
  tab.value = 'browse'
}

async function start() {
  await load()
  selection.value = initialSelection(profiles.value)
  modelCapabilities.request(offers.value.flatMap(profile => profile.addons.flatMap(addon => addon.needsModel ? [addon.needsModel] : [])))
}

onMounted(() => {
  void start()
  void installRun.refresh()
  void requiredSetups.refreshSetups()
})
onBeforeUnmount(() => {
  recommendationEngine.abort()
  modelCapabilities.abort()
})
</script>

<template>
  <div class="obm">
    <div v-if="error || installRun.error.value" class="obm-error" role="alert">
      <Icon icon="tabler:alert-triangle" aria-hidden="true" />
      <span>{{ error || installRun.error.value }}</span>
    </div>
    <div v-if="profileError" class="obm-note">
      <Icon icon="tabler:info-circle" aria-hidden="true" />
      <span>{{ profileError }}</span>
    </div>

    <div class="obm-layout">
      <div class="obm-main">
        <SystemTabs
          :value="tab"
          label="Ways to choose modules"
          :items="[
            { value: 'offers', label: 'Use cases', count: offers.length, controls: 'obm-panel-offers' },
            { value: 'connections', label: 'Apps', count: appCount, controls: 'obm-panel-connections' },
            { value: 'browse', label: 'Browse all', controls: 'obm-panel-browse' },
          ]"
          @update:value="tab = $event as Tab"
        />

        <div v-show="tab === 'offers'" id="obm-panel-offers" role="tabpanel" aria-label="Use cases" class="obm-panel">
          <ul v-if="profilesLoading" class="obm-offers" aria-hidden="true">
            <li v-for="index in 4" :key="index" class="obm-offer is-skeleton km-skel" />
          </ul>
          <ul v-else class="obm-offers" aria-label="Offers">
            <OnboardOffer
              v-for="profile in offers"
              :key="profile.id"
              :profile="profile"
              :selection="selection"
              :installed="installedState"
              :capabilities="capabilities"
              :disabled="busy"
              @toggle="change(toggleOffer(selection, profile.id))"
              @addon="component => change(toggleAddon(selection, profile.id, component))"
              @choose="(group, component) => change(chooseOption(selection, profile.id, group, component))"
            />
          </ul>

          <section v-if="catalogReady && exploreTags.length" class="obm-explore-tags" aria-label="Explore plugins by tag">
            <div class="obm-explore-tags-head">
              <Icon icon="tabler:tags" aria-hidden="true" />
              <h3>Explore by tag</h3>
              <span>Live from the catalog</span>
            </div>
            <div class="obm-explore-tags-list">
              <button
                v-for="item in exploreTags"
                :key="item.tag"
                type="button"
                class="obm-tag-pill"
                @click="exploreTag(item.tag)"
              >
                <span>{{ item.label }}</span>
                <span class="obm-tag-count">{{ item.count }}</span>
              </button>
            </div>
          </section>
        </div>

        <div v-show="tab === 'connections'" id="obm-panel-connections" role="tabpanel" aria-label="Apps" class="obm-panel">
          <OnboardConnections
            :profiles="connections"
            :selection="selection"
            :installed="installedState"
            :disabled="busy"
            @toggle="component => change(toggleConnection(selection, component))"
          />
        </div>

        <div v-show="tab === 'browse'" id="obm-panel-browse" role="tabpanel" aria-label="Browse all" class="obm-panel">
          <OnboardBrowse
            v-model:prompt="prompt"
            v-model:query="browseQuery"
            :groups="browseGroups"
            :tags="catalogTags"
            :selected-tags="selectedTags"
            :catalog-error="catalogError"
            :result-count="browseResultCount"
            :ready="catalogReady"
            :searching="searching"
            :can-recommend="tokens.length > 0"
            :notice="recommendationNotice"
            :disabled="busy"
            :is-picked="isPicked"
            :picked-elsewhere="pickedElsewhere"
            @recommend="recommend"
            @match-catalog="matchCatalog"
            @toggle="module => change(toggleExtra(selection, moduleComponent(module)))"
            @toggle-tag="toggleTag"
            @clear-tags="clearTags"
          />
        </div>

        <div class="obm-foot">
          <button type="button" class="obm-back" @click="emit('back', undefined)">‹ Back</button>
        </div>
      </div>

      <OnboardReview
        :included="included.map(profile => profile.title)"
        :rows="reviewRows"
        :checking="!catalogReady"
        :notice="catalogError"
        :running="busy"
        :interrupted="showRun && interrupted"
        :ledger="ledger"
        :completed="ledger.filter(row => row.status === 'installed').length"
        :total="ledger.length"
        :action="action"
        :setups="pendingSetups"
        :setup-error="setupError"
        :finishing-setups="finishingSetups"
        :can-finish-setups="runnableSetups.length > 0"
        @action="runAction"
        @open-modules="installRun.openModules"
        @finish-setups="finishSetups"
      />
    </div>
  </div>
</template>
