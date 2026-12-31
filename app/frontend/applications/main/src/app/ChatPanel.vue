<script lang="ts">
import { shallowRef } from 'vue'

const emptyStateTag = 'kickside-chat-empty-state'
// Shared by every panel, so a screen that never loads keeps no panel alive.
const emptyStateLoaded = shallowRef(false)
void customElements.whenDefined(emptyStateTag).then(() => { emptyStateLoaded.value = true })
</script>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { bindChatDraftComposer, type ChatDrafts } from '@widgets/chatDraftComposer'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ChatEmptyState from './ChatEmptyState.vue'
import { CHAT_APPEARANCE_CSS } from './chatAppearance'
import { bindChatTooltips } from './chatTooltips'
import { waitForCustomElement } from './chatRuntime'

const props = defineProps<{
  sessionId?: string
  startToken?: string
  generation: number
  drafts?: ChatDrafts
}>()

const emit = defineEmits<{
  ready: []
  error: [error: Error]
  sessionStarted: [sessionId: string]
}>()

const host = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement>()
/** Mount-time only: there is no chat to show, so replacing the body is right. */
const failure = ref('')
/**
 * A runtime problem reported by a chat that is still mounted and usable.
 * Kept apart from `failure` because tearing a live conversation down over a
 * recoverable error loses the transcript the reader was in the middle of.
 */
const notice = ref('')
const mounting = ref(true)
let element: HTMLElement | null = null
let attempt = 0
let draftBinding: ReturnType<typeof bindChatDraftComposer> | undefined
let tooltipBinding: ReturnType<typeof bindChatTooltips> | undefined
const initialMessage = ref('')
const blankChat = computed(() => !props.sessionId && !props.startToken)
const configurableEmptyState = ref(false)
/**
 * The configured start screen is still being waited for. The host chat and the
 * inline start both draw their own start controls, which the configured screen
 * replaces, so a blank chat offers none of them until the wait ends.
 */
const emptyStatePending = ref(false)
let emptyState: HTMLElement | undefined

function sessionIdFromEvent(event: Event): string {
  const detail = (event as CustomEvent).detail
  if (typeof detail === 'string') return detail
  if (detail && typeof detail === 'object') {
    const value = (detail as { sessionId?: unknown; session_id?: unknown }).sessionId
      ?? (detail as { session_id?: unknown }).session_id
    return typeof value === 'string' ? value : ''
  }
  return ''
}

function detachChat() {
  draftBinding?.dispose()
  draftBinding = undefined
  tooltipBinding?.dispose()
  tooltipBinding = undefined
  element?.removeEventListener('load', onLoad)
  element?.removeEventListener('error', onError)
  element?.removeEventListener('session-started', onSessionStarted)
  element = null
  emptyState = undefined
  configurableEmptyState.value = false
  emptyStatePending.value = false
}

function detach() {
  detachChat()
}

function onLoad() {
  const root = element?.shadowRoot
  if (root && props.drafts && !draftBinding)
    draftBinding = bindChatDraftComposer(root, () => props.sessionId ?? '', props.drafts)
  if (root && !tooltipBinding)
    tooltipBinding = bindChatTooltips(root)
  mounting.value = false
  failure.value = ''
  notice.value = ''
  emit('ready')
}

function onError(event: Event) {
  // The chat emits `error` for anything that goes wrong while it is running -
  // a start that failed, a send that was rejected - not only for a chat that
  // could not load. Report what actually happened and leave it mounted.
  const detail = (event as CustomEvent<{ message?: unknown }>).detail
  const message = typeof detail?.message === 'string' && detail.message
    ? detail.message
    : 'The chat reported an error.'
  mounting.value = false
  notice.value = message
  emit('error', new Error(message))
  console.error('[kickside-chat] component error', event)
}

function onSessionStarted(event: Event) {
  const id = sessionIdFromEvent(event)
  if (!id) return
  initialMessage.value = ''
  emit('sessionStarted', id)
}

function syncAttributes() {
  element?.setAttribute('initial-message', initialMessage.value)
  element?.setAttribute('session-id', props.sessionId ?? '')
  element?.setAttribute('start-token', props.startToken ?? '')
  // The Sessions list beside this panel owns session choice, so the chat's
  // built-in selector stays off.
  element?.setAttribute('show-selector', 'false')
  // Our own look, handed to the chat rather than reached in and injected. The
  // host appends it last in the shadow cascade, which is where the hand-rolled
  // <style> used to sit, so ordering is unchanged.
  element?.setAttribute('custom-css', CHAT_APPEARANCE_CSS)
  // Ordering of the agent/model row is a layout choice the host exposes
  // generically, so it stays a prop.
  if (!blankChat.value)
    element?.setAttribute('meta-placement', 'before-composer')
  else
    element?.removeAttribute('meta-placement')
  syncEmptyState()
  void nextTick(() => {
    draftBinding?.sync()
    const root = element?.shadowRoot
    if (root && !tooltipBinding) tooltipBinding = bindChatTooltips(root)
    tooltipBinding?.sync()
  })
}

function syncEmptyState() {
  if (!element || !configurableEmptyState.value || !blankChat.value) {
    emptyState?.remove()
    emptyState = undefined
    return
  }
  if (!emptyState) {
    emptyState = document.createElement(emptyStateTag)
    emptyState.setAttribute('slot', 'empty-state')
    emptyState.setAttribute('surface', 'sessions')
    emptyState.style.display = 'block'
    emptyState.style.width = '100%'
    element.append(emptyState)
  }
}

function attachEmptyState(chat: HTMLElement) {
  if (element !== chat) return
  const constructor = customElements.get(emptyStateTag) as (CustomElementConstructor & {
    wippyConfig?: { propsSchema?: { properties?: Record<string, unknown> } }
  }) | undefined
  // The released Sessions module can still supply the older drawer-only element.
  if (!constructor?.wippyConfig?.propsSchema?.properties?.surface) return
  configurableEmptyState.value = true
  syncEmptyState()
}

function attachEmptyStateWhenReady(chat: HTMLElement) {
  emptyStatePending.value = true
  void waitForCustomElement(emptyStateTag, 5000).then(() => attachEmptyState(chat)).catch(() => {
    // The inline start serves the page until the configured screen loads.
  }).finally(() => {
    if (element === chat) emptyStatePending.value = false
  })
}

function createChatElement(): HTMLElement {
  const chat = document.createElement('wippy-chat')
  chat.style.display = 'block'
  chat.style.width = '100%'
  chat.style.height = '100%'
  chat.addEventListener('load', onLoad)
  chat.addEventListener('error', onError)
  chat.addEventListener('session-started', onSessionStarted)
  attachEmptyStateWhenReady(chat)
  return chat
}

function resetBlankChat() {
  if (!host.value) return
  mounting.value = true
  detachChat()
  element = createChatElement()
  syncAttributes()
  host.value.replaceChildren(element)
}

async function mountChat() {
  const currentAttempt = ++attempt
  mounting.value = true
  failure.value = ''
  notice.value = ''
  await nextTick()
  if (currentAttempt !== attempt) return
  detach()
  host.value?.replaceChildren()
  try {
    await waitForCustomElement('wippy-chat', 5000)
    if (currentAttempt !== attempt || !host.value) return
    const chat = createChatElement()
    element = chat
    syncAttributes()
    host.value.replaceChildren(chat)
  }
  catch (cause) {
    if (currentAttempt !== attempt) return
    mounting.value = false
    const error = cause instanceof Error ? cause : new Error(String(cause))
    failure.value = error.message
    emit('error', error)
    console.error('[kickside-chat] unavailable', error)
  }
}

onMounted(mountChat)
watch(
  () => [props.sessionId ?? '', props.startToken ?? '', props.generation] as const,
  ([sessionId, startToken, generation], [previousSessionId, previousStartToken, previousGeneration]) => {
    initialMessage.value = ''
    const repeatedBlankReset = generation !== previousGeneration
      && !sessionId && !startToken && !previousSessionId && !previousStartToken
    if (repeatedBlankReset) resetBlankChat()
    else {
      if (element) attachEmptyState(element)
      syncAttributes()
    }
  },
)
watch(initialMessage, syncAttributes)
// A configured screen that loads late takes the place of the inline start, at the
// next new chat when the person is writing here.
watch(emptyStateLoaded, () => {
  const writing = !!initialMessage.value || panel.value?.contains(document.activeElement)
  if (element && !writing) attachEmptyState(element)
})

onBeforeUnmount(() => { attempt++; detach() })
</script>

<template>
  <section ref="panel" class="chat-panel" aria-label="Chat">
    <div class="chat-panel__body" :class="{
      'chat-panel__body--blank': blankChat && !failure,
      'chat-panel__body--configured': blankChat && !failure && configurableEmptyState,
    }">
      <ChatEmptyState v-if="blankChat && !failure && !configurableEmptyState && !emptyStatePending" v-model="initialMessage" />
      <div v-if="(mounting && !blankChat || blankChat && emptyStatePending) && !failure" class="chat-panel__mounting" role="status">
        <Icon icon="tabler:loader-2" aria-hidden="true" />
        <span>Loading chat…</span>
      </div>
      <div v-if="failure" class="chat-panel__failure" role="alert">
        <strong>Chat unavailable</strong>
        <span>{{ failure }}</span>
        <button type="button" @click="mountChat">Retry</button>
      </div>
      <template v-else>
        <div v-if="notice" class="chat-panel__notice" role="alert">
          <span>{{ notice }}</span>
          <button type="button" aria-label="Dismiss" title="Dismiss" @click="notice = ''">
            <Icon icon="tabler:x" aria-hidden="true" />
          </button>
        </div>
        <div ref="host" class="chat-panel__host" />
      </template>
    </div>
  </section>
</template>

<style scoped>
.chat-panel { display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0; overflow: hidden; background: var(--p-content-background); }
.chat-panel__body { position: relative; flex: 1 1 auto; width: 100%; min-width: 0; min-height: 0; overflow: hidden; }
.chat-panel__body--blank { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; padding: 24px; overflow-y: auto; }
.chat-panel__body--blank .chat-panel__host { width: min(760px, 100%); height: 80px; flex: 0 0 auto; }
.chat-panel__body--configured .chat-panel__host { height: 100%; min-height: min-content; flex: 1 0 auto; }
.chat-panel__host { width: 100%; height: 100%; min-width: 0; min-height: 0; }
.chat-panel__failure { height: 100%; display: grid; place-content: center; gap: .75rem; padding: 1.5rem; text-align: center; color: var(--p-text-muted-color); }
.chat-panel__failure strong { color: var(--p-text-color); }
.chat-panel__failure button { justify-self: center; padding: .5rem .9rem; border-radius: var(--kx-radius-8); background: var(--p-primary-color); color: var(--p-primary-contrast-color); }
.chat-panel__notice {
  position: absolute;
  z-index: 4;
  top: .5rem;
  right: .5rem;
  left: .5rem;
  display: flex;
  align-items: center;
  gap: .5rem;
  padding: .5rem .75rem;
  border: 1px solid var(--p-danger-500);
  border-radius: var(--kx-radius-8);
  background: var(--p-content-background);
  color: var(--p-text-color);
  font-size: .85rem;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--p-text-color) 12%, transparent);
}
.chat-panel__notice span { flex: 1 1 auto; min-width: 0; }
.chat-panel__notice button { flex: 0 0 auto; display: flex; color: var(--p-text-muted-color); }
.chat-panel__notice button:hover { color: var(--p-text-color); }
.chat-panel__mounting { position: absolute; z-index: 3; inset: 0; display: flex; align-items: center; justify-content: center; gap: .6rem; color: var(--p-text-muted-color); background: var(--p-content-background); }
.chat-panel__mounting :deep(svg) { width: 18px; height: 18px; animation: chat-panel-spin 1s linear infinite; }
@keyframes chat-panel-spin { to { transform: rotate(360deg); } }
</style>
