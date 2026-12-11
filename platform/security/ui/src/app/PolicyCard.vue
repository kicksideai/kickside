<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { Policy } from '../types.ts'
import Pill from './shared/Pill.vue'
import { grantSummary, intentLabel, policyTitle } from './permissions.ts'

const props = defineProps<{ policy: Policy, mode: 'palette' | 'selected' | 'locked', moduleShown?: boolean }>()
const emit = defineEmits<{ add: []; remove: [] }>()

const title = computed(() => policyTitle(props.policy))
const summary = computed(() => grantSummary(props.policy))
const grants = computed(() => props.policy.grants)
const endpointGroups = computed(() => [
  { label: 'View', endpoints: grants.value?.view },
  { label: 'Change', endpoints: grants.value?.change },
  { label: 'Restricted endpoints', endpoints: grants.value?.restricted },
].filter(group => group.endpoints?.length))
const actionGroups = computed(() => {
  const groups = new Map<string, NonNullable<NonNullable<Policy['grants']>['other']>>()
  for (const action of grants.value?.other ?? []) {
    const group = groups.get(action.kind)
    if (group) group.push(action)
    else groups.set(action.kind, [action])
  }
  return groups
})
const detailsOpen = ref(false)
const label = computed(() => intentLabel(props.policy))
const severity = computed(() => {
  if (props.policy.effect === 'deny') return 'danger'
  if (props.policy.intent === 'root_admin' || props.policy.intent === 'module_management' || grants.value?.administrative) return 'warn'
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
    :class="mode"
    :draggable="mode !== 'locked'"
    @dragstart="onDragStart"
    @dblclick="mode === 'palette' && emit('add')"
  >
    <div class="ks-pcard-row">
      <Icon v-if="mode === 'locked'" icon="tabler:lock" class="ks-pcard-grip locked" aria-hidden="true" />
      <Icon v-else icon="tabler:grip-vertical" class="ks-pcard-grip" aria-hidden="true" />
      <div class="ks-pcard-body">
        <div class="ks-pcard-head">
          <Pill v-if="policy.available !== false" :severity="severity">{{ label }}</Pill>
          <span class="ks-pcard-title" :title="title">{{ title }}</span>
        </div>
        <div v-if="policy.available === false" class="ks-pcard-comment">No longer available</div>
        <div v-else-if="policy.comment?.trim()" class="ks-pcard-comment">{{ policy.comment }}</div>
        <details
          class="ks-technical ks-grants"
          @toggle="detailsOpen = ($event.currentTarget as HTMLDetailsElement).open"
          @dblclick.stop
        >
          <summary>
            <strong>{{ policy.available === false ? 'Details' : 'Grants' }}</strong>
            <template v-if="!moduleShown && policy.module && policy.module !== title"> · {{ policy.module }}</template>
            <template v-if="policy.available !== false && summary"> · {{ summary }}</template>
          </summary>
          <div v-if="detailsOpen" class="ks-grants-body">
            <p v-if="grants?.incomplete">Some included policy details are unavailable.</p>
            <section v-for="group in endpointGroups" :key="group.label">
              <strong>{{ group.label }}</strong>
              <ul class="ks-technical-list">
                <li v-for="endpoint in group.endpoints" :key="endpoint.id">
                  <span v-if="endpoint.title">{{ endpoint.title }} · </span>
                  <code>{{ endpoint.method }} {{ endpoint.path }}</code>
                  <span v-if="endpoint.conditional"> · Conditional</span>
                  <small>{{ endpoint.id }}</small>
                </li>
              </ul>
            </section>
            <section v-if="actionGroups.size">
              <strong>Other actions</strong>
              <dl class="ks-grants-actions">
                <template v-for="[kind, actions] in actionGroups" :key="kind">
                  <dt>{{ kind }}</dt>
                  <dd v-for="action in actions" :key="`${action.effect}:${action.action}`">
                    {{ action.effect === 'deny' ? 'Blocks' : 'Allows' }} <code>{{ action.action }}</code>
                    <ul class="ks-technical-list">
                      <li v-for="resource in action.resources" :key="resource.id">
                        <code>{{ resource.id }}</code><span v-if="resource.conditional"> · Conditional</span>
                      </li>
                    </ul>
                  </dd>
                </template>
              </dl>
            </section>
            <section v-if="grants?.included?.length">
              <strong>Included policies</strong>
              <ul class="ks-technical-list">
                <li v-for="id in grants.included" :key="id"><code>{{ id }}</code></li>
              </ul>
            </section>
            <div>Policy ID <code>{{ policy.id }}</code></div>
          </div>
        </details>
      </div>
      <button v-if="mode === 'palette'" class="ks-pcard-act add" :aria-label="`Add permission ${title}`" @click.stop="emit('add')">
        <Icon icon="tabler:plus" aria-hidden="true" />
      </button>
      <button v-else-if="mode === 'selected'" class="ks-pcard-act remove" :aria-label="`Remove permission ${title}`" @click.stop="emit('remove')">
        <Icon icon="tabler:x" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
