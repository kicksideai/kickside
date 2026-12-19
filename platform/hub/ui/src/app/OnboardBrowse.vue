<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { HubModuleListItem } from '../keeper-hub.ts'
import { moduleAccent, moduleComponent, moduleIcon, moduleIsPrivate, moduleLabel } from '../lib.ts'

interface BrowseGroup { id: string; title: string; private?: boolean; modules: HubModuleListItem[] }

defineProps<{
  groups: BrowseGroup[]
  resultCount: number
  ready: boolean
  searching: boolean
  canRecommend: boolean
  notice: { tone: 'success' | 'info' | 'warning'; message: string } | null
  disabled: boolean
  isPicked: (module: HubModuleListItem) => boolean
  pickedElsewhere: (module: HubModuleListItem) => boolean
}>()
const prompt = defineModel<string>('prompt', { required: true })
const query = defineModel<string>('query', { required: true })
const emit = defineEmits<{ recommend: []; matchCatalog: []; toggle: [module: HubModuleListItem] }>()
</script>

<template>
  <div class="obm-browse">
    <div class="obm-prompt" :aria-busy="searching">
      <label for="obm-need">Recommend packages</label>
      <div class="obm-search">
        <Icon icon="tabler:sparkles" aria-hidden="true" />
        <input id="obm-need" v-model="prompt" placeholder="Describe what this workspace should do" @keydown.enter.prevent="emit('recommend')">
        <button type="button" class="kx-btn kx-btn-primary sm" :disabled="searching || !canRecommend || disabled" @click="emit('recommend')">
          <Icon :icon="searching ? 'tabler:loader-2' : 'tabler:sparkles'" :class="{ spin: searching }" aria-hidden="true" />
          {{ searching ? 'Finding packages…' : 'Recommend' }}
        </button>
      </div>
      <span>AI picks only from installable packages and adds them to your setup.</span>
      <div v-if="notice" class="obm-recommendation-result" :class="`is-${notice.tone}`" role="status">
        <span>{{ notice.message }}</span>
        <button v-if="notice.tone === 'warning'" type="button" :disabled="disabled" @click="emit('matchCatalog')">Match catalog instead</button>
      </div>
    </div>

    <div class="obm-browse-search">
      <Icon icon="tabler:search" aria-hidden="true" />
      <input v-model="query" type="search" placeholder="Search packages" aria-label="Search available packages">
      <span class="obm-browse-count">{{ ready ? `${resultCount} available` : 'Loading' }}</span>
      <button v-if="query" type="button" aria-label="Clear package search" @click="query = ''">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>

    <div v-if="!ready" class="kx-loading kx-loading-centered">
      <div class="kx-loading-inner"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /><span>Loading the Hub catalog</span></div>
    </div>

    <div v-else-if="groups.length" class="obm-groups">
      <section v-for="group in groups" :key="group.id" class="obm-group">
        <div class="obm-group-head">
          <Icon :icon="group.private ? 'tabler:lock' : group.id === 'official' ? 'tabler:rosette-discount-check' : 'tabler:packages'" aria-hidden="true" />
          <h3>{{ group.title }}</h3>
          <span>{{ group.modules.length }}</span>
        </div>
        <ul class="obm-package-list">
          <li
            v-for="module in group.modules"
            :key="moduleComponent(module)"
            class="obm-package-row"
            :style="{ '--module-accent': moduleAccent(module) }"
          >
            <div class="obm-package-icon"><Icon :icon="moduleIcon(module)" aria-hidden="true" /></div>
            <div class="obm-package-body">
              <div class="obm-package-title">
                <strong>{{ moduleLabel(module) }}</strong>
                <span v-if="moduleIsPrivate(module)" class="obm-private">private</span>
              </div>
              <code>{{ moduleComponent(module) }}</code>
              <p>{{ module.description || 'No description provided.' }}</p>
            </div>
            <button
              type="button"
              class="kx-btn sm"
              :class="isPicked(module) ? 'kx-btn-soft' : 'kx-btn-ghost'"
              :aria-pressed="isPicked(module)"
              :aria-label="`${isPicked(module) ? 'Remove' : 'Add'} ${moduleLabel(module)}`"
              :disabled="disabled || pickedElsewhere(module)"
              :title="pickedElsewhere(module) ? 'Chosen on another tab. Change it there.' : undefined"
              @click="emit('toggle', module)"
            >
              <Icon :icon="isPicked(module) ? 'tabler:check' : 'tabler:plus'" aria-hidden="true" />
              {{ pickedElsewhere(module) ? 'Selected' : isPicked(module) ? 'Added' : 'Add' }}
            </button>
          </li>
        </ul>
      </section>
    </div>

    <div v-else class="kx-empty">
      <div class="kx-empty-ico"><Icon icon="tabler:package-off" aria-hidden="true" /></div>
      <div class="kx-empty-title">{{ query ? 'No packages match this search' : 'Everything available is already installed' }}</div>
      <p v-if="query" class="kx-empty-sub">Try another name or clear the search.</p>
    </div>
  </div>
</template>
