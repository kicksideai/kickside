<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import ToggleSwitch from 'primevue/toggleswitch'
import type { OnboardingProfile, OnboardingProfileAddon } from '../onboardingProfiles.ts'
import {
  addonGate, addonOn, chosenOption, isInstalled, offerState,
  type InstalledState, type ModelCapabilities, type OnboardingSelection,
} from '../onboardingSelection.ts'

const props = defineProps<{
  profile: OnboardingProfile
  selection: OnboardingSelection
  installed: InstalledState
  capabilities: ModelCapabilities
  disabled: boolean
}>()
const emit = defineEmits<{
  toggle: []
  addon: [component: string]
  choose: [group: string, component: string | null]
}>()

const state = computed(() => offerState(props.profile, props.selection, props.installed))
const open = computed(() => props.selection.offers.includes(props.profile.id))
const hasOptions = computed(() => props.profile.addons.length > 0 || props.profile.chooseOne.length > 0)
const stateLabel = computed(() => ({ selected: 'Selected', installed: 'Installed', add: 'Add' })[state.value])
const stateIcon = computed(() => ({
  selected: 'tabler:circle-check-filled',
  installed: 'tabler:circle-check',
  add: 'tabler:circle-plus',
})[state.value])
const optionsHint = computed(() => [
  ...props.profile.addons.map(addon => addon.title || addon.component),
  ...props.profile.chooseOne.map(group => group.title),
].join(' · '))
const bodyId = computed(() => `obm-offer-${props.profile.id}`)

// The reason an add-on cannot be switched on, or an empty string.
function gateText(addon: OnboardingProfileAddon): string {
  const gate = addonGate(addon, props.capabilities)
  if (gate.available) return ''
  if (gate.reason === 'checking') return `Checking for a ${gate.capability} model`
  if (gate.reason === 'unchecked') return `Could not check for a ${gate.capability} model`
  return `Needs a ${gate.capability} model`
}
</script>

<template>
  <li class="obm-offer" :class="[`is-${state}`, { 'is-open': open }]">
    <button
      type="button"
      class="obm-offer-head"
      :aria-pressed="open"
      :aria-controls="hasOptions && open ? bodyId : undefined"
      :disabled="disabled"
      @click="emit('toggle')"
    >
      <span class="obm-offer-icon"><Icon :icon="profile.icon" aria-hidden="true" /></span>
      <span class="obm-offer-copy">
        <span class="obm-offer-title">{{ profile.title }}</span>
        <span class="obm-offer-promise">{{ profile.description }}</span>
        <span v-if="hasOptions && !open" class="obm-offer-hint">Optional: {{ optionsHint }}</span>
      </span>
      <span class="obm-offer-state">
        <Icon :icon="stateIcon" aria-hidden="true" />
        {{ stateLabel }}
      </span>
    </button>

    <div v-if="hasOptions && open" :id="bodyId" class="obm-offer-body">
      <ul v-if="profile.addons.length" class="obm-addons" :aria-label="`${profile.title} add-ons`">
        <li v-for="addon in profile.addons" :key="addon.component" class="obm-addon">
          <template v-if="isInstalled(installed, addon.component)">
            <span class="obm-addon-copy">
              <span class="obm-addon-title">{{ addon.title || addon.component }}</span>
              <span v-if="addon.description" class="obm-addon-desc">{{ addon.description }}</span>
            </span>
            <span class="obm-tag is-installed kx-tag-sm">Installed</span>
          </template>
          <template v-else>
            <label class="obm-addon-copy" :for="`${bodyId}-${addon.component}`">
              <span class="obm-addon-title">{{ addon.title || addon.component }}</span>
              <span v-if="addon.description" class="obm-addon-desc">{{ addon.description }}</span>
              <span v-if="gateText(addon)" :id="`${bodyId}-${addon.component}-gate`" class="obm-tag is-gated kx-tag-sm">
                <Icon icon="tabler:eye-off" aria-hidden="true" />
                {{ gateText(addon) }}
              </span>
            </label>
            <ToggleSwitch
              :input-id="`${bodyId}-${addon.component}`"
              :model-value="addonOn(selection, profile.id, addon.component) && !gateText(addon)"
              :disabled="disabled || !!gateText(addon)"
              :aria-describedby="gateText(addon) ? `${bodyId}-${addon.component}-gate` : undefined"
              @update:model-value="emit('addon', addon.component)"
            />
          </template>
        </li>
      </ul>

      <fieldset v-for="group in profile.chooseOne" :key="group.id" class="obm-choice">
        <legend>
          <span class="obm-choice-title">{{ group.title }}</span>
          <span v-if="group.description" class="obm-choice-desc">{{ group.description }}</span>
        </legend>
        <div class="obm-choice-options">
          <label v-for="option in group.options" :key="option.component" class="obm-choice-option">
            <input
              type="radio"
              :name="`${bodyId}-${group.id}`"
              :value="option.component.toLowerCase()"
              :checked="chosenOption(selection, profile.id, group.id) === option.component.toLowerCase()"
              :disabled="disabled"
              @change="emit('choose', group.id, option.component)"
            >
            <span>
              {{ option.title || option.component }}
              <small v-if="option.description">{{ option.description }}</small>
            </span>
          </label>
          <label class="obm-choice-option is-later">
            <input
              type="radio"
              :name="`${bodyId}-${group.id}`"
              value=""
              :checked="!chosenOption(selection, profile.id, group.id)"
              :disabled="disabled"
              @change="emit('choose', group.id, null)"
            >
            <span>Choose later</span>
          </label>
        </div>
      </fieldset>
    </div>
  </li>
</template>
