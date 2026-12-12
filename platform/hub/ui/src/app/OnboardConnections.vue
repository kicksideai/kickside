<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { OnboardingProfile, OnboardingProfilePackage } from '../onboardingProfiles.ts'
import { isInstalled, type InstalledState, type OnboardingSelection } from '../onboardingSelection.ts'

const props = defineProps<{
  profiles: OnboardingProfile[]
  selection: OnboardingSelection
  installed: InstalledState
  disabled: boolean
}>()
const emit = defineEmits<{ toggle: [component: string] }>()

interface ConnectionGroup { title: string; icon: string; needsAccount: boolean; apps: OnboardingProfilePackage[] }

// Profiles that share a declared group render as one section.
const groups = computed<ConnectionGroup[]>(() => {
  const out: ConnectionGroup[] = []
  for (const profile of props.profiles) {
    const existing = out.find(group => group.title === profile.group)
    if (existing) {
      existing.apps.push(...profile.packages)
      existing.needsAccount ||= profile.needsAccount
    } else {
      out.push({ title: profile.group, icon: profile.icon, needsAccount: profile.needsAccount, apps: [...profile.packages] })
    }
  }
  return out
})

function picked(component: string): boolean {
  return props.selection.connections.includes(component.toLowerCase())
}
</script>

<template>
  <div class="obm-connections">
    <p class="obm-panel-intro">
      <Icon icon="tabler:plug" aria-hidden="true" />
      <span>Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.</span>
    </p>
    <section v-for="(group, index) in groups" :key="group.title" class="obm-connection-group" :aria-labelledby="`obm-group-${index}`">
      <h3 :id="`obm-group-${index}`"><Icon :icon="group.icon" aria-hidden="true" /> {{ group.title }}</h3>
      <ul class="obm-apps">
        <li v-for="app in group.apps" :key="app.component" class="obm-app">
          <span class="obm-app-copy">
            <span class="obm-app-title">{{ app.title || app.component }}</span>
            <span v-if="app.description" class="obm-app-desc">{{ app.description }}</span>
          </span>
          <span v-if="isInstalled(installed, app.component)" class="obm-tag is-installed kx-tag-sm">Installed</span>
          <template v-else>
            <span v-if="group.needsAccount" class="obm-tag is-account kx-tag-sm">Needs an account</span>
            <button
              type="button"
              class="obm-app-add kx-btn sm"
              :class="picked(app.component) ? 'kx-btn-soft' : 'kx-btn-ghost'"
              :aria-pressed="picked(app.component)"
              :aria-label="`${picked(app.component) ? 'Remove' : 'Add'} ${app.title || app.component}`"
              :disabled="disabled"
              @click="emit('toggle', app.component)"
            >
              <Icon :icon="picked(app.component) ? 'tabler:check' : 'tabler:plus'" aria-hidden="true" />
              {{ picked(app.component) ? 'Added' : 'Add' }}
            </button>
          </template>
        </li>
      </ul>
    </section>
  </div>
</template>
