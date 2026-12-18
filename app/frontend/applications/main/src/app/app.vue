<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, markRaw, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { LayoutManager, LayoutManagerView } from '@wippy-fe/layout'
import { Icon } from '@iconify/vue'
import { useApi, useHost, useWippy } from '../composables/useWippy'
import { useSurfaces } from '../composables/useSurfaces'
import { normalizePath } from '../router/path'
import { createRefreshLadder } from '../composables/useRefreshLadder'
import CommandPalette from './CommandPalette.vue'
import SplashHost from './SplashHost.vue'
import AppNavigation from './AppNavigation.vue'
import LayoutPortalTarget from './LayoutPortalTarget.vue'
import BufferedSurfaceHost from './BufferedSurfaceHost.vue'
import ChatPanel from './ChatPanel.vue'
import { useInlineChatDrafts } from './chatDrafts'
import SessionsPanel from './SessionsPanel.vue'
import ArtifactsGalleryPanel from './ArtifactsGalleryPanel.vue'
import { useChatController, isKicksideChatOpenDetail, type KicksideChatOpenDetail } from './useChatController'
import { HOST_CHAT_PANEL, isChatDrawerOpen } from './chatDrawer'
import { provideHostReturn } from './hostReturn'
import { useShellBranding } from './useShellBranding'
import { useShellAccount } from './useShellAccount'
import { useSessionWorkspace } from './useSessionWorkspace'
import { completeSplashNavigation as navigateAfterSplash } from './splashNavigation'
import { navShortcut } from './navShortcuts'
import { useNavRail } from './navRail'
import { useToneOverlay } from './useToneOverlay'
import { useHostLinks } from './use-host-links'
import {
  buildShellLayout,
  NAV_TARGET,
  SURFACE_TARGET,
  SESSIONS_TARGET,
  CHAT_TARGET,
} from './shellLayout'

const router = useRouter()
const route = useRoute()
const api = useApi()
const host = useHost()
const instance = useWippy()
useHostLinks(host, router)

const chat = useChatController()
const drafts = useInlineChatDrafts(host)
// The host retires this page behind Keeper or Git and brings it back. The surfaces
// and System refresh their data on that return (hostReturn.ts).
provideHostReturn(handler => instance.on('@visibility', handler))
const portalsReady = ref(false)
const mobileNavOpen = ref(false)
const mobileSessionsOpen = ref(false)
const contentMain = ref<HTMLElement | null>(null)
const { markUrl, appTitle, applyBranding } = useShellBranding(api)
const toneOverlay = useToneOverlay(contentMain)
const shellAccount = useShellAccount(api, host, instance)
const {
  currentUser, accountItems, profileWcOpen, profileWcHost,
  openComponentModal, openProfile, closeProfile,
  loadAccountItems, userInitials, fetchMe, logout,
} = shellAccount

const panelComponents = {
  nav: markRaw(LayoutPortalTarget),
  surface: markRaw(LayoutPortalTarget),
  sessions: markRaw(LayoutPortalTarget),
  chat: markRaw(LayoutPortalTarget),
}
const {
  renderableCategories, navItems, layout, newChat, home, splash, splashError, splashSaving,
  loaded, error: navError, loadNav, reloadNav, dismissSplash, advanceSplash,
} = useSurfaces()

const sessionWorkspace = useSessionWorkspace({
  route,
  router,
  host,
  chat,
  mobileNavOpen,
  mobileSessionsOpen,
  reportOwnedPanelError,
})
const {
  isSessionsRoute, isArtifactsWorkspace, activeSessionId, isNewChatRoute,
  selectSession, selectArtifactFromSessions, newSessionChat, openChatEntry, openArtifactsWorkspace,
  recordStartedSession,
} = sessionWorkspace

let lastNavResumeRefresh = 0
const { schedule: scheduleRegistryRefresh, clear: clearRegistryRefreshTimers } = createRefreshLadder(() => {
  reloadNav().then(applyHome)
  loadAccountItems()
})

function refreshNavOnResume() {
  if (document.visibilityState === 'hidden') return
  const now = Date.now()
  if (now - lastNavResumeRefresh < 5000) return
  lastNavResumeRefresh = now
  reloadNav().then(applyHome)
}

function refreshShellRegistryState() {
  scheduleRegistryRefresh()
  applyBranding()
}

const HUB_REFRESH_EVENTS = new Set(['hub.install.finished', 'hub.uninstall.finished', 'hub.migrations.finished'])
const REGISTRY_CHANGED_EVENT = 'kickside:registry-changed'

function eventName(msg: unknown): string {
  if (!isRecord(msg)) return ''
  const roots = [msg, msg.data, msg.payload, msg.detail]
  for (const root of roots) {
    if (isRecord(root) && typeof root.event === 'string') return root.event
  }
  return ''
}

function refreshFromHubLifecycle() {
  scheduleRegistryRefresh()
  window.dispatchEvent(new CustomEvent(REGISTRY_CHANGED_EVENT))
}

// Honor the admin-configured home page: when landing on "/", redirect to the
// chosen surface path. Only at the root so deep links and in-app nav are untouched.
function applyHome() {
  const target = normalizePath(home.value || '')
  if (route.path === '/' && target && target !== '/') router.replace(target)
}

// The menu width and the collapsed category groups are the client-owned state of
// the shell. They are saved for the signed-in person and read before the first
// render, so the first frame already has the right width.
const rail = useNavRail()
const { railCollapsed } = rail
watch(() => currentUser.value?.id, id => { if (id) rail.bindPerson(id) })

// The manager is constructed before its view renders. It must therefore use
// the live route and persisted rail preference, rather than waiting for a
// non-immediate watcher to correct an ordinary-shell placeholder.
const layoutManager = new LayoutManager(buildShellLayout({
  sessionsRoute: isSessionsRoute.value,
  horizontalNav: layout.value === 'horizontal',
  navCollapsed: railCollapsed.value,
  navOpen: mobileNavOpen.value,
  sessionsOpen: mobileSessionsOpen.value,
}, panelComponents))

function syncManagedLayout() {
  layoutManager.setLayout(buildShellLayout({
    sessionsRoute: isSessionsRoute.value,
    horizontalNav: layout.value === 'horizontal',
    navCollapsed: railCollapsed.value,
    navOpen: mobileNavOpen.value,
    sessionsOpen: mobileSessionsOpen.value,
  }, panelComponents))
}

watch([
  isSessionsRoute,
  () => layout.value,
  railCollapsed,
  mobileNavOpen,
  mobileSessionsOpen,
], syncManagedLayout)
sessionWorkspace.start()

function handleChatOpen(event: Event) {
  const detail = (event as CustomEvent).detail
  if (!isKicksideChatOpenDetail(detail)) {
    console.warn('[kickside-chat] ignored invalid chat intent', detail)
    return
  }
  openChat(detail)
}

// On /sessions the chat is this page's inline panel. Anywhere else the chat is
// the host's `chat` panel, which the host-side chat coordinator drives, so the
// request goes to the host.
function openChat(detail: KicksideChatOpenDetail) {
  mobileNavOpen.value = false
  mobileSessionsOpen.value = false
  if (isSessionsRoute.value) {
    if (detail.kind === 'session') chat.openSession(detail.sessionId)
    else chat.startChat(detail.startToken)
  }
  else if (detail.kind === 'session') host.openSession(detail.sessionId, { sidebar: true })
  else host.startChat(detail.startToken, { sidebar: true })
}

async function completeSplashNavigation(detail: {path: string; startToken?: string}) {
  await navigateAfterSplash(detail, {
    dismiss: dismissSplash,
    isSplashActive: () => !!splash.value,
    navigate,
    startChat: token => handleChatOpen(new CustomEvent('kickside-chat-open', {
      detail: {kind: 'start', startToken: token},
    })),
  })
}

// On a narrow screen the host chat drawer and these drawers share the edge of
// the screen, so opening one closes the other. The host reports the chat
// drawer opening through `@layout-change`.
function openMobileNavigation() {
  mobileSessionsOpen.value = false
  mobileNavOpen.value = true
  host.layout.closeDrawer(HOST_CHAT_PANEL)
}

function openMobileSessions() {
  mobileNavOpen.value = false
  mobileSessionsOpen.value = true
  host.layout.closeDrawer(HOST_CHAT_PANEL)
}

let chatDrawerWasOpen = isChatDrawerOpen(host.layout.snapshot)
const unsubLayoutChange = instance.on('@layout-change', (snapshot) => {
  const open = isChatDrawerOpen(snapshot)
  if (open && !chatDrawerWasOpen) {
    mobileNavOpen.value = false
    mobileSessionsOpen.value = false
  }
  chatDrawerWasOpen = open
})

function reportOwnedPanelError(error: Error) {
  console.error('[kickside-shell] managed panel failed', error)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function navigatePathFromPayload(payload: unknown): string | null {
  if (!isRecord(payload)) return null

  const directPath = payload.path
  if (typeof directPath === 'string' && directPath && isSafeNavigatePath(directPath)) return directPath

  const nested = payload.data
  if (isRecord(nested) && typeof nested.path === 'string' && nested.path && isSafeNavigatePath(nested.path)) {
    return nested.path
  }

  return null
}

function isSafeNavigatePath(path: string): boolean {
  if (!path.startsWith('/') || path.startsWith('//')) return false
  if (path.includes('\\') || path.includes('://') || path.includes('%')) return false
  if (/[\u0000-\u001f\u007f]/.test(path)) return false

  const pathOnly = path.split(/[?#]/, 1)[0]
  if (!pathOnly) return false
  const parts = pathOnly.split('/').filter(Boolean)
  if (parts.some(part => part === '.' || part === '..')) return false

  // Any clean internal path is navigable: routing is memory-history within this
  // app, the catch-all resolves unknown paths to a graceful empty state, and the
  // structural guards above already reject external/traversal/control input. This
  // is what lets module surfaces deep-link to their own content (e.g.
  // /knowledge/<kbId>, /uploads/<fileId>) instead of only the app-owned surfaces.
  return true
}

const unsubNavigate = instance.on('action:navigate', (payload: unknown) => {
  const path = navigatePathFromPayload(payload)
  if (path) router.push(path)
})

// Centralized realtime: any admin nav change is broadcast on nav.changed via the
// relay central hub, so every open client (not just the editor) re-fetches the
// effective navigation and re-renders the rail live.
const unsubNavChanged = instance.on('nav.changed', refreshShellRegistryState)
const unsubHubChanged = instance.on('keeper.hub', (msg: unknown) => {
  if (HUB_REFRESH_EVENTS.has(eventName(msg))) refreshFromHubLifecycle()
})

// A path the host owns, such as a module page, opens through the host; the
// rest are this app's routes.
function navigate(path: string) {
  mobileNavOpen.value = false
  if (normalizePath(path) === '/sessions') {
    openChatEntry()
    return Promise.resolve()
  }
  const link = host.classifyLink(path)
  if (link.kind === 'host-nav') {
    host.navigate(link.normalizedPath ?? path)
    return Promise.resolve()
  }
  return router.push(path)
}

// Ctrl or Cmd with Shift and O starts a conversation from any page, with B it
// collapses or expands the menu.
function onShellKeydown(event: KeyboardEvent) {
  const shortcut = navShortcut(event)
  if (shortcut === 'new-chat' && newChat.value.visible !== false) {
    event.preventDefault()
    newSessionChat()
  } else if (shortcut === 'toggle-rail' && !rail.drawer.value && layout.value !== 'horizontal') {
    event.preventDefault()
    rail.toggle()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onShellKeydown)
  nextTick(() => { portalsReady.value = true })
  loadNav().then(applyHome)
  fetchMe()
  loadAccountItems()
  applyBranding()
  window.addEventListener('focus', refreshNavOnResume)
  document.addEventListener('visibilitychange', refreshNavOnResume)
  window.addEventListener('kickside:nav-changed', refreshShellRegistryState)
  window.addEventListener('kickside:modules-changed', scheduleRegistryRefresh)
  toneOverlay.start()
})
onUnmounted(() => {
  window.removeEventListener('keydown', onShellKeydown)
  clearRegistryRefreshTimers()
  window.removeEventListener('focus', refreshNavOnResume)
  document.removeEventListener('visibilitychange', refreshNavOnResume)
  window.removeEventListener('kickside:nav-changed', refreshShellRegistryState)
  window.removeEventListener('kickside:modules-changed', scheduleRegistryRefresh)
  toneOverlay.stop()
  drafts.dispose()
  unsubLayoutChange?.()
  unsubNavigate?.()
  unsubNavChanged?.()
  unsubHubChanged?.()
})
</script>

<template>
  <SplashHost
    v-if="splash"
    :key="splash.id"
    :splash="splash"
    :dismiss-error="splashError"
    :dismissing="splashSaving"
    @done="advanceSplash"
    @dismiss="dismissSplash"
    @navigate="completeSplashNavigation"
  />
  <div class="managed-app-shell h-full" :class="[rail.animating.value && 'managed-app-shell--rail-motion', isSessionsRoute && 'managed-app-shell--sessions']" @kickside-chat-open="handleChatOpen" @new-chat="newSessionChat">
    <LayoutManagerView :manager="layoutManager" />
    <div v-if="!mobileNavOpen" class="managed-mobile-actions">
      <button type="button" aria-label="Open navigation" title="Open navigation" @click="openMobileNavigation">
        <Icon icon="tabler:menu-2" aria-hidden="true" />
      </button>
      <button v-if="isSessionsRoute" type="button" aria-label="Open chats" title="Open chats" @click="openMobileSessions">
        <Icon icon="tabler:messages" aria-hidden="true" />
      </button>
    </div>
    <Teleport v-if="portalsReady" :to="`#${NAV_TARGET}`">
    <AppNavigation
      :layout="layout"
      :new-chat="newChat"
      :app-title="appTitle"
      :mark-url="markUrl"
      :is-new-chat-route="isNewChatRoute"
      :renderable-categories="renderableCategories"
      :nav-items="navItems"
      :loaded="loaded"
      :nav-error="navError"
      :rail-collapsed="railCollapsed"
      :collapsible="!rail.drawer.value"
      :collapsed-cats="rail.collapsedCategories.value"
      :current-user="currentUser"
      :account-items="accountItems"
      @new-chat="newSessionChat"
      @navigate="navigate"
      @toggle-collapsed="rail.toggle"
      @toggle-cat="rail.toggleCategory"
      @open-profile="openProfile"
      @account-open="openComponentModal"
      @logout="logout"
    />
    </Teleport>

    <Teleport v-if="portalsReady" :to="`#${SURFACE_TARGET}`">
      <main ref="contentMain" class="managed-surface" style="background: var(--p-content-background)">
        <BufferedSurfaceHost :presented="!isSessionsRoute" />
      </main>
    </Teleport>

    <Teleport v-if="portalsReady && isSessionsRoute" :to="`#${SESSIONS_TARGET}`">
      <SessionsPanel
        :active-session-id="activeSessionId"
        :artifacts-active="isArtifactsWorkspace"
        :visible="isSessionsRoute"
        @session-select="selectSession"
        @artifact-select="selectArtifactFromSessions"
        @artifacts-open="openArtifactsWorkspace"
        @error="reportOwnedPanelError"
      />
    </Teleport>

    <Teleport v-if="portalsReady && isSessionsRoute" :to="`#${CHAT_TARGET}`">
      <ArtifactsGalleryPanel
        v-if="isArtifactsWorkspace"
        :visible="isArtifactsWorkspace"
        @artifact-select="selectArtifactFromSessions"
        @error="reportOwnedPanelError"
      />
      <ChatPanel
        v-else
        :session-id="chat.sessionId.value"
        :start-token="chat.startToken.value"
        :generation="chat.generation.value"
        :drafts="drafts"
        @session-started="recordStartedSession"
        @error="reportOwnedPanelError"
      />
    </Teleport>

    <!-- Command palette (mod+K): mounts ui.command actions by tag. -->
    <CommandPalette />

    <!-- Account profile popup: the kickside-profile web component, mounted by tag. -->
    <div v-if="profileWcOpen" ref="profileWcHost"></div>
  </div>
</template>

<style scoped>
.managed-app-shell,
.managed-surface {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
.managed-app-shell {
  position: relative;
  height: 100dvh;
  max-height: 100dvh;
  overflow: clip;
  --wippy-layout-splitter-bg: var(--p-content-border-color);
  --wippy-layout-splitter-hover-bg: var(--p-primary-color);
  --wippy-layout-splitter-hit-size: 14px;
  /* @wippy-fe/layout keeps the circle off at 0; a non-zero size is the opt-in. */
  --wippy-layout-splitter-handle-size: 15px;
  /* Semantic tokens change with the host theme, so the handle cannot retain a
     light-only fill when the browser or explicit facade mode switches dark. */
  --wippy-layout-splitter-handle-bg: var(--p-content-background);
  --wippy-layout-splitter-handle-border: 1px solid var(--p-content-border-color);
  --wippy-layout-splitter-handle-shadow: 0 1px 3px color-mix(in srgb, var(--p-text-color) 18%, transparent);
  --wippy-layout-splitter-handle-icon-color: var(--p-text-muted-color);
}
/* The menu width change moves the panels with one easing, so the content
   follows the menu edge. Dragging a divider and window resizes stay immediate. */
@media (prefers-reduced-motion: no-preference) {
  .managed-app-shell--rail-motion :deep(.wippy-layout-panel-mount) {
    transition: left 160ms ease-out, width 160ms ease-out;
  }
}
.managed-mobile-actions { display: none; }
/* On a phone the shell's buttons float over the start of the page's first row. Pages pad their
   first row by --kx-shell-inset-start so the buttons sit beside the header instead of on it. */
.managed-app-shell { --kx-shell-inset-start: 0px; }
@media (max-width: 767px) {
  .managed-app-shell { --kx-shell-inset-start: 2.75rem; }
  .managed-app-shell--sessions { --kx-shell-inset-start: 5rem; }
  .managed-mobile-actions { position: absolute; z-index: 900; top: .25rem; left: .5rem; display: flex; gap: .25rem; }
  .managed-mobile-actions button { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: var(--kx-radius-8); background: var(--p-content-background); color: var(--p-text-color); box-shadow: var(--p-popover-shadow); }
}
.managed-surface {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
.managed-app-shell {
  position: relative;
  height: 100dvh;
  max-height: 100dvh;
  overflow: clip;
  --wippy-layout-splitter-bg: var(--p-content-border-color);
  --wippy-layout-splitter-hover-bg: var(--p-primary-color);
  --wippy-layout-splitter-hit-size: 14px;
  /* @wippy-fe/layout keeps the circle off at 0; a non-zero size is the opt-in. */
  --wippy-layout-splitter-handle-size: 15px;
  /* Semantic tokens change with the host theme, so the handle cannot retain a
     light-only fill when the browser or explicit facade mode switches dark. */
  --wippy-layout-splitter-handle-bg: var(--p-content-background);
  --wippy-layout-splitter-handle-border: 1px solid var(--p-content-border-color);
  --wippy-layout-splitter-handle-shadow: 0 1px 3px color-mix(in srgb, var(--p-text-color) 18%, transparent);
  --wippy-layout-splitter-handle-icon-color: var(--p-text-muted-color);
}
/* The menu width change moves the panels with one easing, so the content
   follows the menu edge. Dragging a divider and window resizes stay immediate. */
@media (prefers-reduced-motion: no-preference) {
  .managed-app-shell--rail-motion :deep(.wippy-layout-panel-mount) {
    transition: left 160ms ease-out, width 160ms ease-out;
  }
}
.managed-mobile-actions { display: flex; align-items: center; gap: .4rem; height: 100%; padding: 0 .5rem; }
.managed-mobile-actions button { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: var(--kx-radius-8); background: var(--p-content-background); color: var(--p-text-color); box-shadow: var(--p-popover-shadow); }
.managed-surface {
  overflow: hidden;
}
</style>
