<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Icon } from '@iconify/vue'
import Dialog from 'primevue/dialog'
import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import { useProfile, type ProfileEvents, type ProfileProps } from './useProfile.ts'

// The popup: a read-only summary (default) and an edit form (full name + optional
// password). `config.readonly` forces the read-only view (no Edit button). It owns
// its modal chrome and emits `close`.
const props = useProps<ProfileProps>()
const emit = useEvents<ProfileEvents>()
const {
  me, loading, loadError, saving, endsSession, saveError, form, displayName, roleLabel, statusLabel, memberSince,
  resetForm, load, save: saveForm,
} = useProfile()

const forcedReadonly = computed(() => !!(props.value.config || {}).readonly)
const editing = ref(false)
const initials = computed(() => {
  const n = me.value?.full_name?.trim()
  if (n) return n.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2)
  return (me.value?.email || '?').charAt(0).toUpperCase()
})

function startEdit() {
  if (forcedReadonly.value || !me.value) return
  resetForm()
  editing.value = true
}
function cancelEdit() { editing.value = false; saveError.value = '' }
async function save() {
  if (await saveForm('details', 'password')) editing.value = false
}

// The modal shell is PrimeVue's Dialog. Every dismissal ends in `close`, and the host
// removes the element. Escape is handled below so it can cancel an in-progress edit
// instead of closing the whole dialog.
const dialogOpen = ref(true)
function close() { dialogOpen.value = false; emit('close', undefined) }
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  if (editing.value) { cancelEdit() } else { close() }
}

onMounted(() => { load(); window.addEventListener('keydown', onKey) })
onUnmounted(() => { window.removeEventListener('keydown', onKey) })
</script>

<template>
  <Dialog
    :visible="dialogOpen"
    modal
    :header="editing ? 'Edit profile' : 'Profile'"
    :dismissable-mask="true"
    :close-on-escape="false"
    :style="{ width: '460px', maxWidth: 'calc(100vw - 48px)' }"
    aria-label="Profile"
    class="kxp-dialog"
    @update:visible="close"
  >
      <div v-if="loading" class="kxp-state"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…</div>
      <div v-else-if="loadError" class="kxp-state kxp-state-err"><Icon icon="tabler:alert-triangle" aria-hidden="true" /> {{ loadError }}</div>

      <div v-else-if="me" class="kxp-body">
        <!-- Identity header -->
        <div class="kxp-id">
          <span class="kxp-avatar">{{ initials }}</span>
          <div class="kxp-id-text">
            <div class="kxp-name">{{ displayName }}</div>
            <div class="kxp-email">{{ me.email }}</div>
          </div>
          <span class="kxp-role" :class="me.is_admin && 'kxp-role-admin'">{{ roleLabel }}</span>
        </div>

        <!-- Read-only view -->
        <template v-if="!editing">
          <dl class="kxp-fields">
            <div class="kxp-field"><dt>Full name</dt><dd>{{ me.full_name || '—' }}</dd></div>
            <div class="kxp-field"><dt>Email</dt><dd>{{ me.email }}</dd></div>
            <div class="kxp-field"><dt>Role</dt><dd>{{ roleLabel }}</dd></div>
            <div v-if="me.status" class="kxp-field"><dt>Status</dt><dd class="kxp-cap">{{ statusLabel }}</dd></div>
            <div v-if="memberSince" class="kxp-field"><dt>Member since</dt><dd>{{ memberSince }}</dd></div>
          </dl>
          <div class="kxp-foot">
            <button class="kxp-btn kxp-btn-ghost" @click="close">Close</button>
            <button v-if="!forcedReadonly" class="kxp-btn kxp-btn-primary" @click="startEdit">
              <Icon icon="tabler:pencil" aria-hidden="true" /> Edit profile
            </button>
          </div>
        </template>

        <!-- Writable view -->
        <template v-else>
          <div class="kxp-form">
            <label class="kxp-input-group">
              <span class="kxp-label">Full name</span>
              <input v-model="form.full_name" class="kxp-input" :readonly="endsSession" type="text" placeholder="Your name" />
            </label>
            <label class="kxp-input-group">
              <span class="kxp-label">Email</span>
              <input :value="me.email" class="kxp-input" type="email" disabled />
              <span class="kxp-hint">Email is managed by an administrator.</span>
            </label>
            <div class="kxp-divider"><span>Change password</span></div>
            <label v-if="me.current_password_required" class="kxp-input-group">
              <span class="kxp-label">Current password</span>
              <input v-model="form.current" class="kxp-input" :readonly="endsSession" type="password" autocomplete="current-password" placeholder="Required to set a new password" />
            </label>
            <label class="kxp-input-group">
              <span class="kxp-label">New password</span>
              <input v-model="form.password" class="kxp-input" :readonly="endsSession" type="password" autocomplete="new-password" placeholder="Leave blank to keep current" />
            </label>
            <label class="kxp-input-group">
              <span class="kxp-label">Confirm password</span>
              <input v-model="form.confirm" class="kxp-input" :readonly="endsSession" type="password" autocomplete="new-password" placeholder="Re-enter new password" />
            </label>
          </div>
          <div v-if="saveError" class="kxp-err">{{ saveError }}</div>
          <div class="kxp-foot">
            <button class="kxp-btn kxp-btn-ghost" :disabled="saving" @click="cancelEdit">Cancel</button>
            <button class="kxp-btn kxp-btn-primary" :disabled="saving" @click="save">
              <Icon :icon="saving ? 'tabler:loader-2' : 'tabler:check'" :class="saving && 'spin'" aria-hidden="true" /> Save changes
            </button>
          </div>
        </template>
      </div>
  </Dialog>
</template>
