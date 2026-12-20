<script setup lang="ts">
import { computed, nextTick, ref, toRefs, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import Avatar from 'primevue/avatar'
import Menu from 'primevue/menu'
import type { MenuItem } from 'primevue/menuitem'
import { badgeStyle, badgeVisible, canRender, isChatItem, type NavBadge, type NavCategory, type NavItem, type NewChatNavigation } from '../composables/useSurfaces'
import { normalizePath } from '../router/path'
import type { AccountItem } from './useShellAccount'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  layout: 'vertical' | 'horizontal'
  appTitle: string
  markUrl: string
  isNewChatRoute: boolean
  newChat?: NewChatNavigation
  renderableCategories: NavCategory[]
  navItems: NavItem[]
  loaded: boolean
  navError: unknown
  railCollapsed: boolean
  collapsible?: boolean
  collapsedCats: Set<string>
  currentUser: { email: string; full_name: string } | null
  accountItems: AccountItem[]
  // Whether a page of the Web Host claims the path; the host renders such an entry.
  hostOwns?: (path: string) => boolean
}>(), { collapsible: true, hostOwns: () => false })
const {
  layout, appTitle, markUrl, isNewChatRoute, renderableCategories, navItems,
  loaded, navError, railCollapsed, collapsedCats,
  currentUser, accountItems,
} = toRefs(props)
const emit = defineEmits<{
  (event: 'new-chat'): void
  (event: 'navigate', path: string): void
  (event: 'toggle-collapsed'): void
  (event: 'toggle-cat', key: string): void
  (event: 'open-profile'): void
  (event: 'account-open', tag: string): void
  (event: 'logout'): void
}>()
const route = useRoute()
const categoryMenu = ref<InstanceType<typeof Menu> | null>(null)
const profileMenu = ref<InstanceType<typeof Menu> | null>(null)
const activeCategoryKey = ref<string | null>(null)
const activeCategory = computed(() => renderableCategories.value.find(category => category.key === activeCategoryKey.value))
const navigationSections = computed(() => {
  const sections: { key: string, category: NavCategory | null }[] = renderableCategories.value.map(category => ({
    key: 'category:' + category.key,
    category,
  }))
  if (chatActionVisible.value && !hasChatEntry.value) {
    const action = { key: 'new-chat', category: null }
    if (props.newChat?.placement === 'last') sections.push(action)
    else sections.unshift(action)
  }
  return sections
})
// The "+" of the Chat entry starts a conversation. Without a Chat entry in the
// menu the action keeps its own row, placed by the Appearance setting.
const chatActionVisible = computed(() => props.newChat?.visible !== false)
const hasChatEntry = computed(() => renderableCategories.value.some(category => category.items.some(isChatItem)))
const isApple = /Mac|iPhone|iPad/.test(navigator.platform)
const newChatShortcut = (isApple ? '\u2318' : 'Ctrl+') + 'Shift+O'
const collapseShortcut = (isApple ? '\u2318' : 'Ctrl+') + 'B'
const chatAction = (item: NavItem) => chatActionVisible.value && isChatItem(item)
const profileOpen = ref(false)
// An entry opens when this bundle renders it or a host page owns its path.
const opens = (item: NavItem) => canRender(item) || (!!item.path && props.hostOwns(item.path))
const categoryItems = computed<MenuItem[]>(() => (activeCategory.value?.items || []).map(item => ({
  label: item.label,
  icon: item.icon,
  disabled: !opens(item),
  active: isActive(item),
  badge: item.badge,
  command: () => emit('navigate', item.path),
})))
const profileItems = computed<MenuItem[]>(() => [
  { label: 'Profile', icon: 'tabler:user', command: () => emit('open-profile') },
  ...accountItems.value.map(item => ({
    label: item.label, icon: item.icon, command: () => emit('account-open', item.component_tag),
  })),
  { separator: true },
  { label: 'Sign out', icon: 'tabler:logout', command: () => emit('logout') },
])

async function toggleCategory(event: MouseEvent, category: NavCategory) {
  const target = event.currentTarget
  profileMenu.value?.hide()
  if (activeCategory.value?.key === category.key) {
    categoryMenu.value?.hide()
  } else {
    if (activeCategory.value) {
      categoryMenu.value?.hide()
      await nextTick()
    }
    activeCategoryKey.value = category.key
    await nextTick()
    categoryMenu.value?.show(event, target)
  }
}

function toggleProfile(event: MouseEvent) {
  categoryMenu.value?.hide()
  profileMenu.value?.toggle(event)
}

watch(layout, () => {
  categoryMenu.value?.hide()
  profileMenu.value?.hide()
})
watch(activeCategory, category => {
  if (!category) categoryMenu.value?.hide()
})

function isActive(item: NavItem): boolean {
  const path = normalizePath(item.path || '/')
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(path + '/')
}
// A label the row cuts short gets a tooltip. The collapsed menu shows its own.
function titleWhenTruncated(event: Event) {
  const row = event.currentTarget as HTMLButtonElement
  if (row.disabled) return
  const label = row.querySelector<HTMLElement>('.rail-label')
  if (label && !railCollapsed.value && label.scrollWidth > label.clientWidth) row.title = label.dataset.label || ''
  else row.removeAttribute('title')
}
function showBadge(badge?: NavBadge | null): badge is NavBadge {
  return !!badge && badgeVisible(badge)
}
function showRollup(category: NavCategory, hidden: boolean): boolean {
  return hidden && showBadge(category.rollup)
}
function userInitials(user: { email: string; full_name: string }): string {
  if (user.full_name) return user.full_name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2)
  return user.email.charAt(0).toUpperCase()
}
</script>

<template>
  <!-- Horizontal layout: a top bar of flattened surfaces. -->
  <header
    v-if="layout === 'horizontal'"
    aria-label="App navigation"
    class="shrink-0 w-full border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800 flex items-center gap-2 px-3 min-h-14 grow"
  >
    <span class="flex items-center gap-2.5 mr-2 shrink-0 min-w-0 max-w-[30%]">
      <img :src="markUrl" :alt="appTitle" class="h-7 w-7 rounded-lg shrink-0" />
      <span class="text-base font-bold tracking-tight text-surface-900 dark:text-surface-0 truncate" :title="appTitle">{{ appTitle }}</span>
    </span>
    <nav aria-label="Main navigation" class="flex-1 flex items-center gap-1 min-w-0 overflow-x-auto">
      <template v-for="{ key, category } in navigationSections" :key="key">
      <button
        v-if="!category"
        class="app-nav-item flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors"
        :class="isNewChatRoute && 'is-active'"
        :aria-current="isNewChatRoute ? 'page' : undefined"
        @click="emit('new-chat')"
      >
        <Icon icon="tabler:plus" class="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        <span class="nav-label">New chat</span>
      </button>
        <!-- Ungrouped surfaces: direct buttons. -->
        <template v-else-if="!category.key">
          <div
            v-for="item in category.items"
            :key="item.id"
            class="nav-entry shrink-0 flex items-center"
          >
            <button
              class="app-nav-item flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors"
              :class="isActive(item) && 'is-active'"
              :aria-current="isActive(item) ? 'page' : undefined"
              :disabled="!opens(item)"
              @click="emit('navigate', item.path)"
            >
              <Icon :icon="item.icon" class="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span class="nav-label">{{ item.label }}</span>
              <template v-if="showBadge(item.badge)">
                <span v-if="item.badge!.style === 'dot'" class="nav-dot" :style="{ background: badgeStyle(item.badge!).color }" aria-hidden="true" />
                <span v-else class="nav-badge" :style="badgeStyle(item.badge!)">{{ item.badge!.value }}</span>
              </template>
            </button>
            <button
              v-if="isChatItem(item) && chatActionVisible"
              type="button"
              class="nav-plus nav-plus-inline"
              aria-label="New chat"
              :title="`New chat (${newChatShortcut})`"
              @click="emit('new-chat')"
            ><Icon icon="tabler:plus" class="w-4 h-4" aria-hidden="true" /></button>
          </div>
        </template>

        <!-- Category: a dropdown menu that packs its surfaces. -->
        <div v-else class="shrink-0">
          <button
            class="flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-colors"
            :class="activeCategory?.key === category.key
              ? 'bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300'
              : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800'"
            aria-haspopup="menu"
            aria-controls="app-category-menu"
            :aria-expanded="activeCategory?.key === category.key"
            @click.stop="toggleCategory($event, category)"
          >
            <Icon :icon="category.icon || 'tabler:folder'" class="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span class="nav-label">{{ category.label }}</span>
            <template v-if="showRollup(category, activeCategory?.key !== category.key)">
              <span v-if="category.rollup!.style === 'dot'" class="nav-dot" :style="{ background: badgeStyle(category.rollup!).color }" aria-hidden="true" />
              <span v-else class="nav-badge" :style="badgeStyle(category.rollup!)">{{ category.rollup!.value }}</span>
            </template>
            <Icon icon="tabler:chevron-down" class="h-cat-caret shrink-0" :class="activeCategory?.key === category.key && 'h-cat-caret-open'" aria-hidden="true" />
          </button>
        </div>
      </template>
    </nav>
    <div v-if="currentUser" class="relative shrink-0 pl-2">
      <button
        class="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
        aria-haspopup="menu"
        :aria-expanded="profileOpen"
        title="Account"
        aria-label="Account"
        aria-controls="app-account-menu"
        @click.stop="toggleProfile"
      >
        <Avatar :label="userInitials(currentUser)" shape="circle" class="profile-avatar text-xs font-semibold" :title="currentUser.full_name || currentUser.email" />
        <Icon icon="tabler:chevron-down" class="w-4 h-4 text-surface-400" aria-hidden="true" />
      </button>
    </div>
  </header>

  <!-- Vertical layout: the docked menu. The same elements render expanded and
       collapsed, so icons keep their place and only the labels come and go. -->
  <aside
    v-if="layout !== 'horizontal'"
    aria-label="App sidebar"
    class="rail shrink-0 h-full border-r border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800 flex flex-col"
    :class="railCollapsed && 'rail--collapsed'"
    v-bind="$attrs"
  >
    <div class="rail-head">
      <img :src="markUrl" :alt="appTitle" class="rail-mark" />
      <span class="rail-text rail-title" :title="appTitle">{{ appTitle }}</span>
    </div>

    <nav id="app-rail-nav" aria-label="Main navigation" class="rail-nav">
      <template v-for="{ key, category } in navigationSections" :key="key">
        <div v-if="!category" class="rail-item">
          <button
            class="app-nav-item rail-row"
            :class="isNewChatRoute && 'is-active'"
            :aria-current="isNewChatRoute ? 'page' : undefined"
            @click="emit('new-chat')"
          >
            <span class="rail-icon"><Icon icon="tabler:plus" class="rail-glyph" aria-hidden="true" /></span>
            <span class="rail-text rail-label nav-label">New chat</span>
          </button>
          <span class="rail-peek" aria-hidden="true"><span class="rail-peek-label">New chat</span></span>
        </div>
        <template v-else>
          <button
            v-if="category.key && category.label && !railCollapsed"
            class="nav-cat-head rail-cat"
            :aria-expanded="!collapsedCats.has(category.key)"
            :aria-controls="'rail-cat-' + category.key"
            @click="emit('toggle-cat', category.key)"
          >
            <Icon :icon="collapsedCats.has(category.key) ? 'tabler:chevron-right' : 'tabler:chevron-down'" class="rail-cat-caret" aria-hidden="true" />
            <span class="truncate">{{ category.label }}</span>
            <template v-if="showRollup(category, collapsedCats.has(category.key))">
              <span v-if="category.rollup!.style === 'dot'" class="nav-dot ml-auto" :style="{ background: badgeStyle(category.rollup!).color }" aria-hidden="true" />
              <span v-else class="nav-badge ml-auto" :style="badgeStyle(category.rollup!)">{{ category.rollup!.value }}</span>
            </template>
          </button>
          <hr v-else-if="category.key && category.label" class="rail-divider" />
          <div
            v-show="!(category.key && collapsedCats.has(category.key)) || railCollapsed"
            :id="category.key ? 'rail-cat-' + category.key : undefined"
            class="rail-group"
          >
            <div v-for="item in category.items" :key="item.id" class="rail-item">
              <button
                class="app-nav-item rail-row"
                :class="[isActive(item) && 'is-active', chatAction(item) && 'rail-row--action']"
                :aria-current="isActive(item) ? 'page' : undefined"
                :disabled="!opens(item)"
                :title="!opens(item) ? item.label + ' \u2014 no renderer installed' : undefined"
                @pointerenter="titleWhenTruncated"
                @focus="titleWhenTruncated"
                @click="emit('navigate', item.path)"
              >
                <span class="rail-icon">
                  <Icon :icon="item.icon" class="rail-glyph" aria-hidden="true" />
                  <span
                    v-if="showBadge(item.badge)"
                    class="nav-dot nav-dot-rail"
                    :style="{ background: badgeStyle(item.badge!).color }"
                    aria-hidden="true"
                  />
                </span>
                <span class="rail-text rail-label nav-label" :data-label="item.label">{{ item.label }}</span>
                <template v-if="showBadge(item.badge)">
                  <span v-if="item.badge!.style === 'dot'" class="rail-text nav-dot" :style="{ background: badgeStyle(item.badge!).color }" aria-hidden="true" />
                  <span v-else class="rail-text nav-badge" :style="badgeStyle(item.badge!)">{{ item.badge!.value }}</span>
                </template>
                <Icon v-if="!opens(item)" icon="tabler:plug-off" class="rail-text rail-unavailable" aria-hidden="true" />
              </button>
              <span class="rail-peek" :class="chatAction(item) && 'rail-peek--action'">
                <span class="rail-peek-label" aria-hidden="true">{{ item.label }}</span>
                <button
                  v-if="chatAction(item)"
                  type="button"
                  class="nav-plus"
                  aria-label="New chat"
                  :title="`New chat (${newChatShortcut})`"
                  @click="emit('new-chat')"
                ><Icon icon="tabler:plus" class="w-4 h-4" aria-hidden="true" /></button>
              </span>
            </div>
          </div>
        </template>
      </template>

      <div v-if="loaded && navError && !railCollapsed" class="px-3 py-4 text-xs" style="color: var(--p-danger-500)">
        Navigation unavailable.
      </div>
      <div v-else-if="loaded && navItems.length === 0 && !railCollapsed" class="px-3 py-4 text-xs text-surface-400">
        No surfaces registered.
      </div>
    </nav>

    <div class="rail-foot">
      <div v-if="collapsible" class="rail-item">
        <button
          type="button"
          class="app-nav-item rail-row rail-toggle"
          aria-label="Sidebar"
          aria-controls="app-rail-nav"
          :aria-expanded="!railCollapsed"
          :title="railCollapsed ? undefined : `Collapse sidebar (${collapseShortcut})`"
          @click="emit('toggle-collapsed')"
        >
          <span class="rail-icon">
            <Icon :icon="railCollapsed ? 'tabler:layout-sidebar-left-expand' : 'tabler:layout-sidebar-left-collapse'" class="rail-glyph" aria-hidden="true" />
          </span>
          <span class="rail-text rail-label nav-label">Collapse</span>
        </button>
        <span class="rail-peek" aria-hidden="true"><span class="rail-peek-label">{{ `Expand sidebar (${collapseShortcut})` }}</span></span>
      </div>
      <div v-if="currentUser" class="rail-item rail-item--account">
        <button
          class="rail-row rail-account"
          aria-haspopup="menu"
          :aria-expanded="profileOpen"
          aria-label="Account"
          aria-controls="app-account-menu"
          :title="railCollapsed ? undefined : 'Account'"
          @click.stop="toggleProfile"
        >
          <Avatar :label="userInitials(currentUser)" shape="circle" class="profile-avatar text-xs font-semibold rail-avatar" />
          <span class="rail-text rail-account-text">
            <span class="rail-account-name">{{ currentUser.full_name || currentUser.email }}</span>
            <span v-if="currentUser.full_name" class="rail-account-mail">{{ currentUser.email }}</span>
          </span>
          <Icon icon="tabler:selector" class="rail-text rail-account-caret" aria-hidden="true" />
        </button>
        <span class="rail-peek" aria-hidden="true"><span class="rail-peek-label">{{ currentUser.full_name || currentUser.email }}</span></span>
      </div>
      <div v-else class="rail-connected">
        <Icon icon="tabler:circle-filled" class="w-2 h-2 text-primary" aria-hidden="true" />
        <span class="rail-text">Connected</span>
      </div>
    </div>
  </aside>
  <Menu id="app-category-menu" ref="categoryMenu" :model="categoryItems" popup
    :aria-label="activeCategory?.label" @hide="activeCategoryKey = null">
    <template #item="{ item, props: itemProps }">
      <a v-bind="itemProps.action" class="app-nav-menu-item" :class="{ 'is-active': item.active }">
        <Icon v-if="item.icon" :icon="item.icon" class="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        <span class="flex-1 nav-label">{{ item.label }}</span>
        <template v-if="showBadge(item.badge)">
          <span v-if="item.badge.style === 'dot'" class="nav-dot" :style="{ background: badgeStyle(item.badge).color }" aria-hidden="true" />
          <span v-else class="nav-badge" :style="badgeStyle(item.badge)">{{ item.badge.value }}</span>
        </template>
      </a>
    </template>
  </Menu>
  <Menu id="app-account-menu" ref="profileMenu" :model="profileItems" popup aria-label="Account"
    @show="profileOpen = true" @hide="profileOpen = false">
    <template v-if="currentUser" #start>
      <div class="px-3 py-2.5 border-b border-surface-200 dark:border-surface-700">
        <div class="text-sm font-medium text-surface-900 dark:text-surface-0 truncate">{{ currentUser.full_name || currentUser.email }}</div>
        <div v-if="currentUser.full_name" class="text-[11px] text-surface-600 dark:text-surface-300 truncate">{{ currentUser.email }}</div>
      </div>
    </template>
    <template #item="{ item, props: itemProps }">
      <a v-bind="itemProps.action">
        <Icon v-if="item.icon" :icon="item.icon" class="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </a>
    </template>
  </Menu>
</template>

<style scoped>
/* The docked menu. Pixel units keep the icon column identical in both states:
   the icon sits at --rail-icon-x from the left edge whether labels are shown or
   not, and the collapsed width centers it. */
.rail {
  --rail-width: 64px;
  --rail-pad: 8px;
  --rail-icon-x: 14px;
  --rail-row: 32px;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  flex: 1 1 auto;
  overflow: hidden;
  font-size: 13px;
}
.rail-head {
  display: flex; align-items: center; gap: 10px;
  height: 56px; padding: 0 var(--rail-pad) 0 17px;
  flex: none;
}
.rail-mark { width: 28px; height: 28px; border-radius: var(--kx-radius-8); flex: none; }
.rail-title {
  min-width: 0; font-size: 14px; font-weight: 700; letter-spacing: -.01em;
  color: var(--p-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.rail-nav {
  flex: 1 1 auto; min-height: 0; overflow-x: hidden; overflow-y: auto;
  padding: 4px 0;
}
.rail-group { display: flex; flex-direction: column; gap: 2px; }
.rail-item { position: relative; display: flex; align-items: flex-start; padding: 0 var(--rail-pad); }
.rail-nav .rail-group + .rail-group,
.rail-nav .rail-item + .rail-group { margin-top: 2px; }
.rail-row {
  display: flex; align-items: center; gap: 10px;
  flex: 1 1 auto; min-width: 0; height: var(--rail-row);
  padding: 0 8px 0 var(--rail-icon-x);
  border-radius: var(--kx-radius-8);
  text-align: left; white-space: nowrap;
}
.rail-row--action { padding-right: 36px; }
.rail-icon { position: relative; display: inline-flex; flex: none; width: 18px; height: 18px; }
.rail-glyph { width: 18px; height: 18px; }
.rail-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; }
.rail-unavailable { width: 14px; height: 14px; flex: none; color: var(--p-text-muted-color); }
.rail-text { transition: opacity .12s ease; }
.rail:not(.rail--collapsed) .nav-dot-rail { display: none; }
.rail--collapsed .rail-text { opacity: 0; pointer-events: none; }
.rail--collapsed .rail-row { padding-right: 0; }
.rail--collapsed .rail-row--action { padding-right: 0; }
.rail--collapsed .rail-unavailable { display: none; }

.rail-cat {
  display: flex; align-items: center; gap: 8px; width: 100%;
  height: 28px; margin-top: 8px; padding: 0 calc(var(--rail-pad) + 8px) 0 calc(var(--rail-pad) + var(--rail-icon-x) + 3px);
  color: var(--p-text-muted-color);
}
.rail-cat:hover { color: var(--p-text-color); }
.rail-cat-caret { width: 12px; height: 12px; flex: none; margin-left: -15px; }
.rail-divider { margin: 8px calc(var(--rail-pad) + 8px); border: 0; border-top: 1px solid var(--p-content-border-color); }

.rail-foot { flex: none; display: flex; flex-direction: column; gap: 2px; padding: 8px 0; border-top: 1px solid var(--p-content-border-color); }
.rail-item--account { padding-top: 2px; }
.rail-account {
  display: flex; align-items: center; gap: 10px;
  flex: 1 1 auto; min-width: 0; height: 44px; padding: 0 8px 0 9px;
  border-radius: var(--kx-radius-8); text-align: left;
}
.rail-account:hover { background: var(--kx-surface-2); }
.rail-avatar { width: 28px; height: 28px; flex: none; }
.rail-account-text { display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; line-height: 1.25; }
.rail-account-name { font-size: 12px; font-weight: 500; color: var(--p-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rail-account-mail { font-size: 11px; color: var(--p-text-muted-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rail-account-caret { width: 16px; height: 16px; flex: none; color: var(--p-text-muted-color); }
.rail-connected { display: flex; align-items: center; gap: 8px; padding: 0 calc(var(--rail-pad) + 14px); height: 32px; font-size: 11px; color: var(--p-text-muted-color); }

/* The tooltip of the collapsed menu appears at once beside the row and holds the
   row's action when it has one. A fixed box with no offsets keeps the row's
   vertical place and escapes the scrolling list. */
.rail-peek { display: none; }
.rail--collapsed .rail-peek {
  position: fixed; left: calc(var(--rail-width) - 1px); z-index: 60;
  display: flex; align-items: center; gap: 6px;
  height: var(--rail-row); padding: 0 8px 0 14px;
  border: 1px solid var(--p-content-border-color); border-radius: var(--kx-radius-8);
  background: var(--p-content-background); color: var(--p-text-color);
  box-shadow: var(--p-popover-shadow);
  white-space: nowrap; opacity: 0; pointer-events: none;
}
.rail--collapsed .rail-item--account .rail-peek { height: 44px; }
.rail--collapsed .rail-item:hover > .rail-peek,
.rail--collapsed .rail-item:focus-within > .rail-peek { opacity: 1; pointer-events: auto; }
.rail--collapsed .rail-peek-label { font-size: 13px; }
.rail--collapsed .rail-peek--action { padding-left: 14px; }
.rail:not(.rail--collapsed) .rail-peek--action {
  position: absolute; right: calc(var(--rail-pad) + 6px); top: 4px; display: flex;
}
.rail:not(.rail--collapsed) .rail-peek-label { display: none; }

/* Navigation text is functional copy at 13px, so both inactive and branded
   active states use contrast-safe foregrounds derived from the host theme. */
.app-nav-item {
  color: color-mix(in srgb, var(--p-text-muted-color) 55%, var(--p-text-color));
}
/* Nav rows read as links: no border at rest, only a background on hover and
   while active. Nothing to highlight, so the ring is an offset outline and no
   halo - the borderless half of the focus contract. Owned here rather than in
   the theme because only this component knows it draws no border. Values come
   from --p-focus-ring-*; see the facade README. */
.app-nav-item:focus-visible {
  outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
  outline-offset: var(--p-focus-ring-offset);
  box-shadow: none;
}
.app-nav-item:hover {
  color: var(--p-text-color);
  background: var(--kx-surface-2);
}
.app-nav-item.is-active {
  color: var(--ac-fg);
  background: var(--kx-wash-primary);
  font-weight: 500;
}
.profile-avatar {
  color: var(--ac-fg);
  background: var(--kx-wash-primary);
}

/* The "+" of the Chat entry: a small button at the right end of the row. */
.nav-plus {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: var(--kx-radius-8);
  color: color-mix(in srgb, var(--p-text-muted-color) 55%, var(--p-text-color));
}
.nav-plus:hover { color: var(--p-text-color); background: var(--kx-surface-2); }
.nav-plus:focus-visible {
  outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
  outline-offset: var(--p-focus-ring-offset);
}
.nav-plus-inline { margin-left: 2px; }

/* Popup placement, focus and dismissal are owned by PrimeVue Menu. */
.h-cat-caret { width: 14px; height: 14px; opacity: .65; transition: transform .15s; }
.h-cat-caret-open { transform: rotate(180deg); }
.app-nav-menu-item.is-active { background: var(--kx-wash-primary); color: var(--ac-fg); font-weight: 600; }

/* Nav typography stays on the body face (Inter); these only unify the scale —
   items at 13px, category section headers as the smaller uppercase group label —
   so nav items and categories read as one set across both layouts. */
.nav-label { font-size: 13px; }
.nav-cat-head {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .07em;
}

/* Nav badges: a live count or presence dot bound to component meta. Tone-tinted
   background + readable foreground come from the tone tokens via :style; the shared
   badge radius keeps them consistent with every other pill (no ad-hoc shapes). */
.nav-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 18px; height: 18px; padding: 0 5px;
  border-radius: var(--kx-radius-tag);
  font-size: 11px; font-weight: 600; line-height: 1;
}
.nav-dot { width: 8px; height: 8px; border-radius: 999px; }
/* Collapsed-rail dot: overlays the top-right of the surface icon. */
.nav-dot-rail { position: absolute; top: -2px; right: -2px; box-shadow: 0 0 0 2px var(--p-content-background); }
</style>
