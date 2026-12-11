<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { reactive, ref } from 'vue'
import StepFrame from '../components/StepFrame.vue'
import { usersSession } from './session.ts'

// A hosted owner arrives signed in through the platform's handoff link with a
// generated password and sets their own first.
const props = defineProps<{ email: string; count: string }>()
const emit = defineEmits<{ done: []; signedOut: [] }>()

const form = reactive({ password: '', confirm: '' })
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
    const session = await usersSession()
    const token = session.readToken()
    if (!token) { busy.value = false; emit('signedOut'); return }
    // Users stores the new session; the button stays busy while the workspace opens.
    const result = await session.setInitialPassword({ token, email: props.email, password: form.password })
    if (result.ok) { emit('done'); return }
    busy.value = false
    if (result.signedOut) emit('signedOut')
    else error.value = result.error
  } catch {
    busy.value = false
    error.value = 'KickSide does not answer. Check the connection, then try again.'
  }
}
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Set your password"
    :lead="`You sign in to this workspace as ${props.email}. Choose the password you will use from now on.`"
    :error="error"
    primary="Set password"
    :primary-busy="busy"
    @primary="submit"
  >
    <form ref="formEl" class="fr-form" aria-label="Set your password" @submit.prevent="submit">
      <input type="email" :value="props.email" autocomplete="username" hidden readonly>
      <div class="fr-grid-2">
        <div class="fr-field">
          <label for="fr-new-password">New password</label>
          <input id="fr-new-password" v-model="form.password" class="fr-input" type="password" required minlength="8" maxlength="128" autocomplete="new-password" placeholder="At least 8 characters">
        </div>
        <div class="fr-field">
          <label for="fr-new-confirm">Confirm password</label>
          <input id="fr-new-confirm" v-model="form.confirm" class="fr-input" type="password" required minlength="8" maxlength="128" autocomplete="new-password" placeholder="Repeat the password">
        </div>
      </div>
      <button type="submit" hidden />
    </form>
  </StepFrame>
</template>
