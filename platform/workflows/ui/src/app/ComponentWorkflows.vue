<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { useEvents, useProps } from '@wippy-fe/webcomponent-vue'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'

const props = useProps<{ componentInstanceId?: string; 'component-instance-id'?: string }>()
const emit = useEvents<{ navigate: { route: string } }>()
const automationsHost = ref<HTMLElement | null>(null)
const loading = ref(true)
const error = ref('')
let automationsEl: HTMLElement | null = null
let mountSeq = 0

const componentId = computed(() =>
  String(props.value?.componentInstanceId || props.value?.['component-instance-id'] || '').trim(),
)

function onNavigate(event: Event) {
  const detail = (event as CustomEvent<{ route?: string }>).detail
  if (detail?.route) emit('navigate', { route: detail.route })
}

function teardownSurface() {
  if (automationsEl) {
    automationsEl.removeEventListener('navigate', onNavigate)
    automationsEl.remove()
    automationsEl = null
  }
}

async function mountSurface(host: HTMLElement | null, tag: string, attrs: Record<string, string>, seq: number): Promise<HTMLElement | null> {
  if (!host) return null
  await loadByTagName(tag, { timeoutMs: 8000 })
  if (seq !== mountSeq) return null
  const el = document.createElement(tag)
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
  el.addEventListener('navigate', onNavigate)
  el.style.display = 'block'
  host.replaceChildren(el)
  return el
}

async function syncSurface() {
  const seq = ++mountSeq
  const id = componentId.value
  error.value = ''
  if (!id) {
    teardownSurface()
    loading.value = false
    error.value = 'Component is required.'
    return
  }
  loading.value = false
  await nextTick()
  if (seq !== mountSeq) return
  teardownSurface()
  try {
    automationsEl = await mountSurface(automationsHost.value, 'kickside-automation-manager', {
      'component-id': id,
      mode: 'component',
    }, seq)
  } catch {
    if (seq === mountSeq) error.value = 'Workflow controls could not load. Try refreshing this page.'
  }
}

watch(componentId, () => { void syncSurface() })
onMounted(() => { void syncSurface() })
onBeforeUnmount(() => {
  mountSeq++
  teardownSurface()
})
</script>

<template>
  <div class="cw-root">
    <header class="cw-head">
      <span class="cw-head-icon"><Icon icon="tabler:route" aria-hidden="true" /></span>
      <span class="cw-head-copy">
        <h1>Workflows</h1>
        <p>Connect component events to typed Blocks or published Workflows.</p>
      </span>
    </header>
    <Message v-if="error" class="cw-feedback" severity="error" :closable="false">{{ error }}</Message>
    <div v-if="loading" class="cw-state">
      <ProgressSpinner class="cw-spinner" stroke-width="4" aria-label="Loading Workflows" />
      <span>Loading Workflows…</span>
    </div>
    <template v-else>
      <section class="cw-section" aria-label="Event Workflows">
        <div ref="automationsHost" class="cw-host" />
      </section>
    </template>
  </div>
</template>
