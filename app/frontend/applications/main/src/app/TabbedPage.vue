<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { shallowRef, computed, defineAsyncComponent, inject, onUnmounted, watch, type Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import Tabs from 'primevue/tabs'
import { useHost } from '../composables/useWippy'
import { hasRenderer, loadRenderer } from '../composables/useSurfaces'
import WcSurface from './WcSurface.vue'
import { useSurfaceActivity } from './surfaceActivity'
import { DRAFT_QUESTION_KEY, type TabDef } from './tabbedPage'

// A page of tabs that modules declare in the registry: the header, the tab strip,
// the address of each tab and the question before a draft is lost. A tab renders
// as a "surface" (resolved through the shared surface registry by name, same as
// the nav rail) or as a web component mounted by tag. The registry owns which
// tabs exist; the bundle owns which surfaces it can draw. `tabs` is null until
// they are known. The address is <basePath>/<key>/<path inside the tab>.
const props = defineProps<{
  title: string
  subtitle: string
  icon: string
  basePath: string
  tabs: TabDef[] | null
  tabsLabel: string
  loadError: string
  unavailable: string
  discardMessage: string
}>()

const componentTagPattern = /^[a-z][a-z0-9]*-[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/

function isComponentTag(tag: unknown): tag is string {
  return typeof tag === 'string' && tag.length <= 80 && componentTagPattern.test(tag)
}

function resolveComponent(tab: TabDef): Component | null {
  return tab.render === 'surface' && tab.surface && hasRenderer(tab.surface)
    ? defineAsyncComponent(() => loadRenderer(tab.surface as string) as Promise<Component>)
    : null
}

// A tab is renderable if it mounts a WC tag or maps to a surface the bundle ships.
function renderable(tab: TabDef): boolean {
  return tab.render === 'component' ? isComponentTag(tab.component_tag) : !!resolveComponent(tab)
}

const host = useHost()
const surfaceActive = useSurfaceActivity()
const route = useRoute()
const router = useRouter()
const chrome = shallowRef<HTMLElement | null>(null)
const dirty = shallowRef(false)
const discarded = shallowRef(0)

const navTabs = computed(() => props.tabs?.filter(renderable) ?? [])

// The shell keeps the page mounted behind another one. It stays on its own last
// address there: the parameters of the route belong to the page in front.
const location = computed<{ path: string; tab: string }>(previous =>
  route.path === props.basePath || route.path.startsWith(props.basePath + '/')
    ? { path: route.path, tab: String(route.params.tab || '') }
    : previous ?? { path: props.basePath, tab: '' })
const requestedTab = computed(() => location.value.tab)
// An address without a tab opens the first one. That tab stays selected while it exists,
// also when a module puts another one before it.
const selection = computed<{ path: string; tab?: TabDef }>(previous => {
  const { path, tab: requested } = location.value
  const key = requested || (previous?.path === path ? previous.tab?.key : undefined)
  const tab = navTabs.value.find(t => t.key === key)
  return { path, tab: requested ? tab : tab ?? navTabs.value[0] }
})
const activeTab = computed(() => selection.value.tab)
const active = computed(() => activeTab.value?.key ?? '')
const unavailableTab = computed(() => props.tabs !== null && !!requestedTab.value && !activeTab.value)
const activeTag = computed(() =>
  activeTab.value?.render === 'component' && isComponentTag(activeTab.value.component_tag)
    ? activeTab.value.component_tag
    : '')
const activeComponent = computed(() =>
  activeTab.value && activeTab.value.render !== 'component' ? resolveComponent(activeTab.value) : null)
const tabPath = computed(() => `${props.basePath}/${active.value}`)
const surfaceKey = computed(() => `${active.value}:${activeTag.value}:${discarded.value}`)

function selectTab(key: string) {
  if (key === active.value) return
  void router.push(`${props.basePath}/${key}`)
}

function isInTab(path: string) {
  return path === tabPath.value || path.startsWith(tabPath.value + '/')
}

function entityPath(path: string) {
  if (!path.startsWith(tabPath.value + '/')) return tabPath.value
  return path.split('/').slice(0, 4).join('/')
}

// The tab and its record stay; only the query or the place inside the record changes.
function keepsDraft(to: string, from: string) {
  return to === from || (isInTab(to) && entityPath(to) === entityPath(from))
}

let confirming = false
async function confirmDiscard() {
  if (confirming) return false
  confirming = true
  try {
    return await host.confirm({
      header: 'Discard unsaved changes?',
      message: props.discardMessage,
      acceptLabel: 'Discard changes',
      rejectLabel: 'Keep editing',
      acceptProps: { severity: 'danger' },
      rejectProps: { severity: 'secondary', outlined: true },
    })
  } finally {
    confirming = false
  }
}
async function discardBeforeSignOut() {
  const discard = await confirmDiscard()
  if (discard) dirty.value = false
  return discard
}

const stopGuard = router.beforeEach((to, from) => {
  if (surfaceActive.value && dirty.value && !keepsDraft(to.path, from.path)) return confirmDiscard()
})
const stopAfterNavigation = router.afterEach((to, from, failure) => {
  if (failure || keepsDraft(to.path, from.path)) return
  // The shell keeps the page mounted, so a new component replaces the one that holds the discarded draft.
  if (!isInTab(to.path) && dirty.value) discarded.value++
  dirty.value = false
})

function warnBeforeUnload(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = true
}

const draftQuestion = inject(DRAFT_QUESTION_KEY, null)
function leaveQuestion() {
  if (draftQuestion?.value === discardBeforeSignOut) draftQuestion.value = null
}

watch(() => surfaceActive.value && dirty.value, warn => {
  if (!warn) leaveQuestion()
  else if (draftQuestion) draftQuestion.value = discardBeforeSignOut
  if (warn) window.addEventListener('beforeunload', warnBeforeUnload)
  else window.removeEventListener('beforeunload', warnBeforeUnload)
}, { flush: 'sync' })
watch(surfaceKey, () => { dirty.value = false }, { flush: 'sync' })

function showActiveTab() {
  const strip = chrome.value?.querySelector<HTMLElement>('[data-system-tab-strip]')
  const selected = strip?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
  if (!strip || !selected) return
  const viewport = strip.getBoundingClientRect()
  const tab = selected.getBoundingClientRect()
  const previous = chrome.value?.querySelector('[data-system-tab-previous]')?.getBoundingClientRect()
  const next = chrome.value?.querySelector('[data-system-tab-next]')?.getBoundingClientRect()
  const left = Math.max(viewport.left, previous?.right ?? viewport.left)
  const right = Math.min(viewport.right, next?.left ?? viewport.right)
  if (tab.left < left || tab.right > right) {
    strip.scrollLeft += (tab.left + tab.right - left - right) / 2
  }
}

watch([active, navTabs, surfaceActive], () => {
  if (!surfaceActive.value) return
  showActiveTab()
  // The first scroll brings the previous arrow, which takes its own place in the row.
  requestAnimationFrame(showActiveTab)
}, { flush: 'post' })

onUnmounted(() => {
  stopGuard()
  stopAfterNavigation()
  leaveQuestion()
  window.removeEventListener('beforeunload', warnBeforeUnload)
})
</script>

<template>
  <div class="system-page">
    <div class="system-chrome">
      <div ref="chrome" class="system-chrome-inner">
      <div class="kx-head system-head">
        <div class="kx-head-icon"><Icon :icon="icon" aria-hidden="true" /></div>
        <div class="kx-head-text">
          <h1 class="kx-title">{{ title }}</h1>
          <p class="kx-head-sub">{{ subtitle }}</p>
        </div>
      </div>
      <slot name="links" />

      <Tabs
        class="system-tabs"
        data-kx-separator="surface"
        :value="active"
      >
        <TabList :aria-label="tabsLabel" :pt="{
          content: { 'data-system-tab-strip': '' },
          prevButton: { 'data-system-tab-previous': '' },
          nextButton: { 'data-system-tab-next': '' },
        }">
          <Tab v-for="tab in navTabs" :key="tab.key" :value="tab.key"
            @click.capture.stop.prevent="selectTab(tab.key)"
            @keydown.enter.space.capture.stop.prevent="selectTab(tab.key)">
            <Icon :icon="tab.icon" aria-hidden="true" />
            {{ tab.label }}
          </Tab>
        </TabList>
      </Tabs>
      </div>
    </div>

    <div class="system-viewport">
      <div v-if="loadError" class="p-6 text-sm" style="color: var(--p-danger-700)">
        {{ loadError }}
      </div>
      <div v-else-if="unavailableTab" class="p-6 text-sm" role="status">
        {{ unavailable }}
      </div>
      <WcSurface v-else-if="activeTag" :tag="activeTag" :base-path="tabPath" :path="location.path"
        :visible="surfaceActive" :key="surfaceKey" @dirty-change="dirty = $event" @error="dirty = false" />
      <KeepAlive v-else>
        <component :is="activeComponent" v-if="activeComponent" :key="active" embedded />
      </KeepAlive>
    </div>
  </div>
</template>

<style scoped>
.system-page {
  --kickside-system-surface-gutter: 24px;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.system-chrome {
  flex: 0 0 auto;
  border-bottom: 1px solid var(--p-content-border-color);
}

.system-chrome-inner {
  width: 100%;
  margin: 0;
  padding: 20px var(--kickside-system-surface-gutter) 0;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: 'head links' 'tabs tabs';
}

.system-tabs {
  grid-area: tabs;
  min-width: 0;
}

.system-head {
  grid-area: head;
  padding: 0 0 12px;
  flex-wrap: nowrap;
}

.system-head .kx-title { line-height: 1.25; }

/* Geometry and the pull onto the separator come from the facade's shared tab
   rule; TabList scrolls its own viewport, so the row needs nothing here. */

.system-viewport {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

@media (max-width: 640px) {
  .system-page {
    --kickside-system-surface-gutter: 16px;
  }
}

/* Phones: the shell's top bar names the page, so the sections and the header links share one row. */
@media (max-width: 767px) {
  .system-chrome-inner {
    padding: 0 8px 0 var(--kickside-system-surface-gutter);
    grid-template-areas: 'tabs links';
  }
  .system-head { display: none; }
  .system-tabs :deep(.p-tab) {
    min-width: 40px;
    min-height: 44px;
    justify-content: center;
    padding-inline: 8px;
  }
  .system-tabs :deep(.p-tab svg) { display: none; }
  /* The scroll arrows take their own place at the ends of the row; the next label fades out beside them. */
  .system-tabs :deep(.p-tablist-nav-button) {
    width: 40px;
    box-shadow: 0 0 4px 4px var(--p-content-background);
  }
  .system-tabs :deep(.p-tablist-prev-button ~ .p-tablist-content) { margin-inline-start: 44px; }
  .system-tabs :deep(.p-tablist-content:has(~ .p-tablist-next-button)) { margin-inline-end: 44px; }
}
</style>
