<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { SetupConfig } from '../config.ts'
import SetupShell, { type ShellStep } from '../components/SetupShell.vue'
import SoloView from '../components/SoloView.vue'
import AccountStep from './AccountStep.vue'
import PasswordStep from './PasswordStep.vue'
import { usersSession, type UsersSession } from './session.ts'
import { sequence, STEPS } from '../wizard/steps.ts'

// The setup page before the workspace opens: it creates the owner on a fresh
// local instance, or lets a hosted owner set a password. A signed-in owner
// continues in the workspace's setup wizard.
type View = 'loading' | 'account' | 'accountReady' | 'password' | 'exposed' | 'signin' | 'error'

// Users' bootstrap read: whether the instance is set up, whether this browser
// may create the administrator here, and the origin where setup continues.
interface Bootstrap { state: 'pending' | 'sealed'; local_setup: boolean; setup_origin?: string }

const props = defineProps<{ config: SetupConfig }>()
const view = ref<View>('loading')
const email = ref('')
const loadError = ref('')
// Loaded by boot before any view that signs in or out renders.
let session: UsersSession
let bootstrap: Bootstrap

const lead = computed(() => view.value === 'password' ? 'password' as const : 'account' as const)
const steps = computed<ShellStep[]>(() => sequence(lead.value).map((id, index) => ({
  id, label: STEPS[id].label, state: index === 0 ? 'current' : 'upcoming', reachable: false,
})))

function continueSetup() {
  window.location.replace(props.config.wizardPath)
}

function signedOut() {
  session.clearToken()
  if (bootstrap.state === 'sealed') view.value = 'signin'
  else view.value = bootstrap.local_setup ? 'account' : 'exposed'
}

async function readBootstrap(): Promise<Bootstrap> {
  const response = await fetch('/api/public/user/bootstrap', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(String(response.status))
  return await response.json() as Bootstrap
}

async function boot() {
  view.value = 'loading'
  try {
    bootstrap = await readBootstrap()
    // The application's session lives at its configured origin.
    if (bootstrap.setup_origin) {
      window.location.replace(bootstrap.setup_origin + window.location.pathname)
      return
    }
    session = await usersSession()
    const token = session.readToken()
    if (!token) return signedOut()
    const response = await fetch('/api/v1/user/me', { headers: { Accept: 'application/json', Authorization: `Bearer ${token}` } })
    if (response.status === 401) return signedOut()
    if (!response.ok) throw new Error(String(response.status))
    const me = await response.json() as { user?: { email?: string; current_password_required?: boolean } }
    if (me.user?.current_password_required === false) {
      email.value = me.user.email || ''
      view.value = 'password'
      return
    }
    continueSetup()
  } catch {
    loadError.value = 'Setup could not load. Check the connection and try again.'
    view.value = 'error'
  }
}

function accountCreated(token: string) {
  session.storeToken(token)
  continueSetup()
}

onMounted(boot)
</script>

<template>
  <div v-if="view === 'loading'" class="fr-solo-main fr-fill">
    <div class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading setup</div>
  </div>

  <SoloView v-else-if="view === 'exposed'" title="Set up KickSide from its own machine" lead="This instance is reachable from other machines, so the account form is not offered here.">
    <p class="fr-hint">Restart it with the same data, a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup in a browser on the host, create the administrator, then restore the original network settings.</p>
  </SoloView>

  <SoloView v-else-if="view === 'accountReady'" title="Your account is ready" lead="Sign in with the email and password you just set to continue setting up the workspace.">
    <template #actions><a class="kx-btn kx-btn-primary lg" href="/login">Sign in</a></template>
  </SoloView>
  <SoloView v-else-if="view === 'signin'" title="This workspace is set up" lead="Sign in to open it. The owner continues any unfinished setup from the workspace.">
    <template #actions><a class="kx-btn kx-btn-primary lg" href="/login">Sign in</a></template>
  </SoloView>

  <SoloView v-else-if="view === 'error'" title="Setup could not load" :lead="loadError">
    <template #actions><button type="button" class="kx-btn kx-btn-primary lg" @click="boot">Try again</button></template>
  </SoloView>

  <SetupShell
    v-else
    :steps="steps"
    workspace-name=""
    logo-url=""
    :subtitle="email || 'Workspace setup'"
    :finish-later="false"
  >
    <AccountStep
      v-if="view === 'account'"
      :count="`Step 1 of ${steps.length}`"
      @created="accountCreated"
      @created-sign-in="view = 'accountReady'"
      @sealed="view = 'signin'"
      @exposed="view = 'exposed'"
    />
    <PasswordStep
      v-else
      :email="email"
      :count="`Step 1 of ${steps.length}`"
      @done="continueSetup"
      @signed-out="signedOut"
    />
  </SetupShell>
</template>
