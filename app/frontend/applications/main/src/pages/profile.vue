<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, inject } from 'vue'
import TabbedPage from '../app/TabbedPage.vue'
import { PROFILE_PATH, PROFILE_TITLE, SHELL_ACCOUNT_KEY } from '../app/shellAccount'

// The person's own page. Its tabs are the ui.account_item entries with a tab_tag,
// so a module adds, removes or reorders a tab in the registry.
const account = inject(SHELL_ACCOUNT_KEY)
if (!account) throw new Error('Profile renders inside the shell, which provides the account')
const { tabs, loadError, refresh } = account
const unavailable = 'This section is unavailable.'
const error = computed(() => loadError.value || (tabs.value?.length === 0 ? unavailable : ''))
</script>

<template>
  <!-- A tab that changes the person's details sends `updated`. -->
  <TabbedPage
    :title="PROFILE_TITLE"
    subtitle="Your details and account."
    icon="tabler:user"
    :base-path="PROFILE_PATH"
    :tabs="tabs"
    tabs-label="Profile sections"
    :load-error="error"
    :unavailable="unavailable"
    discard-message="Leaving this page will discard your changes."
    @updated="refresh"
  />
</template>
