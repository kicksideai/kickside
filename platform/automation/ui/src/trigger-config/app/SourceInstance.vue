<script setup lang="ts">
import { computed } from 'vue'
import WcMount from '@widgets/app/WcMount.vue'
import type { GroupedSource } from '../spec'
import {
  instanceValue, optionsSchemaOf, pickerMetaOf, primaryField,
} from '../source-instance'

// Which instance of the selected source this trigger binds to, plus whatever else
// that source declares as options. A singleton source declares no primary field:
// its one instance resolves server-side, so there is nothing to pick.
const props = defineProps<{
  source: GroupedSource
  config: Record<string, unknown>
  locked?: boolean
  disabled?: boolean
}>()
const emit = defineEmits<{ change: [unknown] }>()

const primary = computed(() => primaryField(props.source))
const pickerMeta = computed(() => pickerMetaOf(props.source, primary.value))
const optionsSchema = computed(() => optionsSchemaOf(props.source))
const detailTag = computed(() => primary.value?.detail || '')
const detailConfig = computed(() => {
  const key = primary.value?.key || ''
  const id = instanceValue(primary.value, props.config)
  return key && id ? { [key]: id } : null
})
</script>

<template>
  <div v-if="primary || optionsSchema" class="kx-tc-field" data-test="tc-instance">
    <div v-if="primary" class="kx-tc-field" :class="locked && 'kx-tc-locked'" :inert="locked || undefined">
      <span v-if="primary.title" class="kx-tc-lbl">{{ primary.title }}</span>
      <WcMount
        :tag="primary.tag"
        :schema="primary.schema"
        :config="config"
        :meta="pickerMeta"
        :provider="source.provider"
        :attrs="{ label: primary.label }"
        @change="!locked && emit('change', $event)"
      />
    </div>
    <div v-if="optionsSchema" :class="primary && 'kx-tc-opts'">
      <span v-if="primary" class="kx-tc-lbl">Options</span>
      <WcMount
        tag="wc-schema-form"
        :schema="optionsSchema"
        :config="config"
        :provider="source.provider"
        :attrs="{ disabled: disabled || null, 'lock-standard-fields': locked || null }"
        @change="!disabled && emit('change', $event)"
      />
    </div>
  </div>
  <div v-if="detailTag && detailConfig" class="kx-tc-detail" data-test="tc-detail">
    <WcMount :tag="detailTag" :config="detailConfig" />
  </div>
</template>
