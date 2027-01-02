<script setup lang="ts">
import { shallowRef, computed, onMounted, onUnmounted, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useApi, useHost } from '../composables/useWippy'
import { useSurfaces } from '../composables/useSurfaces'
import { normalizePath } from '../router/path'
import TabbedPage from '../app/TabbedPage.vue'
import type { TabDef } from '../app/tabbedPage'
import { createRefreshLadder } from '../composables/useRefreshLadder'
import { useSurfaceActivity } from '../app/surfaceActivity'
import { onHostReturn } from '../app/hostReturn'

// System consolidates the operator-facing admin areas under one page with a tab
// strip. The tab set is declarative: /api/v1/settings/tabs returns the
// ui.settings_tab registry entries (ordered), so adding, removing, or reordering
// a tab is a registry change. A tab with render "link" is a link in the header.

const urlPattern = /^(\/[\w/.:~-]*|https?:\/\/[\w/.:~?&=#%-]+)$/

function isUrl(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 200 && urlPattern.test(value)
}

const api = useApi()
const host = useHost()
const surfaceActive = useSurfaceActivity()
const tabs = shallowRef<TabDef[] | null>(null)
const loadError = shallowRef('')
const { schedule: scheduleTabsRefresh, clear: clearTabRefreshTimers } = createRefreshLadder(() => { loadTabs() })
const REGISTRY_CHANGED_EVENT = 'kickside:registry-changed'

const headerLinks = computed(() => tabs.value?.filter(tab => tab.render === 'link' && isUrl(tab.url)) ?? [])

function navigateHeaderLink(event: MouseEvent, url: string) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = host.classifyLink(url)
  if (link.kind === 'host-nav') {
    event.preventDefault()
    host.navigate(link.normalizedPath ?? link.href)
  }
}

function tabLoadMessage(error: unknown): string {
  const status = (error as { response?: { status?: number } } | null)?.response?.status
  return status === 401 || status === 403
    ? 'System is not available for this account.'
    : 'System sections could not be loaded.'
}

// A retained System surface must refresh its registry-defined tabs when it
// regains logical ownership. Do not reload while the outgoing buffer is merely
// still painted as a double-buffer fallback.
watch(surfaceActive, (active, previous) => {
  if (active && previous === false) void loadTabs()
})
// The same refresh when the Web Host brings the whole page back to the front.
onHostReturn(() => {
  if (surfaceActive.value) void loadTabs()
})

let tabsLoad: Promise<void> | null = null
let tabsReloadQueued = false

// System is reachable only through its navigation item, which the shell lists
// when the account holds the System capability.
const { navItems, loaded: navLoaded, loadNav } = useSurfaces()
const systemAvailable = computed(() => navItems.value.some(item => normalizePath(item.path || '/') === '/system'))

async function loadTabsOnce() {
  if (!navLoaded.value) return
  if (!systemAvailable.value) {
    loadError.value = 'System is not available for this account.'
    tabs.value = null
    return
  }
  try {
    const { data } = await api.get('/api/v1/settings/tabs')
    if (data?.success) {
      tabs.value = Array.isArray(data.tabs) ? data.tabs as TabDef[] : []
      loadError.value = ''
    }
  } catch (error) {
    loadError.value = tabLoadMessage(error)
    tabs.value = null
  }
}

// Visibility can switch back to a retained buffer before its initial request
// settles. Keep one request in flight and run at most one follow-up, so the
// final response is current without overlapping responses racing to replace
// the active tab selection. Registry events retain their debounced ladder.
function loadTabs(): Promise<void> {
  if (tabsLoad) {
    tabsReloadQueued = true
    return tabsLoad
  }
  tabsLoad = (async () => {
    do {
      tabsReloadQueued = false
      await loadTabsOnce()
    } while (tabsReloadQueued)
  })().finally(() => { tabsLoad = null })
  return tabsLoad
}

watch([navLoaded, systemAvailable], () => { void loadTabs() })

onMounted(() => {
  void loadNav()
  void loadTabs()
  window.addEventListener('kickside:nav-changed', scheduleTabsRefresh)
  window.addEventListener('kickside:modules-changed', scheduleTabsRefresh)
  window.addEventListener(REGISTRY_CHANGED_EVENT, scheduleTabsRefresh)
})

onUnmounted(() => {
  clearTabRefreshTimers()
  window.removeEventListener('kickside:nav-changed', scheduleTabsRefresh)
  window.removeEventListener('kickside:modules-changed', scheduleTabsRefresh)
  window.removeEventListener(REGISTRY_CHANGED_EVENT, scheduleTabsRefresh)
})
</script>

<template>
  <TabbedPage
    title="System"
    subtitle="Users, modules, and configuration."
    icon="tabler:settings"
    base-path="/system"
    :tabs="tabs"
    tabs-label="System sections"
    :load-error="loadError"
    unavailable="This System section is unavailable."
    discard-message="Leaving these settings will discard your draft."
  >
    <template #links>
      <div v-if="headerLinks.length" class="system-head-links">
        <a
          v-for="link in headerLinks"
          :key="link.key"
          :href="link.url"
          :aria-label="link.label"
          :title="link.label"
          @click="navigateHeaderLink($event, link.url!)"
          class="system-head-link"
        >
          <Icon :icon="link.icon" class="w-4 h-4" aria-hidden="true" />
          <span class="system-head-link-label">{{ link.label }}</span>
          <Icon icon="tabler:external-link" class="system-head-link-out w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </template>
  </TabbedPage>
</template>

<style scoped>
.system-head-links {
  grid-area: links;
  padding: 0 0 12px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.system-head-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  color: var(--p-text-color);
  border: 1px solid var(--p-content-border-color);
  background: var(--p-content-background);
  transition: background-color 0.15s, border-color 0.15s;
}

.system-head-link-out { color: var(--p-text-muted-color); }

/* Boxed: it draws a border and a fill at rest, so the ring is that border
   going primary plus the halo - never an outline, which would stack with the
   border. Focus canon: app/facade-src/README.md. */
.system-head-link:focus-visible {
  border-color: var(--p-focus-ring-color);
  outline: none;
  box-shadow: var(--p-focus-ring-shadow);
}

.system-head-link:hover {
  border-color: var(--p-primary-color);
  color: var(--p-primary-color);
}

/* Phones: the header links share the row of the tabs, as icons. */
@media (max-width: 767px) {
  .system-head-link-label,
  .system-head-link-out { display: none; }
  .system-head-links {
    padding: 0 0 0 4px;
    gap: 0;
  }
  .system-head-link {
    width: 40px;
    height: 40px;
    padding: 0;
    justify-content: center;
    border-color: transparent;
    background: transparent;
    color: var(--p-text-muted-color);
  }
  .system-head-link :deep(svg) {
    width: 20px;
    height: 20px;
  }
}
</style>
