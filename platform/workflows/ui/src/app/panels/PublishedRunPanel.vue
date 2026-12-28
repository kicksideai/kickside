<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import WcMount from '@widgets/app/WcMount.vue'
import { errMsg } from '@kickside/ui-kit/errMsg'
import SchemaEditor from './SchemaEditor.vue'
import { getWorkflowVersion } from '../api/versions'

const props = defineProps<{ workflowId: string; publishedVersion: number }>()
const emit = defineEmits<{ close: [] }>()

const schema = ref<unknown>(null)
const input = ref<Record<string, unknown>>({})
const valid = ref(true)
const ready = ref(false)
const error = ref('')
let sequence = 0

const target = computed(() => JSON.stringify({
  kind: 'workflow',
  flow_ref: { kind: 'flow', id: props.workflowId, version: props.publishedVersion },
  input: input.value,
}))

async function read() {
  const version = ++sequence
  ready.value = false
  error.value = ''
  input.value = {}
  valid.value = true
  try {
    if (!props.workflowId || !Number.isInteger(props.publishedVersion) || props.publishedVersion < 1) {
      throw new Error('Publish this Workflow before running a published version')
    }
    const detail = await getWorkflowVersion(props.workflowId, props.publishedVersion)
    if (version !== sequence) return
    if (detail.version !== props.publishedVersion) {
      throw new Error('Published version does not match the request')
    }
    schema.value = detail.input_schema
    ready.value = true
  } catch (cause) {
    if (version === sequence) error.value = errMsg(cause, 'Could not read the published Workflow')
  }
}

function onVisibleChange(visible: boolean) {
  if (!visible) emit('close')
}

watch(() => [props.workflowId, props.publishedVersion], () => { void read() }, { immediate: true })
onBeforeUnmount(() => { sequence += 1 })
</script>

<template>
  <Dialog
    :visible="true"
    modal
    dismissable-mask
    header="Run published Workflow"
    class="wf-sim-pop wf-published-run-dialog"
    @update:visible="onVisibleChange"
  >
    <p class="wf-sim-hint">
      Run published version {{ publishedVersion }} with the selected account. Follow its progress in Past runs.
    </p>

    <Message v-if="error" class="wf-sim-err" severity="error" :closable="false">{{ error }}</Message>
    <div v-else-if="!ready" class="wf-runs-loading" role="status">
      <ProgressSpinner class="wf-status-spinner" stroke-width="4" aria-label="Loading published input" />
      <span>Loading published input…</span>
    </div>
    <template v-else>
      <div class="wf-sim-field">
        <span class="wf-sim-label">Input</span>
        <SchemaEditor
          mode="value"
          :schema="schema"
          :model-value="input"
          :reset-key="sequence"
          :rows="5"
          @update:model-value="input = $event"
          @valid="valid = $event"
        />
      </div>
      <Message v-if="!valid" class="wf-sim-err" severity="error" :closable="false">
        Fix the input before queuing a run.
      </Message>
      <div v-if="valid" class="wf-published-run-launcher">
        <WcMount
          tag="wc-manual-task-launcher"
          :attrs="{ target, parent: workflowId, title: 'Published Workflow run' }"
        />
      </div>
    </template>

    <template #footer>
      <Button label="Close" severity="secondary" text @click="emit('close')" />
    </template>
  </Dialog>
</template>
