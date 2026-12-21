<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { inject } from 'vue'
import { Icon } from '@iconify/vue'
import { SHELL_BAR_KEY } from './shellBar'

// The narrow-screen top bar: the layout reserves its row, so the buttons never
// lie over the page below.
const bar = inject(SHELL_BAR_KEY)
if (!bar) throw new Error('ShellBar renders inside the shell, which provides its actions')
</script>

<template>
  <div class="shell-bar">
    <button type="button" class="shell-bar-btn" aria-label="Open navigation" title="Open navigation" @click="bar.openNavigation">
      <Icon icon="tabler:menu-2" aria-hidden="true" />
    </button>
    <button v-if="bar.sessionsRoute.value" type="button" class="shell-bar-btn" aria-label="Open sessions" title="Open sessions" @click="bar.openSessions">
      <Icon icon="tabler:messages" aria-hidden="true" />
    </button>
    <h1 v-if="bar.title.value" class="shell-bar-title" :title="bar.title.value">{{ bar.title.value }}</h1>
  </div>
</template>

<style scoped>
.shell-bar {
  display: flex;
  align-items: center;
  gap: .25rem;
  width: 100%;
  height: 100%;
  padding-inline: .5rem;
  border-bottom: 1px solid var(--p-content-border-color);
  background: var(--p-content-background);
}
.shell-bar-btn {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  border-radius: var(--kx-radius-8);
  background: transparent;
  color: var(--p-text-color);
  cursor: pointer;
}
.shell-bar-title {
  margin: 0;
  flex: 1 1 auto;
  min-width: 0;
  padding-inline: .25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 15px;
  font-weight: 700;
  color: var(--p-text-color);
}
.shell-bar-btn:hover { background: var(--kx-surface-2); }
.shell-bar-btn:focus-visible {
  outline: var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);
  outline-offset: var(--p-focus-ring-offset);
}
.shell-bar-btn svg { width: 20px; height: 20px; }
</style>
