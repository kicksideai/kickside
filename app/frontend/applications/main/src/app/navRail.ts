// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, onBeforeUnmount, ref } from 'vue'

export const RAIL_COLLAPSED_KEY = 'kickside.sidebar.collapsed'
export const RAIL_CATEGORIES_KEY = 'kickside.sidebar.categories'
export const RAIL_USER_KEY = 'kickside.sidebar.user'
export const DRAWER_QUERY = '(max-width: 767px)'
export const RAIL_MOTION_MS = 180

type Store = Pick<Storage, 'getItem' | 'setItem'>

function browserStore(): Store | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function read(store: Store | null, key: string): string | null {
  try {
    return store?.getItem(key) ?? null
  } catch {
    return null
  }
}

function write(store: Store | null, key: string, value: string) {
  try {
    store?.setItem(key, value)
  } catch {
    // Persistence is unavailable; the choice lasts for this page only.
  }
}

// A preference belongs to the person who set it. The key of the person who used
// this browser last is known before the first paint; the account request
// confirms it afterwards.
function personKey(base: string, person: string | null): string {
  return person ? `${base}:${person}` : base
}

export function readCollapsed(store: Store | null, person: string | null): boolean {
  const own = read(store, personKey(RAIL_COLLAPSED_KEY, person))
  return (own ?? read(store, RAIL_COLLAPSED_KEY)) === '1'
}

export function readCategories(store: Store | null, person: string | null): Set<string> {
  const raw = read(store, personKey(RAIL_CATEGORIES_KEY, person))
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed.filter((key): key is string => typeof key === 'string') : [])
  } catch {
    return new Set()
  }
}

export function useNavRail(store: Store | null = browserStore()) {
  const person = ref<string | null>(read(store, RAIL_USER_KEY))
  const collapsed = ref(readCollapsed(store, person.value))
  const collapsedCategories = ref(readCategories(store, person.value))
  const animating = ref(false)
  let motionTimer: ReturnType<typeof setTimeout> | undefined

  // Below the drawer breakpoint the menu is a drawer that always shows labels;
  // collapsing is a preference for the docked menu only.
  const drawerQuery = typeof window.matchMedia === 'function' ? window.matchMedia(DRAWER_QUERY) : null
  const drawer = ref(!!drawerQuery?.matches)
  const onDrawerChange = (event: MediaQueryListEvent) => { drawer.value = event.matches }
  drawerQuery?.addEventListener('change', onDrawerChange)
  onBeforeUnmount(() => {
    drawerQuery?.removeEventListener('change', onDrawerChange)
    clearTimeout(motionTimer)
  })

  const railCollapsed = computed(() => collapsed.value && !drawer.value)

  function setCollapsed(value: boolean) {
    if (collapsed.value === value) return
    animating.value = true
    clearTimeout(motionTimer)
    motionTimer = setTimeout(() => { animating.value = false }, RAIL_MOTION_MS + 40)
    collapsed.value = value
    write(store, personKey(RAIL_COLLAPSED_KEY, person.value), value ? '1' : '0')
  }

  function toggleCategory(key: string) {
    const next = new Set(collapsedCategories.value)
    if (!next.delete(key)) next.add(key)
    collapsedCategories.value = next
    write(store, personKey(RAIL_CATEGORIES_KEY, person.value), JSON.stringify([...next]))
  }

  // The account request names the person. A person who has no saved choice yet
  // keeps what is on screen and the choice is saved under their name.
  function bindPerson(id: string) {
    if (!id || id === person.value) return
    person.value = id
    write(store, RAIL_USER_KEY, id)
    const savedRail = read(store, personKey(RAIL_COLLAPSED_KEY, id))
    if (savedRail === null) write(store, personKey(RAIL_COLLAPSED_KEY, id), collapsed.value ? '1' : '0')
    else collapsed.value = savedRail === '1'
    const savedCategories = read(store, personKey(RAIL_CATEGORIES_KEY, id))
    if (savedCategories === null) write(store, personKey(RAIL_CATEGORIES_KEY, id), JSON.stringify([...collapsedCategories.value]))
    else collapsedCategories.value = readCategories(store, id)
  }

  return {
    collapsed,
    railCollapsed,
    drawer,
    animating,
    collapsedCategories,
    setCollapsed,
    toggle: () => setCollapsed(!collapsed.value),
    toggleCategory,
    bindPerson,
  }
}
