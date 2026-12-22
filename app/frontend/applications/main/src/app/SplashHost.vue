<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Icon } from '@iconify/vue'
import { useWippy } from '../composables/useWippy'
import { isComponentTag, type SplashInfo } from '../composables/useSurfaces'
import SplashWizardRail from './SplashWizardRail.vue'
import type { SplashOutcome } from './splashTypes'
import { cycleDialogTab } from './dialogFocus'

const props = defineProps<{ splash: SplashInfo; dismissError?: string; dismissing?: boolean; aside?: boolean }>()
const emit = defineEmits<{ (e: 'done'): void; (e: 'dismiss'): void; (e: 'withdraw'): void; (e: 'navigate', detail: {path: string; startToken?: string}): void }>()

const wippy = useWippy()
const isDialog = computed(() => props.splash.presentation === 'dialog')
const dialogEl = ref<HTMLDialogElement | null>(null)
function dismissDialog() {
  if (!isDialog.value || props.dismissing) return
  if (unavailable.value) emit('withdraw')
  else emit('dismiss')
}
function handleDialogKeydown(event: KeyboardEvent) {
  if (!isDialog.value) return
  if (event.key === 'Escape') {
    if (event.composedPath().some(node => node instanceof Element && node.getAttribute('aria-expanded') === 'true')) event.preventDefault()
    return
  }
  cycleDialogTab(event)
}
const steps = computed(() => props.splash.steps ?? [])
const idx = ref(0)
const step = computed(() => steps.value[idx.value] ?? null)
const isLast = computed(() => idx.value >= steps.value.length - 1)
const hostEl = ref<HTMLElement | null>(null)
let mountedEl: HTMLElement | null = null
let mountAttempt = 0
const componentLoading = ref(false)
const componentLoadError = ref('')
// The mounted step reports that this person cannot use it: closing it withdraws
// the splash for now and leaves it unseen.
const unavailable = ref(false)

const stepOutcomes = ref<Record<string, SplashOutcome>>({})

const brand = computed(() => props.splash.title || 'Welcome')
// A component step without a declared title owns its heading; the host then
// renders none and labels the modal with the splash title.
const componentHeading = computed(() => !!step.value?.component_tag && !step.value?.title)
function back() { if (idx.value > 0) idx.value-- }

function recordOutcome(status: SplashOutcome['status'], detail?: Record<string, unknown>) {
  const id = step.value?.id
  if (!id) return
  stepOutcomes.value = { ...stepOutcomes.value, [id]: { status, ...(detail ? { detail } : {}) } }
}

function advance() {
  if (isLast.value) emit('done')
  else idx.value++
}

function next() {
  recordOutcome('completed')
  advance()
}

function skipStep() {
  recordOutcome('skipped')
  advance()
}

type ComponentDoneDetail = {
  status?: 'completed' | 'skipped'
  [key: string]: unknown
}
function componentStepDone(event: Event) {
  if (unavailable.value) { emit('withdraw'); return }
  const detail = (event as CustomEvent<ComponentDoneDetail>).detail || {}
  recordOutcome(detail.status === 'skipped' ? 'skipped' : 'completed', detail)
  advance()
}

// Mount the current step's own web component, if it declares one.
async function mountStep() {
  const attempt = ++mountAttempt
  if (mountedEl) { mountedEl.remove(); mountedEl = null }
  componentLoading.value = false
  componentLoadError.value = ''
  unavailable.value = false
  // A component can synchronously emit `done`, replacing this keyed content
  // node with the next component step. Even a post-flush watcher may observe
  // the old template ref during that nested update, so wait for Vue to bind the
  // new host before deciding the step has nowhere to mount.
  await nextTick()
  if (attempt !== mountAttempt) return
  const tag = step.value?.component_tag
  if (!tag || !isComponentTag(tag) || !hostEl.value) return
  componentLoading.value = true
  try {
    await wippy.loadByTagName(tag)
    // The user may have changed steps while the bundle was loading. Never mount
    // a stale component into the new step's host.
    if (attempt !== mountAttempt || tag !== step.value?.component_tag || !hostEl.value) return
    const el = document.createElement(tag)
    el.style.display = 'block'
    el.setAttribute('splash-id', props.splash.id)
    el.setAttribute('step-id', step.value?.id || '')
    el.addEventListener('done', componentStepDone)
    el.addEventListener('unavailable', () => { unavailable.value = true })
    el.addEventListener('navigate', (event: Event) => {
      const detail = (event as CustomEvent).detail
      if (!detail || typeof detail.path !== 'string' || !detail.path.startsWith('/')) return
      emit('navigate', detail)
    })
    el.addEventListener('back', () => back())
    hostEl.value.replaceChildren(el)
    mountedEl = el
  } catch {
    if (attempt === mountAttempt) {
      hostEl.value?.replaceChildren()
      componentLoadError.value = 'Setup choices could not be loaded. Retry, or go back and try again.'
    }
  } finally {
    if (attempt === mountAttempt) componentLoading.value = false
  }
}

// sp-content is keyed by step id, so Vue replaces the host node on navigation.
// Mount only after that DOM update; a pre-flush watch mounts into the outgoing
// node and Vue immediately discards the component, leaving a blank step.
watch(idx, () => { void mountStep() }, { flush: 'post' })
// The splash steps aside while KickSide does not answer: nothing in it can be done then.
// The mounted step keeps what the person entered.
watch(() => props.aside, aside => {
  if (!isDialog.value) return
  if (aside) dialogEl.value!.close()
  else dialogEl.value!.showModal()
})
onMounted(async () => {
  if (isDialog.value && !props.aside) dialogEl.value!.showModal()
  if (steps.value.length) await mountStep()
})
onBeforeUnmount(() => {
  mountAttempt++
  if (mountedEl) mountedEl.remove()
})

function goTo(i: number) {
  // Only allow jumping back to a completed step; forward stays gated by the flow.
  if (i < idx.value) idx.value = i
}
</script>

<template>
  <component :is="isDialog ? 'dialog' : 'div'" ref="dialogEl" v-show="isDialog || !aside"
    :class="isDialog ? 'sp-dialog' : 'sp-screen'" role="dialog" aria-modal="true"
    :aria-labelledby="componentHeading ? undefined : 'sp-title'" :aria-label="componentHeading ? brand : undefined"
    @cancel.prevent="dismissDialog" @keydown.capture="handleDialogKeydown">
    <button v-if="isDialog" type="button" class="sp-close" aria-label="Close onboarding"
      :disabled="dismissing" autofocus @click="dismissDialog">
      <Icon icon="tabler:x" :width="20" :height="20" aria-hidden="true" />
    </button>
    <SplashWizardRail
      v-if="!isDialog"
      :brand="brand"
      :steps="steps"
      :index="idx"
      :outcomes="stepOutcomes"
      @go-to="goTo"
    />

    <!-- Right panel: the active step -->
    <main class="sp-main">
      <div class="sp-content au" :key="step?.id || idx">
        <div v-if="!isDialog" class="sp-eyebrow">Step {{ idx + 1 }} of {{ steps.length }}</div>
        <template v-if="!componentHeading">
          <h1 id="sp-title" class="sp-h">{{ step?.title || brand }}</h1>
          <p v-if="step?.subtitle" class="sp-sub">{{ step.subtitle }}</p>
        </template>

        <!-- A step's own web component, when declared. -->
        <div v-show="step?.component_tag" ref="hostEl" class="sp-step-host" :class="componentHeading && 'sp-step-host-lead'" />
        <div v-if="componentLoading" class="sp-component-state" role="status">Loading setup choices…</div>
        <div v-else-if="componentLoadError" class="sp-component-state sp-component-error" role="alert">
          <span>{{ componentLoadError }}</span>
          <div class="sp-component-actions">
            <button v-if="idx > 0" type="button" class="sp-btn sp-g" @click="back">‹ Back</button>
            <button type="button" class="sp-btn sp-p" @click="mountStep">Retry</button>
          </div>
        </div>

        <p v-if="dismissError" class="sp-err sp-save-err" role="alert">
          {{ dismissError }}
        </p>

        <!-- Footer: declarative steps only; component steps own their controls. -->
        <div v-if="!step?.component_tag" class="sp-row">
          <button v-if="idx > 0" class="sp-btn sp-g" @click="back">‹ Back</button>
          <span v-else />
          <div class="sp-row-r">
            <button v-if="step?.optional && !isLast" class="sp-btn sp-g" @click="skipStep">Skip for now</button>
            <button class="sp-btn sp-p" :disabled="dismissing" @click="next">
              {{ dismissing && isLast ? 'Saving…' : isLast ? 'Done' : 'Continue ›' }}
            </button>
          </div>
        </div>
      </div>
    </main>
  </component>
</template>

<style scoped src="./SplashHost.css"></style>
