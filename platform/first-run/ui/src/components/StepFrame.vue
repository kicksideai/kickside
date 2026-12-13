<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { nextTick, onActivated, onMounted, ref } from 'vue'
import Alert from './Alert.vue'

// One step: a heading, a short lead, the step's content, an inline error and
// one primary action. Back and Skip appear where the step allows them.
const props = defineProps<{
  title: string
  lead?: string
  count?: string
  error?: string
  primary?: string
  primaryBusy?: boolean
  primaryDisabled?: boolean
  canBack?: boolean
  skipLabel?: string
  busy?: boolean
  // A step whose content brings its own side panel takes the wider measure.
  wide?: boolean
}>()
const emit = defineEmits<{ primary: []; back: []; skip: [] }>()
const heading = ref<HTMLElement | null>(null)
const frame = ref<HTMLElement | null>(null)

// A text field the step asks for.
const FIELD = 'input:not([type="hidden"]):not([type="file"]):not([type="radio"]):not([type="checkbox"]):not([disabled]), textarea:not([disabled])'

// Arriving on a step, the first time or again after Back, puts focus on its
// first text field, so the owner types straight away; a step without one
// focuses its heading, so keyboard and screen reader users start at the top.
function focusStep() {
  void nextTick(() => {
    const field = frame.value?.querySelector<HTMLElement>(FIELD)
    ;(field ?? heading.value)?.focus({ preventScroll: true })
  })
}
onMounted(focusStep)
onActivated(focusStep)
</script>

<template>
  <section ref="frame" class="fr-frame" :class="{ 'is-wide': props.wide }" aria-labelledby="fr-step-title">
    <p v-if="props.count" class="fr-step-count">{{ props.count }}</p>
    <h1 id="fr-step-title" ref="heading" class="fr-title" tabindex="-1">{{ props.title }}</h1>
    <p v-if="props.lead" class="fr-lead">{{ props.lead }}</p>
    <div class="fr-body">
      <slot />
      <Alert v-if="props.error">{{ props.error }}</Alert>
    </div>
    <div v-if="props.primary || props.canBack || props.skipLabel" class="fr-actions">
      <button v-if="props.canBack" type="button" class="kx-btn kx-btn-text" :disabled="props.busy" @click="emit('back')">Back</button>
      <div class="fr-actions-end">
        <button v-if="props.skipLabel" type="button" class="kx-btn kx-btn-ghost" :disabled="props.busy" @click="emit('skip')">{{ props.skipLabel }}</button>
        <button
          v-if="props.primary"
          type="button"
          class="kx-btn kx-btn-primary lg"
          data-primary
          :disabled="props.primaryDisabled || props.primaryBusy || props.busy"
          :aria-busy="props.primaryBusy || undefined"
          @click="emit('primary')"
        >
          <span v-if="props.primaryBusy" class="kx-spin" aria-hidden="true" />
          {{ props.primary }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fr-title:focus { outline: none; }
</style>
