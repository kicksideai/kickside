<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { computed, ref, useId } from 'vue'
import { Icon } from '@iconify/vue'
import type { Policy } from '../types.ts'
import Pill from '@kickside/ui-kit/KxPill.vue'
import PolicyGrants from './PolicyGrants.vue'
import { grantCounters, grantNote, intentLabel, policyTitle } from './permissions.ts'

const props = defineProps<{ policy: Policy, mode: 'palette' | 'selected' | 'locked', moduleShown?: boolean }>()
const emit = defineEmits<{ add: []; remove: [] }>()

const panelId = useId()
const open = ref(false)
const title = computed(() => policyTitle(props.policy))
const available = computed(() => props.policy.available !== false)
const counters = computed(() => grantCounters(props.policy))
const note = computed(() => grantNote(props.policy))
const label = computed(() => intentLabel(props.policy))
const severity = computed(() => {
  if (props.policy.effect === 'deny') return 'danger'
  if (props.policy.intent === 'root_admin' || props.policy.intent === 'module_management' || props.policy.grants?.administrative) return 'warn'
  if (props.policy.intent === 'tool_access') return 'info'
  return 'success'
})

function onDragStart(e: DragEvent) {
  if (props.mode === 'locked' || !e.dataTransfer) return
  e.dataTransfer.setData('text/plain', props.policy.id)
  e.dataTransfer.effectAllowed = props.mode === 'palette' ? 'copy' : 'move'
}
</script>

<template>
  <div
    class="kx-card ks-pcard"
    :class="[mode, { open }]"
    :draggable="mode !== 'locked'"
    @dragstart="onDragStart"
    @dblclick="mode === 'palette' && emit('add')"
  >
    <div class="ks-pcard-row">
      <Icon v-if="mode === 'locked'" icon="tabler:lock" class="ks-pcard-grip locked" aria-hidden="true" />
      <Icon v-else icon="tabler:grip-vertical" class="ks-pcard-grip" aria-hidden="true" />
      <div class="ks-pcard-body">
        <div class="ks-pcard-head">
          <Pill v-if="available" :severity="severity">{{ label }}</Pill>
          <span v-cut-title class="ks-pcard-title kx-cut" :title="title">{{ title }}</span>
          <span v-if="!moduleShown && policy.module && policy.module !== title" class="ks-pcard-module">{{ policy.module }}</span>
        </div>
        <div v-if="!available" class="ks-pcard-comment">No longer available</div>
        <div v-else-if="policy.comment?.trim()" class="ks-pcard-comment">{{ policy.comment }}</div>
        <div class="ks-pcard-facts">
          <template v-if="available">
            <span v-for="counter in counters" :key="counter.key" class="ks-count kx-tag-sm" :class="counter.key">
              <Icon :icon="counter.icon" aria-hidden="true" />{{ counter.label }} <strong>{{ counter.count }}</strong>
            </span>
            <span v-if="note" class="ks-pcard-note">{{ note }}</span>
          </template>
          <button
            type="button"
            class="ks-pcard-more"
            :aria-expanded="open"
            :aria-controls="panelId"
            :aria-label="`${open ? 'Hide' : 'Show'} details for ${title}`"
            @click.stop="open = !open"
            @dblclick.stop
          >
            Details<Icon icon="tabler:chevron-down" class="ks-pcard-chevron" aria-hidden="true" />
          </button>
        </div>
        <div v-if="open" :id="panelId" class="ks-pcard-panel" @dblclick.stop>
          <PolicyGrants :policy="policy" />
        </div>
      </div>
      <button v-if="mode === 'palette'" class="kx-iconbtn sm ks-pcard-act add" :aria-label="`Add permission ${title}`" @click.stop="emit('add')">
        <Icon icon="tabler:plus" aria-hidden="true" />
      </button>
      <button v-else-if="mode === 'selected'" class="kx-iconbtn sm danger ks-pcard-act remove" :aria-label="`Remove permission ${title}`" @click.stop="emit('remove')">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
