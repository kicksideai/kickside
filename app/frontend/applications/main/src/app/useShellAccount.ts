import { computed, getCurrentInstance, nextTick, onUnmounted, ref } from 'vue'
import type { useApi, useHost, useWippy } from '../composables/useWippy'
import { PROFILE_PATH } from './shellAccount'
import type { TabDef } from './tabbedPage'

const PROFILE_TAG = 'kickside-profile'

export interface AccountItem {
  key: string
  label: string
  icon: string
  component_tag: string
  /** The same entry is a tab of the Profile page. */
  tab?: boolean
}

export function useShellAccount(
  api: ReturnType<typeof useApi>,
  host: ReturnType<typeof useHost>,
  instance: ReturnType<typeof useWippy>,
  navigate: (path: string) => unknown,
  mayLeave: () => Promise<boolean>,
) {
  const currentUser = ref<{ id: string; email: string; full_name: string } | null>(null)
  const popupItems = ref<AccountItem[]>([])
  const accountTabs = ref<TabDef[] | null>(null)
  const accountError = ref('')
  // The Profile page takes over once its Details tab is there. Entries that are its
  // tabs leave the menu; entries that only have a popup stay.
  const hasProfilePage = computed(() => !!accountTabs.value?.some(tab => tab.component_tag === PROFILE_TAG))
  const accountItems = computed(() => hasProfilePage.value
    ? popupItems.value.filter(item => !item.tab)
    : popupItems.value)
  const profileWcOpen = ref(false)
  const profileWcHost = ref<HTMLElement | null>(null)
  let profileEl: HTMLElement | null = null
  let modalSeq = 0

  function handleUpdated() {
    void fetchMe()
  }

  function teardownProfile() {
    if (profileEl) {
      profileEl.removeEventListener('close', closeProfile)
      profileEl.removeEventListener('updated', handleUpdated)
      profileEl.remove()
      profileEl = null
    }
  }
  function closeProfile() {
    modalSeq++
    teardownProfile()
    profileWcOpen.value = false
  }

  async function openComponentModal(tag: string) {
    const seq = ++modalSeq
    teardownProfile()
    profileWcOpen.value = true
    await nextTick()
    if (seq !== modalSeq || !profileWcOpen.value || !profileWcHost.value) return
    try {
      await instance.loadByTagName(tag)
      if (seq !== modalSeq || !profileWcOpen.value || !profileWcHost.value) return
      const element = document.createElement(tag)
      element.addEventListener('close', closeProfile)
      element.addEventListener('updated', handleUpdated)
      profileWcHost.value.replaceChildren(element)
      profileEl = element
    } catch {
      if (seq === modalSeq) closeProfile()
    }
  }

  if (getCurrentInstance()) {
    onUnmounted(() => {
      modalSeq++
      teardownProfile()
    })
  }

  // Before the first answer it is open whether there is a Profile page.
  let firstRead: Promise<void> | undefined
  async function openProfile() {
    await firstRead
    return hasProfilePage.value ? navigate(PROFILE_PATH) : openComponentModal(PROFILE_TAG)
  }

  function loadAccountItems() {
    const read = readAccountItems()
    firstRead ??= read
    return read
  }

  async function readAccountItems() {
    try {
      const { data } = await api.get('/api/v1/account/items')
      if (!data?.success) throw new Error(data?.error)
      if (Array.isArray(data.items)) popupItems.value = data.items as AccountItem[]
      accountTabs.value = Array.isArray(data.tabs) ? data.tabs as TabDef[] : []
      accountError.value = ''
    } catch {
      // The menu keeps its entries, and an open Profile page its tabs.
      if (!accountTabs.value) accountError.value = 'Profile sections could not be loaded.'
    }
  }

  function userInitials(user: { email: string; full_name: string }): string {
    if (user.full_name) {
      return user.full_name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2)
    }
    return user.email.charAt(0).toUpperCase()
  }

  function errorStatus(error: unknown): number | null {
    if (typeof error !== 'object' || error === null || !('response' in error)) return null
    const response = error.response
    if (typeof response !== 'object' || response === null || !('status' in response)) return null
    return typeof response.status === 'number' ? response.status : null
  }

  async function fetchMe() {
    try {
      const { data } = await api.get('/api/v1/user/me')
      if (data.success && data.user) {
        currentUser.value = { id: String(data.user.id ?? ''), email: data.user.email, full_name: data.user.full_name }
      }
    } catch (error: unknown) {
      host.handleError(errorStatus(error) === 401 ? 'auth-expired' : 'other', { message: 'Unable to load the current session' })
    }
  }

  async function logout() {
    if (!await mayLeave()) return
    try {
      await api.post('/api/v1/user/logout')
    } catch (error: unknown) {
      if (errorStatus(error) !== 401) {
        host.toast({
          severity: 'warn',
          summary: 'Sign out',
          detail: 'The session could not be ended on the server. It stays valid until it expires.',
          life: 6000,
        })
      }
    }
    host.logout()
  }

  return {
    currentUser,
    accountItems,
    accountTabs,
    accountError,
    profileWcOpen,
    profileWcHost,
    openComponentModal,
    openProfile,
    closeProfile,
    loadAccountItems,
    userInitials,
    fetchMe,
    logout,
  }
}
