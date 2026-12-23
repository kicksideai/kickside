<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Button from 'primevue/button'
import Panel from 'primevue/panel'
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { stringifyPayload, truncatePayload } from './run-detail'
import JsonHighlight from './JsonHighlight.vue'

// A read-only payload block for the run inspector: a labeled, collapsible section that
// syntax-highlights structured JSON (or renders prose via wc-render-markdown) and copies
// to the clipboard, with large payloads truncated behind an expand affordance.
const props = withDefaults(defineProps<{
  value: unknown
  label: string
  icon?: string
  open?: boolean
  maxLines?: number
}>(), { icon: 'tabler:code', open: true, maxLines: 40 })

const isString = computed(() => typeof props.value === 'string')
const text = computed(() => stringifyPayload(props.value))
const trunc = computed(() => truncatePayload(text.value, props.maxLines))
const displayedText = computed(() => (expanded.value || !trunc.value.truncated ? text.value : trunc.value.preview))

const collapsed = ref(!props.open)
const expanded = ref(false)
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(text.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1400)
  } catch { /* clipboard unavailable — no-op, the value stays selectable */ }
}
</script>

<template>
  <Panel v-model:collapsed="collapsed" class="wf-payload" toggleable>
    <template #header>
      <span class="wf-payload-title">
        <Icon :icon="icon" aria-hidden="true" />
        <span>{{ label }}</span>
      </span>
    </template>
    <template #icons>
      <Button class="wf-payload-copy" severity="secondary" outlined size="small" :title="copied ? 'Copied' : 'Copy to clipboard'" @click="copy">
        <Icon :icon="copied ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </Button>
    </template>
    <wc-render-markdown v-if="isString" class="wf-run-md" :source="String(value)"></wc-render-markdown>
    <template v-else>
      <JsonHighlight class="wf-run-output" :text="displayedText" />
      <Button v-if="trunc.truncated" class="wf-payload-more" severity="secondary" outlined size="small" @click="expanded = !expanded">
        <Icon :icon="expanded ? 'tabler:chevrons-up' : 'tabler:chevrons-down'" aria-hidden="true" />
        <span>{{ expanded ? 'Show less' : `Show ${trunc.hiddenLines} more lines` }}</span>
      </Button>
    </template>
  </Panel>
</template>
