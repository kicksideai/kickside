<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useEvents, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import KxButton from '@kickside/ui-kit/KxButton.vue'
import KxTextInput from '@kickside/ui-kit/KxTextInput.vue'
import SettingsGroup from '@kickside/ui-kit/SettingsGroup.vue'
import { useProfile, type ProfileEvents, type ProfilePart } from './useProfile.ts'

// The page: one card for the details and one for the password, each saved on its own.
const emit = useEvents<ProfileEvents>()
const {
  me, loading, loadError, saving, saveError, form, roleLabel, statusLabel, memberSince,
  nameChanged, passwordTyped, load, save,
} = useProfile()

const id = useId()
const savedPart = ref<ProfilePart>('details')
const errorOf = (part: ProfilePart) => (savedPart.value === part ? saveError.value : '')
const passwordReady = computed(() =>
  !!form.value.password && !!form.value.confirm && (!me.value?.current_password_required || !!form.value.current))
const passwordFields = computed(() => [
  ...(me.value?.current_password_required ? [{ key: 'current' as const, label: 'Current password', autocomplete: 'current-password' }] : []),
  { key: 'password' as const, label: 'New password', autocomplete: 'new-password' },
  { key: 'confirm' as const, label: 'Confirm password', autocomplete: 'new-password' },
])

function submit(part: ProfilePart) {
  if (saving.value) return
  savedPart.value = part
  // A password change ends the session, so an unsaved name goes with it.
  void (part === 'password' && nameChanged.value ? save('details', 'password') : save(part))
}
const endsSession = computed(() => saving.value && savedPart.value === 'password')
const nameInvalid = computed(() => !!errorOf('details') || (!!saveError.value && !form.value.full_name.trim()))

// The host asks before it leaves a draft.
const dirty = computed(() => nameChanged.value || passwordTyped.value)
watch(dirty, value => emit('dirty-change', { dirty: value }))

useHostVisibilityRefresh(load)
</script>

<template>
  <div class="kxp-page">
    <div v-if="loading" class="kxp-state"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…</div>
    <div v-else-if="!me" class="kxp-state kxp-state-err" role="alert"><Icon icon="tabler:alert-triangle" aria-hidden="true" /> {{ loadError }}</div>
    <div v-else class="kxp-cards">
      <form novalidate @submit.prevent="submit('details')">
        <SettingsGroup title="Your details">
          <div class="kxp-line">
            <label :for="`${id}-name`">Full name</label>
            <KxTextInput :id="`${id}-name`" v-model="form.full_name" class="kxp-control" autocomplete="name" :readonly="endsSession" :aria-invalid="nameInvalid || undefined" :aria-describedby="`${id}-${savedPart}-error`" />
          </div>
          <div class="kxp-line">
            <span class="kxp-key">Email</span>
            <div class="kxp-value">{{ me.email }}<p class="kxp-hint">Email is managed by an administrator.</p></div>
          </div>
          <div class="kxp-line"><span class="kxp-key">Role</span><span class="kxp-value">{{ roleLabel }}</span></div>
          <div v-if="me.status" class="kxp-line"><span class="kxp-key">Status</span><span class="kxp-value">{{ statusLabel }}</span></div>
          <div v-if="memberSince" class="kxp-line"><span class="kxp-key">Member since</span><span class="kxp-value">{{ memberSince }}</span></div>
          <div class="kxp-actions">
            <p :id="`${id}-details-error`" class="kxp-error" role="alert">{{ errorOf('details') }}</p>
            <KxButton type="submit" :disabled="!nameChanged || saving" :loading="saving && savedPart === 'details'">Save changes</KxButton>
          </div>
        </SettingsGroup>
      </form>

      <form novalidate @submit.prevent="submit('password')">
        <SettingsGroup title="Password">
          <div v-for="field in passwordFields" :key="field.key" class="kxp-line">
            <label :for="`${id}-${field.key}`">{{ field.label }}</label>
            <KxTextInput :id="`${id}-${field.key}`" v-model="form[field.key]" class="kxp-control" type="password" :autocomplete="field.autocomplete" :readonly="endsSession" :aria-describedby="`${id}-password-error`" />
          </div>
          <div class="kxp-actions">
            <p :id="`${id}-password-error`" class="kxp-error" role="alert">{{ errorOf('password') }}</p>
            <KxButton type="submit" :disabled="!passwordReady || saving" :loading="saving && savedPart === 'password'">Change password</KxButton>
          </div>
        </SettingsGroup>
      </form>
    </div>
  </div>
</template>
