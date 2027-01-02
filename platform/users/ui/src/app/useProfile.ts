// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, nextTick, ref } from 'vue'
import { api, host } from '@wippy-fe/proxy'
import { useEvents } from '@wippy-fe/webcomponent-vue'
import { errMsg as baseErrMsg } from '@kickside/ui-kit/errMsg'
import { formatDate } from '@widgets/app/datetime'
import { confirmPasswordChange, endSessionAfterPasswordChange } from './sessionEnd.ts'

export interface ProfileProps {
  config?: { readonly?: boolean } | null
  basePath?: string
  route?: string
}

export interface ProfileEvents {
  updated: { full_name?: string }
  'dirty-change': { dirty: boolean }
  close: undefined
  load: undefined
  error: { message: string; error: unknown }
}

interface Me {
  full_name: string
  email: string
  status: string
  created_at: string | null
  is_admin: boolean
  groups: string[]
  current_password_required: boolean
}

export type ProfilePart = 'details' | 'password'

// Account status enum from kickside.users consts; never shown raw.
const STATUS_LABEL: Record<string, string> = {
  active: 'Active',
  inactive: 'Inactive',
  suspended: 'Suspended',
  pending: 'Pending',
}

function errMsg(e: unknown, fallback: string): string {
  if (e && typeof e === 'object') {
    const ax = e as { response?: { data?: { error?: unknown }; status?: number }; message?: string }
    if (ax.response?.status === 401) host.handleError?.('auth-expired', ax as Record<string, unknown>)
  }
  return baseErrMsg(e, fallback)
}

// Reads GET /user/me and writes the editable fields via PUT /user/me, for the page
// and the popup. A password change asks for the current password, except the first
// change of a password that the platform generated (current_password_required).
export function useProfile() {
  const emit = useEvents<ProfileEvents>()
  const me = ref<Me | null>(null)
  const loading = ref(true)
  const loadError = ref('')
  const saving = ref(false)
  const saveError = ref('')
  // While a password change is sent: it ends the session, and with it the form.
  const endsSession = ref(false)
  const form = ref({ full_name: '', current: '', password: '', confirm: '' })

  const displayName = computed(() => me.value?.full_name?.trim() || me.value?.email || 'Your account')
  const roleLabel = computed(() => (me.value?.is_admin ? 'Administrator' : 'Member'))
  const statusLabel = computed(() => {
    const s = me.value?.status || ''
    return STATUS_LABEL[s] ?? s
  })
  const memberSince = computed(() => formatDate(me.value?.created_at, { year: 'numeric', month: 'long', day: 'numeric' }))
  const nameChanged = computed(() => !!me.value && form.value.full_name.trim() !== me.value.full_name.trim())
  const passwordTyped = computed(() => !!(form.value.current || form.value.password || form.value.confirm))

  function resetForm() {
    form.value = { full_name: me.value?.full_name ?? '', current: '', password: '', confirm: '' }
    saveError.value = ''
  }

  // Wrong or missing current password is a form error, not an expired session.
  function passwordError(e: unknown): string {
    const ax = e as { response?: { data?: { error?: unknown } } } | null
    const message = ax?.response?.data?.error
    if (message === 'current password is incorrect') return 'Current password is incorrect.'
    if (message === 'current_password is required to change your password') {
      if (me.value) me.value.current_password_required = true
      return 'Enter your current password.'
    }
    return ''
  }

  async function load() {
    loading.value = !me.value
    loadError.value = ''
    try {
      const { data } = await api.get('/api/v1/user/me')
      if (!data?.success || !data.user) throw new Error(data?.error || 'could not load profile')
      const keepName = nameChanged.value
      me.value = {
        full_name: data.user.full_name || '',
        email: data.user.email || '',
        status: data.user.status || '',
        created_at: data.user.created_at ?? null,
        is_admin: !!data.security?.is_admin,
        groups: Array.isArray(data.security?.groups) ? data.security.groups : [],
        current_password_required: data.user.current_password_required !== false,
      }
      if (!keepName) form.value.full_name = me.value.full_name
      emit('load', undefined)
    } catch (e) {
      loadError.value = errMsg(e, 'could not load profile')
      emit('error', { message: loadError.value, error: e })
    } finally {
      loading.value = false
    }
  }

  /** Saves the given parts of the form. True when it holds nothing typed after that. */
  async function save(...parts: ProfilePart[]): Promise<boolean> {
    if (!me.value) return false
    saveError.value = ''
    const sent = { ...form.value }
    const password = parts.includes('password') ? form.value.password : ''
    const body: Record<string, string> = {}
    if (parts.includes('details')) {
      const name = form.value.full_name.trim()
      if (!name) { saveError.value = 'Name cannot be empty.'; return false }
      if (name !== me.value.full_name) body.full_name = name
    }
    if (password) {
      if (password !== form.value.confirm) { saveError.value = 'Passwords do not match.'; return false }
      if (me.value.current_password_required && !form.value.current) {
        saveError.value = 'Enter your current password.'
        return false
      }
      body.password = password
      if (me.value.current_password_required) body.current_password = form.value.current
    }
    if (!Object.keys(body).length) return true

    if (body.password && !await confirmPasswordChange(!!body.full_name)) return false

    saving.value = true
    endsSession.value = !!body.password
    try {
      const { data } = await api.put('/api/v1/user/me', body)
      if (!data?.success) throw new Error(data?.error || 'save failed')
      if (data.reauthentication_required) {
        // The ended session refuses the account read that `updated` triggers. The host
        // hears that the draft is gone before the sign-out, so it asks nothing.
        resetForm()
        await nextTick()
        endSessionAfterPasswordChange()
        return true
      }
      if (body.full_name) {
        me.value.full_name = body.full_name
        if (form.value.full_name === sent.full_name) form.value.full_name = body.full_name
      }
      emit('updated', { full_name: me.value.full_name })
      host.toast?.({ severity: 'success', summary: 'Profile updated', detail: displayName.value })
      return !nameChanged.value && form.value.password === sent.password
    } catch (e) {
      saveError.value = passwordError(e) || errMsg(e, 'save failed')
      return false
    } finally {
      saving.value = endsSession.value = false
    }
  }

  return {
    me, loading, loadError, saving, endsSession, saveError, form, displayName, roleLabel, statusLabel, memberSince,
    nameChanged, passwordTyped, resetForm, load, save,
  }
}
