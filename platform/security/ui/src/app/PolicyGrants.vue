<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { EndpointGrant, Policy } from '../types.ts'
import { endpointLabel, serviceGroups } from './permissions.ts'

// The expanded detail of one permission: endpoints it opens, grouped by what
// they do, then the access its module uses behind the scenes. Registry ids
// appear only when the reader asks for them.
const props = defineProps<{ policy: Policy }>()

const technical = ref(false)
const grants = computed(() => props.policy.grants)
const columns = computed(() => [
  { key: 'view', label: 'Can view', endpoints: grants.value?.view ?? [] },
  { key: 'change', label: 'Can change', endpoints: grants.value?.change ?? [] },
  { key: 'blocks', label: 'Blocked', endpoints: grants.value?.restricted ?? [] },
].filter(column => column.endpoints.length))
const services = computed(() => serviceGroups(props.policy))

// Path parameters read as placeholders, not as literal text.
function pathParts(path: string): { text: string, param: boolean }[] {
  return path.split(/(\{[^}]+\})/).filter(Boolean).map(text => ({ text, param: text.startsWith('{') }))
}

function rowTitle(endpoint: EndpointGrant): string {
  return `${endpoint.method} ${endpoint.path}`
}
</script>

<template>
  <div class="ks-grants">
    <p v-if="grants?.incomplete" class="ks-grants-note">Some of what this permission includes is no longer installed.</p>

    <div v-if="columns.length" class="ks-grants-columns">
      <section v-for="column in columns" :key="column.key" class="ks-grants-col" :class="column.key">
        <h4 class="ks-grants-head">{{ column.label }} <span class="ks-grants-count">{{ column.endpoints.length }}</span></h4>
        <ul class="ks-grants-list">
          <li v-for="endpoint in column.endpoints" :key="endpoint.id" class="ks-grant" :title="rowTitle(endpoint)">
            <span class="ks-grant-method" :data-method="endpoint.method">{{ endpoint.method }}</span>
            <span class="ks-grant-text">
              <span v-if="endpointLabel(endpoint)" class="ks-grant-label">{{ endpointLabel(endpoint) }}</span>
              <span v-if="!endpointLabel(endpoint) || technical" class="ks-grant-path"><span
                v-for="(part, index) in pathParts(endpoint.path)" :key="index" :class="{ 'ks-grant-param': part.param }"
              >{{ part.text }}</span></span>
              <span v-if="technical" class="ks-grant-id">{{ endpoint.id }}</span>
            </span>
            <span v-if="endpoint.conditional" class="ks-grant-cond" title="Applies only when the permission's conditions match">Conditional</span>
          </li>
        </ul>
      </section>
    </div>

    <section v-if="services.length" class="ks-grants-services">
      <h4 class="ks-grants-head">Behind the scenes</h4>
      <ul class="ks-grants-list">
        <li v-for="group in services" :key="`${group.effect}:${group.kind}`" class="ks-service" :class="{ blocked: group.effect === 'deny' }">
          <span class="ks-service-label">{{ group.effect === 'deny' ? `Blocks ${group.label.toLowerCase()}` : group.label }}</span>
          <span class="ks-service-verbs">{{ group.verbs.filter(verb => verb !== group.kind).join(', ') }}</span>
          <span class="ks-service-count">{{ group.resources }} {{ group.resources === 1 ? 'resource' : 'resources' }}</span>
          <ul v-if="technical" class="ks-service-ids">
            <li v-for="action in group.actions" :key="action.action">
              <code>{{ action.action }}</code>
              <span v-for="resource in action.resources" :key="resource.id" class="ks-grant-id">
                {{ resource.id }}<template v-if="resource.conditional"> (conditional)</template>
              </span>
            </li>
          </ul>
        </li>
      </ul>
    </section>

    <footer class="ks-grants-foot">
      <button type="button" class="ks-grants-tech" :aria-pressed="technical" @click="technical = !technical">
        {{ technical ? 'Hide technical ids' : 'Show technical ids' }}
      </button>
    </footer>
    <dl v-if="technical" class="ks-grants-ids">
      <dt>Permission</dt>
      <dd><code>{{ policy.id }}</code></dd>
      <template v-if="grants?.included?.length">
        <dt>Includes</dt>
        <dd v-for="id in grants.included" :key="id"><code>{{ id }}</code></dd>
      </template>
    </dl>
  </div>
</template>
