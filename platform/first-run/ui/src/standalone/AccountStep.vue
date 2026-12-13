<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { reactive, ref } from 'vue'
import StepFrame from '../components/StepFrame.vue'

// Creates the owner on a fresh local instance. Users accepts the request only
// from this machine while no administrator exists, and seals the instance in
// the same transaction.
const ACCOUNT_URL = '/api/public/user/setup/account'

const props = defineProps<{ count: string }>()
const emit = defineEmits<{ created: [token: string]; createdSignIn: []; sealed: []; exposed: [] }>()

const form = reactive({ fullName: '', email: '', password: '', confirm: '' })
const error = ref('')
const busy = ref(false)
const formEl = ref<HTMLFormElement | null>(null)

async function submit() {
  error.value = ''
  if (!formEl.value?.reportValidity()) return
  if (form.password !== form.confirm) {
    error.value = 'The passwords do not match.'
    return
  }
  busy.value = true
  try {
    const response = await fetch(ACCOUNT_URL, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: form.fullName.trim(), email: form.email.trim(), password: form.password }),
    })
    const data = await response.json().catch(() => ({})) as { success?: boolean; token?: string; details?: { code?: string } }
    // The account exists and the browser is signed in: the button stays busy
    // while the workspace opens.
    if (response.ok && data.success && data.token) { emit('created', data.token); return }
    busy.value = false
    switch (data.details?.code) {
      // The account exists but no session came with it: the owner signs in.
      case 'account_created': emit('createdSignIn'); return
      case 'setup_closed':
      case 'already_set_up': emit('sealed'); return
      case 'invalid_proof': emit('exposed'); return
    }
    error.value = response.status === 400
      ? 'Enter your name, a valid email and a password of 8 to 128 characters.'
      : 'The account could not be created. Try again.'
  } catch {
    busy.value = false
    error.value = 'KickSide does not answer. Check that it is still running, then try again.'
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Create your administrator account"
    lead="This is a local account, stored only in this installation. It owns the workspace: you sign in with it and can invite your team later."
    :error="error"
    primary="Create account"
    :primary-busy="busy"
    @primary="submit"
  >
    <form ref="formEl" class="fr-form" aria-label="Administrator account" @submit.prevent="submit">
      <div class="fr-field">
        <label for="fr-name">Full name</label>
        <input id="fr-name" v-model="form.fullName" class="fr-input" required maxlength="200" autocomplete="name" placeholder="Your full name">
      </div>
      <div class="fr-field">
        <label for="fr-email">Email</label>
        <input id="fr-email" v-model="form.email" class="fr-input" type="email" required maxlength="255" autocomplete="email" placeholder="you@example.com">
      </div>
      <div class="fr-grid-2">
        <div class="fr-field">
          <label for="fr-password">Password</label>
          <input id="fr-password" v-model="form.password" class="fr-input" type="password" required minlength="8" maxlength="128" autocomplete="new-password" placeholder="At least 8 characters">
        </div>
        <div class="fr-field">
          <label for="fr-confirm">Confirm password</label>
          <input id="fr-confirm" v-model="form.confirm" class="fr-input" type="password" required minlength="8" maxlength="128" autocomplete="new-password" :aria-invalid="!!form.confirm && form.confirm !== form.password" placeholder="Repeat the password">
        </div>
      </div>
      <button type="submit" hidden />
    </form>
  </StepFrame>
</template>
