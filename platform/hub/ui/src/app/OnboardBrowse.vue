<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { HubModuleListItem } from '../keeper-hub.ts'
import { moduleAccent, moduleComponent, moduleIcon, moduleIsPrivate, moduleLabel } from '../lib.ts'
import { moduleDisplayTags, normalizeTag, type CatalogTag } from '../tagCatalog.ts'

const INITIAL_TAG_LIMIT = 10

interface BrowseGroup { id: string; title: string; private?: boolean; modules: HubModuleListItem[] }

const props = defineProps<{
  groups: BrowseGroup[]
  tags: CatalogTag[]
  selectedTags: string[]
  catalogError?: string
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
const emit = defineEmits<{
  recommend: []
  matchCatalog: []
  toggle: [module: HubModuleListItem]
  toggleTag: [tag: string]
  clearTags: []
}>()

const showAllTags = ref(false)
const activeTagSet = computed(() => new Set(props.selectedTags.map(normalizeTag).filter(Boolean)))
const visibleTags = computed(() => {
  if (showAllTags.value || props.tags.length <= INITIAL_TAG_LIMIT) return props.tags
  // Show calm, high-signal category tags (count >= 2) first, falling back to top tags.
  const shared = props.tags.filter(item => item.count >= 2)
  const base = shared.length >= 2 ? shared.slice(0, INITIAL_TAG_LIMIT) : props.tags.slice(0, INITIAL_TAG_LIMIT)
  const shown = new Set(base.map(item => item.tag))
  const pinned = props.tags.filter(item => activeTagSet.value.has(item.tag) && !shown.has(item.tag))
  return [...base, ...pinned]
})
const hiddenTagCount = computed(() => Math.max(0, props.tags.length - visibleTags.value.length))

function isTagActive(tag: string): boolean {
  return activeTagSet.value.has(normalizeTag(tag))
}

function clearFilters() {
  query.value = ''
  emit('clearTags')
}
</script>

<template>
  <div class="obm-browse">
    <div class="obm-prompt" :aria-busy="searching">
      <label for="obm-need">Recommend modules</label>
      <div class="obm-search">
        <Icon icon="tabler:sparkles" aria-hidden="true" />
        <input id="obm-need" v-model="prompt" placeholder="Describe what this workspace should do" @keydown.enter.prevent="emit('recommend')">
        <button type="button" class="kx-btn kx-btn-primary sm" :disabled="searching || !canRecommend || disabled" @click="emit('recommend')">
          <Icon :icon="searching ? 'tabler:loader-2' : 'tabler:sparkles'" :class="{ spin: searching }" aria-hidden="true" />
          {{ searching ? 'Finding modules…' : 'Recommend' }}
        </button>
      </div>
      <span>AI picks from available modules and adds them to your setup.</span>
      <div v-if="notice" class="obm-recommendation-result" :class="`is-${notice.tone}`" role="status">
        <span>{{ notice.message }}</span>
        <button v-if="notice.tone === 'warning'" type="button" :disabled="disabled" @click="emit('matchCatalog')">Match catalog instead</button>
      </div>
    </div>

    <div class="obm-browse-search">
      <Icon icon="tabler:search" aria-hidden="true" />
      <input v-model="query" type="search" placeholder="Search modules" aria-label="Search available modules">
      <span class="obm-browse-count">{{ ready ? `${resultCount} available` : 'Loading' }}</span>
      <button v-if="query" type="button" aria-label="Clear package search" @click="query = ''">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>

    <div v-if="ready && tags.length" class="obm-tag-bar" role="group" aria-label="Filter modules by tag">
      <button
        type="button"
        class="obm-tag-pill"
        :class="{ 'is-active': selectedTags.length === 0 }"
        :aria-pressed="selectedTags.length === 0"
        @click="emit('clearTags')"
      >
        All
      </button>
      <button
        v-for="item in visibleTags"
        :key="item.tag"
        type="button"
        class="obm-tag-pill"
        :class="{ 'is-active': isTagActive(item.tag) }"
        :aria-pressed="isTagActive(item.tag)"
        @click="emit('toggleTag', item.tag)"
      >
        <span>{{ item.label }}</span>
        <span class="obm-tag-count">{{ item.count }}</span>
      </button>
      <button
        v-if="hiddenTagCount > 0"
        type="button"
        class="obm-tag-pill obm-tag-more"
        :aria-expanded="false"
        @click="showAllTags = true"
      >
        +{{ hiddenTagCount }} more
      </button>
      <button
        v-else-if="showAllTags && tags.length > INITIAL_TAG_LIMIT"
        type="button"
        class="obm-tag-pill obm-tag-more"
        :aria-expanded="true"
        @click="showAllTags = false"
      >
        Fewer tags
      </button>
    </div>

    <div v-if="!ready" class="obm-empty">
      <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />
      <span>Loading the Hub catalog</span>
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
              <div v-if="moduleDisplayTags(module).length" class="obm-row-tags" aria-label="Package tags">
                <button
                  v-for="chip in moduleDisplayTags(module)"
                  :key="chip.tag"
                  type="button"
                  class="obm-row-tag"
                  :class="{ 'is-active': isTagActive(chip.tag) }"
                  :aria-pressed="isTagActive(chip.tag)"
                  @click="emit('toggleTag', chip.tag)"
                >
                  {{ chip.label }}
                </button>
              </div>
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

    <div v-else-if="catalogError && !query && !selectedTags.length" class="obm-empty obm-empty-offline">
      <Icon icon="tabler:cloud-off" aria-hidden="true" />
      <strong>Hub catalog is unavailable right now</strong>
      <span>You can finish setup now and add plugins anytime from System → Modules.</span>
    </div>

    <div v-else class="obm-empty">
      <Icon icon="tabler:package-off" aria-hidden="true" />
      <strong>{{ query || selectedTags.length ? 'No modules match these filters' : 'Everything available is already installed' }}</strong>
      <span v-if="query || selectedTags.length">Try another keyword, remove a tag filter, or clear all filters.</span>
      <button v-if="query || selectedTags.length" type="button" class="kx-btn kx-btn-ghost sm" @click="clearFilters">
        Clear filters
      </button>
    </div>
  </div>
</template>
