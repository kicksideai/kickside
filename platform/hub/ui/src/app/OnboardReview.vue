<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { InstallRunRow } from './useInstallRun.ts'
import type { ComponentAvailability } from './useOnboardingCatalog.ts'
import type { HubInstalledRequiredSetup } from '../keeper-hub.ts'

export interface ReviewRow {
  component: string
  label: string
  availability: ComponentAvailability
}

export interface LedgerRow extends InstallRunRow {
  label: string
}

export interface ReviewAction {
  label: string
  icon: string
  disabled: boolean
}

const props = defineProps<{
  included: string[]
  rows: ReviewRow[]
  checking: boolean
  notice: string
  running: boolean
  interrupted: boolean
  ledger: LedgerRow[]
  completed: number
  total: number
  action: ReviewAction
  setups: HubInstalledRequiredSetup[]
  setupError: string
  finishingSetups: boolean
  canFinishSetups: boolean
}>()
const emit = defineEmits<{ action: []; finishSetups: []; openModules: [] }>()

const expanded = ref(false)
const installable = computed(() => props.rows.filter(row => row.availability !== 'unavailable'))
const missing = computed(() => props.rows.filter(row => row.availability === 'unavailable'))
const percent = computed(() => props.total ? Math.round((props.completed / props.total) * 100) : 0)
const summary = computed(() => {
  if (props.running || props.total) return `${props.completed} of ${props.total} installed`
  if (!installable.value.length) return 'Nothing new to install'
  return `${installable.value.length} package${installable.value.length === 1 ? '' : 's'} will install`
})
const statusIcon: Record<LedgerRow['status'], string> = {
  pending: 'tabler:clock',
  installing: 'tabler:loader-2',
  installed: 'tabler:circle-check-filled',
  failed: 'tabler:alert-circle',
}
const statusLabel: Record<LedgerRow['status'], string> = {
  pending: 'Waiting',
  installing: 'Installing',
  installed: 'Installed',
  failed: 'Failed',
}

// The server's reason for a failed module, on the row's one line; the full text is its tooltip.
function note(item: LedgerRow): string {
  if (item.needsSettings) return item.missing?.length ? `Needs settings: ${item.missing.join(', ')}` : 'Needs settings'
  return item.status === 'failed' ? item.detail || 'Could not be installed.' : ''
}
</script>

<template>
  <aside class="obm-review" :class="{ 'is-expanded': expanded }" aria-labelledby="obm-review-title">
    <div class="obm-review-head">
      <h2 id="obm-review-title">Your setup</h2>
      <span class="obm-review-summary" aria-live="polite">{{ summary }}</span>
      <button
        type="button"
        class="obm-review-toggle kx-iconbtn sm"
        :aria-expanded="expanded"
        aria-controls="obm-review-details"
        :aria-label="expanded ? 'Hide setup details' : 'Show setup details'"
        @click="expanded = !expanded"
      >
        <Icon :icon="expanded ? 'tabler:chevron-down' : 'tabler:chevron-up'" aria-hidden="true" />
      </button>
    </div>

    <div
      v-if="running || total"
      class="obm-review-progress"
      role="progressbar"
      aria-label="Package installation progress"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="percent"
    >
      <span :style="{ width: `${percent}%` }" />
    </div>

    <div id="obm-review-details" class="obm-review-details">
      <section v-if="included.length" class="obm-review-block" aria-label="Already included">
        <h3>Already included</h3>
        <p class="obm-review-included">{{ included.join(', ') }}</p>
      </section>

      <section v-if="ledger.length" class="obm-review-block" aria-label="Install progress">
        <h3>{{ running ? 'Installing' : interrupted ? 'Install stopped' : 'Install results' }}</h3>
        <p v-if="interrupted" class="obm-review-note is-warn" role="status">The install stopped before it finished. Resume it to install the rest.</p>
        <ul class="obm-review-list">
          <li v-for="item in ledger" :key="item.component" :class="`is-${item.status}`">
            <Icon :icon="statusIcon[item.status]" :class="{ spin: item.status === 'installing' && !interrupted }" aria-hidden="true" />
            <span class="obm-review-name" :title="note(item) ? `${item.label}: ${note(item)}` : item.label">
              <span class="obm-review-label">{{ item.label }}</span>
              <small v-if="note(item)" class="obm-review-error">{{ note(item) }}</small>
            </span>
            <button v-if="item.needsSettings" type="button" class="kx-btn kx-btn-secondary sm obm-review-settings" @click="emit('openModules')">
              Open Modules
            </button>
            <em v-else>{{ statusLabel[item.status] }}</em>
          </li>
        </ul>
      </section>

      <section v-else class="obm-review-block" aria-label="Packages that will install">
        <h3>Will install</h3>
        <ul v-if="installable.length" class="obm-review-list">
          <li v-for="row in installable" :key="row.component">
            <Icon icon="tabler:package" aria-hidden="true" />
            <span class="obm-review-name">{{ row.label }}</span>
          </li>
        </ul>
        <p v-else class="obm-review-empty">Pick an offer, an app or a package.</p>
      </section>

      <section v-if="missing.length" class="obm-review-block is-missing" aria-label="Not available">
        <h3>Not found in the Hub catalog</h3>
        <ul class="obm-review-list">
          <li v-for="row in missing" :key="row.component">
            <Icon icon="tabler:alert-triangle" aria-hidden="true" />
            <span class="obm-review-name">{{ row.label }}<small>{{ row.component }} will not install</small></span>
          </li>
        </ul>
      </section>

      <section v-if="setups.length || setupError" class="obm-review-block" aria-label="Required setup">
        <h3>Required setup</h3>
        <p v-if="setupError" class="obm-review-error" role="alert">{{ setupError }}</p>
        <ul v-if="setups.length" class="obm-review-list">
          <li v-for="setup in setups" :key="setup.requirement">
            <Icon :icon="finishingSetups ? 'tabler:loader-2' : 'tabler:settings'" :class="{ spin: finishingSetups }" aria-hidden="true" />
            <span class="obm-review-name">{{ setup.title }}<small>{{ setup.error || setup.descriptor || setup.requirement }}</small></span>
          </li>
        </ul>
        <button
          v-if="canFinishSetups"
          type="button"
          class="kx-btn kx-btn-secondary obm-review-setup"
          :disabled="finishingSetups || running"
          @click="emit('finishSetups')"
        >
          <Icon :icon="finishingSetups ? 'tabler:loader-2' : 'tabler:player-play'" :class="{ spin: finishingSetups }" aria-hidden="true" />
          {{ finishingSetups ? 'Running setup' : 'Finish setup' }}
        </button>
      </section>

      <p v-if="checking" class="obm-review-note">
        <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Checking the Hub catalog
      </p>
      <p v-if="notice" class="obm-review-note is-warn" role="status">{{ notice }}</p>
    </div>

    <button type="button" class="obm-review-action kx-btn kx-btn-primary" :disabled="action.disabled" @click="emit('action')">
      <Icon :icon="action.icon" :class="{ spin: running }" aria-hidden="true" />
      {{ action.label }}
    </button>
    <p v-if="installable.length && !total" class="obm-review-foot">Nothing installs until you confirm.</p>
  </aside>
</template>
