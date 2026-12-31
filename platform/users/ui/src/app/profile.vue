<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useProps } from '@wippy-fe/webcomponent-vue'
import ProfilePage from './ProfilePage.vue'
import ProfilePopup from './ProfilePopup.vue'
import type { ProfileProps } from './useProfile.ts'

// kickside-profile — the person's own details. A host that gives it an address
// shows it as a page; without one it opens as a popup.
const inPage = !!useProps<ProfileProps>().value.basePath
</script>

<template>
  <ProfilePage v-if="inPage" />
  <ProfilePopup v-else />
</template>
