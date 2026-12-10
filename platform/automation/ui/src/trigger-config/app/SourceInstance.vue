<script setup lang="ts">
import { computed } from 'vue'
import WcMount from '@widgets/app/WcMount.vue'
import { parseSchema, schemaHasProps } from '@widgets/app/ports'
import type { GroupedSource } from '../spec'
import {
  SCHEMA_FORM_TAG, instanceValue, optionsSchemaOf, pickerMetaOf, primaryField,
} from '../source-instance'

// Which instance of the selected source this trigger binds to, plus whatever else
// that source declares as options. A singleton source declares no primary field:
// its one instance resolves server-side, so there is nothing to pick.
const props = defineProps<{
  source: GroupedSource
  config: Record<string, unknown>
  locked?: boolean
  editScope?: boolean
}>()
const emit = defineEmits<{ change: [unknown] }>()

const primary = computed(() => primaryField(props.source))
const instanceTag = computed(() => primary.value?.tag || SCHEMA_FORM_TAG)
const instanceSchema = computed(() => primary.value?.schema)
const pickerMeta = computed(() => pickerMetaOf(props.source, primary.value))
function editableScopeField(key: string) {
  return props.editScope && props.source.scopeNarrowing?.fields?.[key]?.narrows_when !== undefined
}

const instanceLocked = computed(() => props.locked && !editableScopeField(primary.value?.key ?? ''))
const optionFields = computed(() => parseSchema(optionsSchemaOf(props.source))?.properties ?? {})
const scopeFields = computed(() => Object.fromEntries(Object.entries(optionFields.value)
  .filter(([key]) => editableScopeField(key))))
const scopeSchema = computed(() => ({ type: 'object', properties: scopeFields.value }))
const optionsSchema = computed(() => ({ type: 'object', properties: Object.fromEntries(Object.entries(optionFields.value)
  .filter(([key]) => !Object.hasOwn(scopeFields.value, key))) }))
const showOptions = computed(() => !!primary.value && schemaHasProps(optionsSchema.value))
const detailTag = computed(() => primary.value?.detail || '')
const detailConfig = computed(() => {
  const key = primary.value?.key || ''
  const id = instanceValue(primary.value, props.config)
  return key && id ? { [key]: id } : null
})
</script>

<template>
  <div v-if="primary || showOptions" class="kx-tc-field" data-test="tc-instance">
    <div v-if="primary" class="kx-tc-field" :class="instanceLocked && 'kx-tc-locked'" :inert="instanceLocked || undefined">
      <span v-if="primary.title" class="kx-tc-lbl">{{ primary.title }}</span>
      <WcMount
        :tag="instanceTag"
        :schema="instanceSchema"
        :config="config"
        :meta="pickerMeta"
        :provider="source.provider"
        @change="emit('change', $event)"
      />
    </div>
    <div v-if="showOptions" class="kx-tc-opts" :class="locked && 'kx-tc-locked'" :inert="locked || undefined">
      <span class="kx-tc-lbl">Options</span>
      <WcMount
        tag="wc-schema-form"
        :schema="optionsSchema"
        :config="config"
        @change="emit('change', $event)"
      />
    </div>
  </div>
  <div v-if="schemaHasProps(scopeSchema)" class="kx-tc-field" data-test="tc-scope">
    <span class="kx-tc-lbl">Source scope</span>
    <WcMount
      tag="wc-schema-form"
      :schema="scopeSchema"
      :config="config"
      @change="emit('change', $event)"
    />
  </div>
  <div v-if="detailTag && detailConfig" class="kx-tc-detail" data-test="tc-detail">
    <WcMount :tag="detailTag" :config="detailConfig" />
  </div>
</template>
