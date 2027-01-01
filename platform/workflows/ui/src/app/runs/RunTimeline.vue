<script setup lang="ts">
import Button from 'primevue/button'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import { onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { getRunTimeline, humanError, type RunTimeline, type RunNodeHeader } from '../api/api'
import { relativeTime } from './run-history'
import { timelineEventViews } from './run-debug'
import RunGone from './RunGone.vue'
import { isRunGone } from './run-gone'

const props = defineProps<{ workflowId: string; runId: string; nodeHeaders?: RunNodeHeader[] }>()
const emit = defineEmits<{ (e: 'select-node', nodeId: string): void }>()

const loading = ref(false)
const loadingMore = ref(false)
const error = ref('')
const gone = ref(false)
const timeline = ref<RunTimeline | null>(null)

async function load(reset = true) {
  if (reset) { loading.value = true; error.value = ''; gone.value = false; timeline.value = null } else loadingMore.value = true
  try {
    const offset = reset ? 0 : (timeline.value?.next_offset ?? 0)
    const next = await getRunTimeline(props.workflowId, props.runId, 100, offset)
    if (!reset && timeline.value) next.events = [...timeline.value.events, ...next.events]
    timeline.value = next
  } catch (e) {
    gone.value = isRunGone(e)
    if (gone.value) timeline.value = null
    else error.value = humanError(e, 'Couldn’t load this run’s timeline. Try again.')
  } finally {
    loading.value = false
    loadingMore.value = false
  }
}

watch(() => [props.workflowId, props.runId], () => { void load() })
onMounted(() => { void load() })
</script>

<template>
  <section class="wf-run-timeline" aria-label="Run timeline">
    <div class="wf-run-section-h"><Icon icon="tabler:timeline-event" aria-hidden="true" /><span>Timeline</span></div>
    <p class="wf-panel-hint">Steps and outcomes recorded for this run.</p>
    <div v-if="loading" class="wf-panel-note"><ProgressSpinner class="wf-status-spinner" stroke-width="4" aria-label="Loading timeline" /><span>Loading timeline…</span></div>
    <RunGone v-else-if="gone" />
    <Message v-else-if="error" severity="error" :closable="false">
      {{ error }}
      <Button label="Try again" link size="small" @click="load()" />
    </Message>
    <p v-else-if="!timeline?.events.length" class="wf-panel-hint">No activity was recorded for this run.</p>
    <ol v-else class="wf-timeline-list">
      <li v-for="event in timelineEventViews(timeline.events, nodeHeaders)" :key="event.key" class="wf-timeline-event" :class="{ 'is-link': !!event.defNodeId }">
        <button
          v-if="event.defNodeId"
          type="button"
          class="wf-timeline-btn"
          :title="`Focus ${event.title} on canvas`"
          @click="emit('select-node', event.defNodeId)"
        >
          <div class="wf-timeline-head">
            <span class="wf-timeline-type">{{ event.title }}</span>
            <Icon icon="tabler:focus-2" class="wf-timeline-go" aria-hidden="true" />
          </div>
          <span class="wf-timeline-when">{{ relativeTime(event.occurredAt) }}</span>
          <p class="wf-timeline-outcome">{{ event.outcome }}</p>
        </button>
        <div v-else class="wf-timeline-static">
          <div class="wf-timeline-head">
            <span class="wf-timeline-type">{{ event.title }}</span>
          </div>
          <span class="wf-timeline-when">{{ relativeTime(event.occurredAt) }}</span>
          <p class="wf-timeline-outcome">{{ event.outcome }}</p>
        </div>
      </li>
    </ol>
    <Button v-if="timeline?.next_offset != null" severity="secondary" outlined :disabled="loadingMore" :loading="loadingMore" @click="load(false)">
      <Icon v-if="!loadingMore" icon="tabler:plus" aria-hidden="true" />
      <span>Load more activity</span>
    </Button>
  </section>
</template>
