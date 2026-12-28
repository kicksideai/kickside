<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import WcMount from '@widgets/app/WcMount.vue'
import { primaryPicker, schemaFormFields } from '@widgets/app/ports'
import type { CatalogItem } from '../catalog/catalog'
import type { WfEdge, WfNode, WfNote } from '../types'
import FlowPicker from './FlowPicker.vue'
import RetryPolicyPanel from './RetryPolicyPanel.vue'
import SchemaEditor from './SchemaEditor.vue'
import { blockDefs, blockConfigSchema, blockConfigWc, hueClass, kindDef, isBoundaryKind, isToolBlock as isToolBlockRef, BOUNDARY_KINDS, FAILED_PAYLOAD_SCHEMA } from '../domain/node-policy'
import type { FlowCandidate } from '../nodes/flow-candidate'
import { isCombineKind } from '../nodes/combine-node'
import { isForEachKind } from '../nodes/for-each-node'
import { isFlowKind } from '../domain/node-policy'
import { FLOW_HINT } from '../nodes/logic-copy'
import LogicNodePanel from './LogicNodePanel.vue'
import EdgePanel from './EdgePanel.vue'
import NotePanel from './NotePanel.vue'
import ConfigAssist from './ConfigAssist.vue'
import JsonHighlight from '../runs/JsonHighlight.vue'
import { humanTitle } from '../domain/labels'
import { configRowFromSchema } from './ext-config'
import { stringifyPayload } from '../runs/run-detail'

export interface NodePortEdgeSummary {
  edgeId: string
  portId: string
  portLabel: string
  targetId: string
  targetTitle: string
  tone: string
}

type InspectorTab = 'settings' | 'input' | 'output' | 'retries'

const props = defineProps<{
  workflowId: string
  node: WfNode | null
  edge: WfEdge | null
  note: WfNote | null
  catalog: CatalogItem[]
  edgeUpstreamSchema?: unknown
  edgeDownstreamSchema?: unknown
  edgeSourceTitle?: string
  edgeTargetTitle?: string
  nodeUpstreamSchema?: unknown
  combineBranchConflict?: string | null
  nodeOutEdges?: NodePortEdgeSummary[]
  pinnedOutput?: unknown
  hasPinnedOutput?: boolean
  upstreamPinnedOutput?: unknown
  upstreamSourceTitle?: string
  latestRunOutput?: unknown
  latestRunInput?: unknown
}>()
const emit = defineEmits<{
  (e: 'update-node', patch: Partial<WfNode>): void
  (e: 'remove-node'): void
  (e: 'update-edge', patch: Partial<WfEdge>): void
  (e: 'remove-edge'): void
  (e: 'update-note', patch: Partial<WfNote>): void
  (e: 'remove-note'): void
  (e: 'close'): void
  (e: 'toggle-pin', nodeId: string, value: unknown): void
  (e: 'select-node', nodeId: string): void
  (e: 'select-edge', edgeId: string): void
}>()

const SCHEMA_FORM_TAG = 'wc-schema-form'
const INSPECTOR_TABS: readonly InspectorTab[] = ['settings', 'input', 'output', 'retries']
const activeTab = ref<InspectorTab>('settings')
const tablistEl = ref<HTMLElement | null>(null)
const pinDraftOpen = ref(false)
const pinDraftText = ref('{\n  "ok": true\n}')
const pinDraftError = ref('')

function onTabKeydown(event: KeyboardEvent, current: InspectorTab) {
  const index = INSPECTOR_TABS.indexOf(current)
  if (index < 0) return
  let nextIndex = -1
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % INSPECTOR_TABS.length
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = INSPECTOR_TABS.length - 1
  if (nextIndex < 0) return
  event.preventDefault()
  activeTab.value = INSPECTOR_TABS[nextIndex]
  const buttons = tablistEl.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  buttons?.[nextIndex]?.focus()
}

watch(() => props.node?.id, () => {
  activeTab.value = 'settings'
  pinDraftOpen.value = false
  pinDraftError.value = ''
})

const def = computed(() => (props.node ? kindDef(props.node.kind, props.node.ref) : null))
const nodeConfig = ref<Record<string, unknown>>({})
watch(() => [props.node?.id, props.node?.config], () => {
  nodeConfig.value = { ...props.node?.config }
}, { immediate: true, flush: 'sync' })
function commitConfig(config: Record<string, unknown>) {
  nodeConfig.value = config
  emit('update-node', { config })
}

const isBlock = computed(() => props.node?.kind === 'block' && !!props.node.ref)
const execution = computed(() => props.node?.ref ? blockDefs[props.node.ref]?.execution : undefined)
const supportsRetries = computed(() => isBlock.value && ['function', 'tool'].includes(execution.value?.kind || ''))
const isToolBlock = computed(() => isBlock.value && isToolBlockRef(props.node?.ref))

const blockModuleLabel = computed(() => {
  const refStr = props.node?.ref || ''
  if (!refStr) return ''
  const ns = refStr.split(':')[0] || ''
  const parts = ns.split('.')
  const mod = parts[parts.length - 1] || ns
  if (!mod) return ''
  return `${mod.charAt(0).toUpperCase()}${mod.slice(1)} module`
})

const blockConfigRow = computed(() => {
  if (!props.node || !isBlock.value) return null
  return configRowFromSchema(blockConfigSchema(props.node.ref))
})
const runnerReview = computed(() => props.node?.ref === 'kickside.inbox:block.review'
  && blockConfigRow.value?.config_schema.assignee?.readOnly === true)
const savedAssignee = computed(() => runnerReview.value && typeof nodeConfig.value.assignee === 'string'
  && nodeConfig.value.assignee !== '')
const extConfigRow = computed(() => {
  const row = blockConfigRow.value
  if (!row || !runnerReview.value) return row
  const fields = { ...row.config_schema }
  delete fields.assignee
  return { config_schema: fields }
})
function useFlowRunner() {
  if (!savedAssignee.value) return
  const config = { ...nodeConfig.value }
  delete config.assignee
  commitConfig(config)
}
const blockWc = computed(() => props.node && isBlock.value ? blockConfigWc(props.node.ref) : undefined)
const extPicker = computed(() => primaryPicker(extConfigRow.value, 'workflow-extension-node'))
const extFormSchema = computed(() => schemaFormFields(extConfigRow.value, 'workflow-extension-node'))
const extFormKeys = computed(() => {
  const properties = extFormSchema.value && typeof extFormSchema.value === 'object'
    ? (extFormSchema.value as Record<string, unknown>).properties
    : null
  return properties && typeof properties === 'object' && !Array.isArray(properties)
    ? Object.keys(properties as Record<string, unknown>)
    : []
})
const extAssistConfig = computed<Record<string, unknown>>(() => Object.fromEntries(
  extFormKeys.value
    .filter((key) => nodeConfig.value[key] !== undefined)
    .map((key) => [key, nodeConfig.value[key]]),
))

const isBoundary = computed(() => !!props.node && isBoundaryKind(props.node.kind))
const isPinned = computed(() => !!props.node && (isBoundary.value || props.node.pinned === true || !!props.node.boundary))
const boundarySchemaKey = computed(() => (props.node && isBoundary.value ? BOUNDARY_KINDS[props.node.kind] : ''))
const boundarySchema = computed<Record<string, unknown>>(() => {
  const cur = nodeConfig.value[boundarySchemaKey.value]
  return cur && typeof cur === 'object' && !Array.isArray(cur)
    ? cur as Record<string, unknown>
    : { type: 'object', properties: {} }
})
const boundaryLabel = computed(() =>
  props.node?.kind === 'start' ? 'Expected input' : props.node?.kind === 'finish' ? 'Result' : 'Error details')
function commitBoundarySchema(value: Record<string, unknown>) {
  if (!boundarySchemaKey.value) return
  commitConfig({ ...nodeConfig.value, [boundarySchemaKey.value]: value })
}

function onConfigChange(detail: unknown) {
  if (!props.node || !detail || typeof detail !== 'object' || Array.isArray(detail)) return
  commitConfig({ ...nodeConfig.value, ...(detail as Record<string, unknown>) })
}

function onPickerChange(detail: unknown) {
  if (!extPicker.value || !detail || typeof detail !== 'object' || Array.isArray(detail)) return
  const key = extPicker.value.key
  if (key in detail) commitConfig({ ...nodeConfig.value, [key]: (detail as Record<string, unknown>)[key] })
}

function replaceExtFormConfig(config: Record<string, unknown>) {
  if (!props.node) return
  const next = { ...nodeConfig.value }
  for (const key of extFormKeys.value) delete next[key]
  Object.assign(next, config)
  commitConfig(next)
}

const selectedFlowId = computed(() => {
  const ref = nodeConfig.value.flow_ref
  return ref && typeof ref === 'object' && !Array.isArray(ref)
    ? String((ref as Record<string, unknown>).id || props.node?.ref || '')
    : String(props.node?.ref || '')
})

function onFlowSelect(candidate: FlowCandidate) {
  if (!props.node) return
  emit('update-node', {
    title: candidate.title,
    config: {
      flow_ref: {
        kind: 'flow',
        id: candidate.id,
        version: candidate.published_version,
      },
    },
  })
}

const isLogicKind = computed(() => {
  const k = props.node?.kind
  return k === 'branch' || k === 'cycle' || isForEachKind(k) || isCombineKind(k)
})

const titleDraft = ref('')
watch(() => props.node?.id, () => { titleDraft.value = humanTitle(props.node?.title, props.node?.ref) }, { immediate: true })
function commitTitle() {
  const t = titleDraft.value.trim()
  if (props.node && t && t !== props.node.title) emit('update-node', { title: t })
}

// ── Schema key tables for Input / Output tabs ───────────────────────────────
function schemaRows(schema: unknown): Array<{ key: string; type: string }> {
  if (!schema || typeof schema !== 'object' || Array.isArray(schema)) return []
  const propsObj = (schema as { properties?: unknown }).properties
  if (!propsObj || typeof propsObj !== 'object' || Array.isArray(propsObj)) return []
  return Object.entries(propsObj as Record<string, unknown>).map(([key, val]) => {
    const typeVal = val && typeof val === 'object' && !Array.isArray(val)
      ? String((val as { type?: unknown }).type || 'any')
      : 'any'
    return { key, type: typeVal }
  })
}

const upstreamSchemaRows = computed(() => schemaRows(props.nodeUpstreamSchema))
const outputSchemaRows = computed(() => {
  if (!props.node) return []
  const schema = props.node.output_schema
    ?? (props.node.ref ? blockDefs[props.node.ref]?.output_schema : undefined)
    ?? props.node.child_interface?.output_schema
  return schemaRows(schema)
})
const errorSchemaRows = computed(() => {
  if (!props.node) return []
  const schema = props.node.error_schema
    ?? (props.node.ref ? blockDefs[props.node.ref]?.error_schema : undefined)
    ?? FAILED_PAYLOAD_SCHEMA
  return schemaRows(schema)
})

const inputPreview = computed(() => props.latestRunInput ?? props.upstreamPinnedOutput ?? null)
const outputPreview = computed(() => (props.hasPinnedOutput ? props.pinnedOutput : props.latestRunOutput ?? null))
const failedEdge = computed(() => (props.nodeOutEdges || []).find((e) => e.portId === 'failed' || e.tone === 'err') || null)

function handlePinButton() {
  if (!props.node) return
  if (props.hasPinnedOutput) {
    emit('toggle-pin', props.node.id, undefined)
    return
  }
  if (props.latestRunOutput !== undefined) {
    emit('toggle-pin', props.node.id, props.latestRunOutput)
    return
  }
  // Seed a clean draft JSON snapshot from declared output schema keys when no run output exists yet.
  const seed: Record<string, unknown> = {}
  for (const row of outputSchemaRows.value) {
    seed[row.key] = row.type === 'number' || row.type === 'integer' ? 0
      : row.type === 'boolean' ? true
        : row.type === 'array' ? []
          : row.type === 'object' ? {}
            : ''
  }
  pinDraftText.value = JSON.stringify(Object.keys(seed).length ? seed : { ok: true }, null, 2)
  pinDraftError.value = ''
  pinDraftOpen.value = true
}

function savePinDraft() {
  if (!props.node) return
  try {
    const parsed = JSON.parse(pinDraftText.value)
    pinDraftError.value = ''
    pinDraftOpen.value = false
    emit('toggle-pin', props.node.id, parsed)
  } catch {
    pinDraftError.value = 'Enter valid JSON to pin test output.'
  }
}
</script>

<template>
  <aside class="wf-panel">
    <Button class="wf-panel-close" text rounded severity="secondary" title="Close" aria-label="Close inspector" @click="emit('close')"><Icon icon="tabler:x" aria-hidden="true" /></Button>

    <!-- Node -->
    <template v-if="node && def">
      <div class="wf-panel-hdr" :class="hueClass(def.hueVar)">
        <span class="wf-panel-hdr-dot"></span>
        <span class="wf-panel-hdr-kind">{{ def.label }}</span>
      </div>
      <InputText v-model="titleDraft" class="wf-panel-title-input" aria-label="Step title" @change="commitTitle" @keydown.enter="commitTitle" />
      <p class="wf-panel-how">{{ def.blurb }}</p>

      <!-- 4-Tab Inspector Navigation: Settings | Input | Output | Retries -->
      <nav ref="tablistEl" class="wf-ins-tabs" role="tablist" aria-label="Step inspector tabs">
        <button
          type="button"
          role="tab"
          class="wf-ins-tab"
          :class="activeTab === 'settings' && 'is-active'"
          :aria-selected="activeTab === 'settings'"
          :tabindex="activeTab === 'settings' ? 0 : -1"
          @click="activeTab = 'settings'"
          @keydown="onTabKeydown($event, 'settings')"
        >Settings</button>
        <button
          type="button"
          role="tab"
          class="wf-ins-tab"
          :class="activeTab === 'input' && 'is-active'"
          :aria-selected="activeTab === 'input'"
          :tabindex="activeTab === 'input' ? 0 : -1"
          @click="activeTab = 'input'"
          @keydown="onTabKeydown($event, 'input')"
        >Input</button>
        <button
          type="button"
          role="tab"
          class="wf-ins-tab"
          :class="activeTab === 'output' && 'is-active'"
          :aria-selected="activeTab === 'output'"
          :tabindex="activeTab === 'output' ? 0 : -1"
          @click="activeTab = 'output'"
          @keydown="onTabKeydown($event, 'output')"
        >
          <span>Output</span>
          <span v-if="hasPinnedOutput" class="wf-ins-tab-dot" title="Sample output pinned locally" aria-hidden="true"></span>
        </button>
        <button
          type="button"
          role="tab"
          class="wf-ins-tab"
          :class="activeTab === 'retries' && 'is-active'"
          :aria-selected="activeTab === 'retries'"
          :tabindex="activeTab === 'retries' ? 0 : -1"
          @click="activeTab = 'retries'"
          @keydown="onTabKeydown($event, 'retries')"
        >Retries</button>
      </nav>

      <!-- TAB 1: Settings -->
      <div v-show="activeTab === 'settings'" class="wf-ins-pane" role="tabpanel" aria-label="Settings">
        <template v-if="isBoundary">
          <div class="wf-boundary-tag"><Icon icon="tabler:lock" aria-hidden="true" /><span>Workflow boundary · can’t be removed</span></div>
          <SchemaEditor
            mode="schema"
            :model-value="boundarySchema"
            :reset-key="node.id"
            :surface="`workflow.boundary.${node.kind}`"
            :label="boundaryLabel"
            @change="commitBoundarySchema"
          />
          <p class="wf-panel-hint">
            {{ node.kind === 'start'
                ? 'Describe what someone provides when this Workflow starts.'
                : node.kind === 'finish'
                  ? 'Describe what a successful run returns.'
                  : 'Describe what a failed run returns.' }}
          </p>
        </template>

        <template v-if="isBlock">
          <template v-if="runnerReview">
            <p class="wf-panel-hint">Review goes to the person running this Flow.</p>
            <p v-if="savedAssignee" class="wf-panel-hint">This step has a saved assignee from an earlier version.</p>
            <Button v-if="savedAssignee" severity="secondary" text @click="useFlowRunner">Use Flow runner</Button>
          </template>
          <div v-if="blockWc" class="wf-mod-panel">
            <div class="wf-mod-panel-bar">
              <span class="wf-mod-panel-title">{{ def.label }} Configuration</span>
              <span v-if="blockModuleLabel" class="wf-mod-panel-pill">{{ blockModuleLabel }}</span>
            </div>
            <div class="wf-mod-panel-inner">
              <WcMount :tag="blockWc" :schema="blockConfigSchema(node.ref)" :config="nodeConfig" @change="onConfigChange" />
            </div>
          </div>
          <template v-else-if="extPicker">
            <div class="wf-panel-label">{{ isToolBlock ? 'Fixed input overrides' : (extPicker.title || 'Configuration') }}</div>
            <p v-if="isToolBlock" class="wf-panel-hint">
              Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data.
            </p>
            <WcMount :tag="extPicker.tag" :schema="extPicker.schema" :config="nodeConfig" :attrs="{ value: nodeConfig }" @change="onPickerChange" />
          </template>
          <template v-if="!blockWc && extFormSchema">
            <div v-if="!extPicker" class="wf-panel-label">{{ isToolBlock ? 'Fixed input overrides' : 'Configuration' }}</div>
            <p v-if="isToolBlock && !extPicker" class="wf-panel-hint">
              Optional fixed values override matching inputs from the connection. Leave them empty to use incoming data.
            </p>
            <ConfigAssist
              :workflow-id="workflowId"
              :reset-key="node.id"
              :config-schema="extFormSchema as Record<string, unknown>"
              :current-config="extAssistConfig"
              :upstream-schema="nodeUpstreamSchema"
              @accept="replaceExtFormConfig"
              @undo="replaceExtFormConfig"
            />
            <WcMount :tag="SCHEMA_FORM_TAG" :schema="extFormSchema" :config="nodeConfig" @change="onConfigChange" />
          </template>
        </template>

        <template v-if="isFlowKind(node.kind)">
          <div class="wf-panel-label">Workflow</div>
          <FlowPicker
            :workflow-id="props.workflowId"
            :selected-id="selectedFlowId"
            :upstream-schema="props.nodeUpstreamSchema"
            @select="onFlowSelect"
          />
          <p class="wf-panel-hint">{{ FLOW_HINT }}</p>
        </template>

        <LogicNodePanel
          v-if="isLogicKind"
          :workflow-id="workflowId"
          :node="node"
          :upstream-schema="nodeUpstreamSchema"
          :combine-branch-conflict="combineBranchConflict"
          @update-node="(p) => emit('update-node', p)"
        />

        <div v-if="nodeOutEdges && nodeOutEdges.length" class="wf-ins-card">
          <div class="wf-ins-card-title">Connected Ports</div>
          <button
            v-for="conn in nodeOutEdges"
            :key="conn.edgeId"
            type="button"
            class="wf-ins-kv wf-ins-kv--btn"
            @click="emit('select-edge', conn.edgeId)"
          >
            <span>{{ conn.portLabel }}</span>
            <code :class="conn.tone === 'err' && 'is-err'">→ {{ conn.targetTitle }}</code>
          </button>
        </div>
      </div>

      <!-- TAB 2: Input -->
      <div v-show="activeTab === 'input'" class="wf-ins-pane" role="tabpanel" aria-label="Input">
        <div class="wf-ins-card">
          <div class="wf-ins-card-title">
            <span>Upstream Input Payload</span>
            <span v-if="upstreamSourceTitle" class="wf-ins-card-meta">{{ upstreamSourceTitle }}</span>
          </div>
          <JsonHighlight v-if="inputPreview != null" :text="stringifyPayload(inputPreview)" />
          <p v-else class="wf-panel-hint">Run this workflow or pin an upstream step’s sample output to preview incoming data here.</p>
        </div>

        <div class="wf-ins-card">
          <div class="wf-ins-card-title">Expected Upstream Fields</div>
          <template v-if="upstreamSchemaRows.length">
            <div v-for="row in upstreamSchemaRows" :key="row.key" class="wf-ins-kv">
              <span>{{ row.key }}</span>
              <code>{{ row.type }}</code>
            </div>
          </template>
          <p v-else class="wf-panel-hint">No typed upstream fields declared yet.</p>
        </div>
      </div>

      <!-- TAB 3: Output + Pin sample output -->
      <div v-show="activeTab === 'output'" class="wf-ins-pane" role="tabpanel" aria-label="Output">
        <div class="wf-pin-bar">
          <div class="wf-pin-bar-txt">
            <strong>{{ hasPinnedOutput ? 'Test output pinned' : 'Pin test output' }}</strong>
            <small>{{ hasPinnedOutput ? 'Saved locally for inspecting this step and downstream Input tabs while editing. Test runs still execute every step.' : 'Save a local sample output to inspect here and in downstream Input tabs while editing.' }}</small>
          </div>
          <button
            type="button"
            class="wf-pin-btn"
            :class="hasPinnedOutput && 'is-pinned'"
            @click="handlePinButton"
          >
            <Icon :icon="hasPinnedOutput ? 'tabler:pin-filled' : 'tabler:pin'" aria-hidden="true" />
            <span>{{ hasPinnedOutput ? 'Pinned' : 'Pin data' }}</span>
          </button>
        </div>

        <div v-if="pinDraftOpen" class="wf-ins-card">
          <div class="wf-ins-card-title">Pin JSON Snapshot</div>
          <textarea v-model="pinDraftText" class="wf-pin-textarea wf-mono" rows="6" aria-label="Pinned test output JSON" />
          <p v-if="pinDraftError" class="wf-pin-err">{{ pinDraftError }}</p>
          <div class="wf-pin-actions">
            <Button size="small" severity="secondary" outlined @click="pinDraftOpen = false">Cancel</Button>
            <Button size="small" @click="savePinDraft">Save pin</Button>
          </div>
        </div>

        <div class="wf-ins-card">
          <div class="wf-ins-card-title">
            <span>{{ hasPinnedOutput ? 'Pinned Output Snapshot' : 'Last Run Output' }}</span>
          </div>
          <JsonHighlight v-if="outputPreview != null" :text="stringifyPayload(outputPreview)" />
          <p v-else class="wf-panel-hint">No output recorded yet. Run the workflow or click Pin data to seed a test snapshot.</p>
        </div>

        <div v-if="outputSchemaRows.length" class="wf-ins-card">
          <div class="wf-ins-card-title">Output Schema</div>
          <div v-for="row in outputSchemaRows" :key="row.key" class="wf-ins-kv">
            <span>{{ row.key }}</span>
            <code>{{ row.type }}</code>
          </div>
        </div>

        <div class="wf-ins-card">
          <div class="wf-ins-card-title">Error Payload Schema</div>
          <div v-for="row in errorSchemaRows" :key="row.key" class="wf-ins-kv">
            <span>{{ row.key }}</span>
            <code>{{ row.type }}</code>
          </div>
        </div>
      </div>

      <!-- TAB 4: Retries & Failure Routing -->
      <div v-show="activeTab === 'retries'" class="wf-ins-pane" role="tabpanel" aria-label="Retries">
        <RetryPolicyPanel
          v-if="node && supportsRetries && execution"
          :key="node.id"
          :node="node"
          :execution="execution"
          @update-node="(p) => emit('update-node', p)"
        />
        <div v-else class="wf-ins-card">
          <div class="wf-ins-card-title">Retry Policy</div>
          <p class="wf-panel-hint">This step executes without configurable retry overrides.</p>
        </div>

        <div class="wf-ins-card">
          <div class="wf-ins-card-title">Failure Routing</div>
          <div class="wf-ins-kv">
            <span>On Failed</span>
            <code v-if="failedEdge" class="is-ok">→ {{ failedEdge.targetTitle }}</code>
            <code v-else class="is-warn">Unwired</code>
          </div>
        </div>
      </div>

      <div v-if="isPinned" class="wf-panel-foot">
        <p class="wf-panel-hint wf-panel-pinned-note"><Icon icon="tabler:lock" aria-hidden="true" /><span>This step is required and can’t be deleted.</span></p>
      </div>
      <div v-else class="wf-panel-foot">
        <Button severity="danger" outlined @click="emit('remove-node')"><Icon icon="tabler:trash" aria-hidden="true" /><span>Delete step</span></Button>
      </div>
    </template>

    <!-- Edge -->
    <EdgePanel
      v-else-if="edge"
      :workflow-id="props.workflowId"
      :edge="edge"
      :edge-upstream-schema="edgeUpstreamSchema"
      :edge-downstream-schema="edgeDownstreamSchema"
      :source-title="edgeSourceTitle"
      :target-title="edgeTargetTitle"
      @update-edge="(p) => emit('update-edge', p)"
      @remove-edge="emit('remove-edge')"
    />

    <!-- Note / frame -->
    <NotePanel
      v-else-if="note"
      :note="note"
      @update-note="(p) => emit('update-note', p)"
      @remove-note="emit('remove-note')"
    />
  </aside>
</template>
