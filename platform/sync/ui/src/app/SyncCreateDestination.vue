<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed } from 'vue'
import WcMount from '@widgets/app/WcMount.vue'
import PickerSelect from '@widgets/app/PickerSelect.vue'
import type { PickerItem } from '@widgets/app/ports'
import type { SinkRow } from './syncInput'

// The installed destination selector stays locked. Declared field editors can
// update the installed sink's options.

const props = defineProps<{
  items: PickerItem[]
  sinkId: string
  editing: boolean
  selectedSink: SinkRow | null
  configTag: string
  configSchema: unknown
  pickerMeta: unknown
  config: Record<string, unknown>
  hasOptions: boolean
  optionsSchema: unknown
  editorsSchema: unknown
  lockedHint: string
  sourceContext?: Record<string, unknown>
  sourceSchema?: string
}>()
const emit = defineEmits<{
  (e: 'update:sinkId', v: string): void
  (e: 'update:config', cfg: Record<string, unknown>): void
  (e: 'binding', value: unknown): void
}>()

const fieldSchema = computed(() => props.editing ? props.editorsSchema : props.hasOptions ? props.optionsSchema : null)

function onConfigChange(cfg: unknown) {
  if (cfg && typeof cfg === 'object') emit('update:config', cfg as Record<string, unknown>)
}
</script>

<template>
  <div class="kx-stage">
    <div class="kx-stage-head">
      <span class="kx-stage-ico"><Icon :icon="props.selectedSink?.icon || 'tabler:database'" aria-hidden="true" /></span>
      <span class="kx-stage-lbl">Destination</span>
    </div>
    <PickerSelect
      :items="props.items"
      :model-value="props.sinkId"
      :disabled="props.editing"
      placeholder="Pick a destination…"
      @update:model-value="(v: string) => emit('update:sinkId', v)"
    />
    <p v-if="props.editing" class="kx-stage-desc">{{ props.lockedHint }}</p>
    <template v-if="props.selectedSink">
      <p v-if="!props.editing && props.selectedSink.description" class="kx-stage-desc">{{ props.selectedSink.description }}</p>
      <div v-if="!props.editing || fieldSchema" class="kx-stage-cfg">
        <WcMount
          v-if="!props.editing"
          :tag="props.configTag"
          :schema="props.configSchema"
          :config="props.config"
          :meta="props.pickerMeta"
          :provider="props.selectedSink.provider"
          :attrs="{'source-context': props.sourceContext, 'source-schema': props.sourceSchema, 'return-route': '/automations'}"
          @change="onConfigChange"
          @select="emit('binding', $event)"
        />
        <div v-if="fieldSchema" class="kx-stage-opts">
          <span class="kx-opts-lbl">Options</span>
          <WcMount
            tag="wc-schema-form"
            :schema="fieldSchema"
            :config="props.config"
            :provider="props.selectedSink.provider"
            @change="onConfigChange"
          />
        </div>
      </div>
    </template>
  </div>
</template>
