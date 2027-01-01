<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { proxyRefs, toRef } from 'vue'
import Button from 'primevue/button'
import ConfirmDialog from 'primevue/confirmdialog'
import Drawer from 'primevue/drawer'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import Tag from 'primevue/tag'
import Toast from 'primevue/toast'
import { VueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import { Icon } from '@iconify/vue'
import Palette from '../catalog/Palette.vue'
import RunNodeOutput from '../runs/RunNodeOutput.vue'
import RunsPanel from '../runs/RunsPanel.vue'
import RunGone from '../runs/RunGone.vue'
import VersionHistoryPanel from '../runs/VersionHistoryPanel.vue'
import PublishedRunPanel from '../panels/PublishedRunPanel.vue'
import AddTriggerPanel from '../panels/AddTriggerPanel.vue'
import NodeConfigPanel from '../panels/NodeConfigPanel.vue'
import RunWithInputDialog from './RunWithInputDialog.vue'
import EdgeIntentPopover from './EdgeIntentPopover.vue'
import AutoMapReveal from './AutoMapReveal.vue'
import CanvasToolbar from './CanvasToolbar.vue'
import ConnectionEditorDialog from './ConnectionEditorDialog.vue'
import ConnectDropPicker from './ConnectDropPicker.vue'
import PortConnectionPopover from './PortConnectionPopover.vue'
import { relativeTime, runStatus, runStatusLabel, runVersionBadge, shortRunId } from '../runs/run-history'

const props = defineProps<{ workflowId: string; model: Record<string, any> }>()
const workflowId = props.workflowId
const model = proxyRefs(props.model)
const rootEl = toRef(model, 'rootEl')
const canvasEl = toRef(model, 'canvasEl')
const shareHost = toRef(model, 'shareHost')
const paneMenuEl = toRef(model, 'paneMenuEl')
const nodeMenuEl = toRef(model, 'nodeMenuEl')
// The drawer's request to hide is Escape; a press beside it closes it whole.
function closeOnMask(event: MouseEvent) {
  if (event.target === event.currentTarget) model.closeInspector()
}
const emit = defineEmits<{ (event: 'back'): void; (event: 'open-workflow', id: string, title: string): void }>()
</script>

<template>
  <div ref="rootEl" class="wf-canvas-root" :class="{ 'wf--run': model.runState.active || !!model.viewingRun }" tabindex="0" @keydown="model.onKeyDown">
    <ConfirmDialog group="node-delete" />
    <CanvasToolbar
      :workflow-title="model.workflowTitle"
      :workflow-folder="model.workflowFolder"
      :has-draft-changes="model.hasDraftChanges"
      :palette-open="model.paletteOpen"
      :count-label="model.countLabel"
      :can-undo="model.canUndo"
      :can-redo="model.canRedo"
      :viewing-run="!!model.viewingRun"
      :layout-dir="model.layoutDir"
      :runs-open="model.runsOpen"
      :run-active="model.runState.active"
      :sim-busy="model.simBusy"
      :published-version="model.publishedVersion"
      :export-busy="model.exportBusy"
      :history-open="model.historyOpen"
      :publish-busy="model.publishBusy"
      @back="emit('back')"
      @toggle-palette="model.togglePalette"
      @undo="model.runHistory('undo')"
      @redo="model.runHistory('redo')"
      @fit="model.fit"
      @auto-layout="model.runAutoLayout()"
      @toggle-direction="model.toggleDir"
      @edit-connections="model.openConnections"
      @toggle-runs="model.toggleRuns"
      @add-trigger="model.openAddTrigger"
      @share="model.openShare"
      @run="model.openSim"
      @run-published="model.openPublishedRun"
      @export="model.exportDefinition"
      @toggle-history="model.toggleHistory"
      @publish="model.doPublish"
    />
    <PublishedRunPanel v-if="model.publishedRunOpen" :workflow-id="workflowId" :published-version="model.publishedVersion" @close="model.closePublishedRun" />
    <ConnectionEditorDialog
      v-if="model.connectionsOpen"
      :sources="model.connectionSources"
      :targets="model.connectionTargets"
      :edges="model.connectionEdges"
      :target-handle="model.connectionTargetHandle"
      :disabled="!!model.viewingRun"
      @close="model.closeConnections"
      @create="model.createConnection"
      @remove="model.removeEdge"
    />

    <RunsPanel v-if="model.runsOpen" :rows="model.runRows" :loading="model.runsLoading" :error="model.runsError" @select="(row) => { model.closeRuns(); model.viewRun(row) }" @close="model.closeRuns" />
    <RunWithInputDialog
      v-if="model.simOpen"
      :schema="model.startInputSchema"
      :model-value="model.simInput"
      :reset-key="model.simInputKey"
      :has-fields="model.startHasFields"
      :valid="model.simInputValid"
      :error-message="model.simError"
      :can-run="model.canRunSimulate"
      @close="model.closeRunDialog"
      @run="model.runSimulate"
      @update:model-value="model.onSimInput"
      @valid="model.onSimValid"
    />
    <VersionHistoryPanel v-if="model.historyOpen" :workflow-id="workflowId" :definition-edit-seq="model.definitionEditSeq" :require-saved-edits="model.requireSavedEdits" @close="model.closeHistory" @restore="(id, title) => emit('open-workflow', id, title)" />

    <AddTriggerPanel v-if="model.addTriggerOpen" :workflow-id="workflowId" :published-version="model.publishedVersion" @close="model.closeAddTrigger" />
    <div v-if="model.shareOpen" ref="shareHost"></div>

    <ConnectDropPicker
      v-if="model.dropPicker"
      :items="model.catalog"
      :x="model.dropPicker.x"
      :y="model.dropPicker.y"
      @pick="model.dropPickerPick"
      @close="model.closeDropPicker"
    />

    <template v-if="model.paneMenu">
      <div class="wf-ctx-backdrop" @click="model.closePaneMenu" @contextmenu.prevent="model.closePaneMenu" />
      <div ref="paneMenuEl" class="wf-ctx" role="menu" tabindex="-1" :style="{ left: model.paneMenu.x + 'px', top: model.paneMenu.y + 'px' }" @keydown="model.onMenuKeyDown">
        <button class="wf-ctx-item" role="menuitem" @click="model.menuAddStep"><Icon icon="tabler:search" aria-hidden="true" /> Add step…</button>
        <button class="wf-ctx-item" role="menuitem" @click="model.menuAddNote"><Icon icon="tabler:note" aria-hidden="true" /> Add note</button>
        <button class="wf-ctx-item" role="menuitem" @click="model.menuAddFrame"><Icon icon="tabler:frame" aria-hidden="true" /> Add frame</button>
      </div>
    </template>

    <template v-if="model.nodeMenu">
      <div class="wf-ctx-backdrop" @click="model.closeNodeMenu" @contextmenu.prevent="model.closeNodeMenu" />
      <div ref="nodeMenuEl" class="wf-ctx" role="menu" aria-label="Step actions" tabindex="-1" :style="{ left: model.nodeMenu.x + 'px', top: model.nodeMenu.y + 'px' }" @keydown="model.onMenuKeyDown">
        <button type="button" class="wf-ctx-item" role="menuitem" :disabled="model.nodeMenuLocked" @click="model.nodeMenuCopy">
          <Icon icon="tabler:copy" aria-hidden="true" />
          <span>Copy</span>
          <kbd class="wf-ctx-kbd">⌘C</kbd>
        </button>
        <button type="button" class="wf-ctx-item" role="menuitem" :disabled="model.nodeMenuLocked" @click="model.nodeMenuDuplicate">
          <Icon icon="tabler:squares-diagonal" aria-hidden="true" />
          <span>Duplicate</span>
          <kbd class="wf-ctx-kbd">⌘D</kbd>
        </button>
        <div class="wf-ctx-sep" role="separator" />
        <button type="button" class="wf-ctx-item wf-ctx-item--danger" role="menuitem" :disabled="model.nodeMenuLocked" @click="model.nodeMenuDelete">
          <Icon icon="tabler:trash" aria-hidden="true" />
          <span>Delete</span>
          <kbd class="wf-ctx-kbd">⌫</kbd>
        </button>
      </div>
    </template>

    <Toast position="top-center" />

    <Message v-if="model.viewingRun" class="wf-banner wf-banner--run" :pt="{ content: { class: 'wf-run-notice-content' }, text: { class: 'wf-run-notice-body' } }" severity="info" :closable="false">
      <Tag class="wf-run-version-tag" :severity="runVersionBadge(model.viewingRun.flow_ref?.version ?? 0).kind === 'published' ? 'secondary' : 'warn'" :value="runVersionBadge(model.viewingRun.flow_ref?.version ?? 0).label" :title="runVersionBadge(model.viewingRun.flow_ref?.version ?? 0).title" />
      <span class="wf-run-notice-text" :title="`Viewing run ${shortRunId(model.viewingRun.run_id)} · ${runStatusLabel(runStatus(model.viewingRun))} · started ${relativeTime(model.viewingRun.started_at)} — read-only.`">Viewing run {{ shortRunId(model.viewingRun.run_id) }} · {{ runStatusLabel(runStatus(model.viewingRun)) }} · started {{ relativeTime(model.viewingRun.started_at) }} — read-only.</span>
      <Button class="wf-run-notice-action" @click="model.stopRun">Back to editing</Button>
    </Message>

    <RunGone v-if="model.runGone" class="wf-banner">
      <button type="button" class="kx-notice-action" @click="model.runGone = false">Close</button>
    </RunGone>

    <Message v-if="model.error" class="wf-banner wf-banner--error" :pt="{ content: { class: 'wf-err-content' } }" severity="error" closable @close="model.error = ''">
      <span>{{ model.errorView.message }}</span>
      <span v-if="model.errorView.code" class="wf-err-code">{{ model.errorView.code }}</span>
    </Message>

    <div class="wf-body">
      <Palette
        v-if="model.paletteOpen && !model.viewingRun"
        :items="model.catalog"
        :loading="model.catalogLoading || (model.loading && !model.documentReady)"
        :errors="model.catalogErrors"
        @place="model.placeItem"
        @place-note="() => model.placeNote()"
        @place-frame="() => model.placeFrame()"
      />

      <main ref="canvasEl" class="wf-canvas" :class="{ 'wf--space-pan': model.spacePanning }" @drop="model.onDrop" @dragover="model.onDragOver" @mousemove="model.onCanvasMouseMove">
        <svg v-if="model.dragGuideScreen && (model.dragGuideScreen.x != null || model.dragGuideScreen.y != null)" class="wf-snap-guides" aria-hidden="true">
          <line v-if="model.dragGuideScreen.x != null" class="wf-snap-guide" :x1="model.dragGuideScreen.x" y1="0" :x2="model.dragGuideScreen.x" y2="100%" />
          <line v-if="model.dragGuideScreen.y != null" class="wf-snap-guide" x1="0" :y1="model.dragGuideScreen.y" x2="100%" :y2="model.dragGuideScreen.y" />
        </svg>

        <VueFlow
          :id="model.flowId"
          v-model:nodes="model.flowNodes"
          v-model:edges="model.flowEdges"
          :node-types="model.nodeTypes"
          :edge-types="model.edgeTypes"
          :connection-line-style="model.connectLineStyle()"
          :is-valid-connection="model.isValidConnection"
          :only-render-visible-elements="true"
          :edges-updatable="!model.viewingRun"
          :selection-key-code="model.spacePanning ? null : 'Shift'"
          :multi-selection-key-code="'Shift'"
          :delete-key-code="null"
          :nodes-focusable="true"
          :edges-focusable="true"
          aria-label="Workflow graph"
          :zoom-on-double-click="false"
          :snap-to-grid="true"
          :snap-grid="[16, 16]"
          :min-zoom="0.1"
          :max-zoom="3"
          :connection-radius="40"
          class="wf-flow"
          @node-click="model.onNodeClick"
          @edge-click="model.onEdgeClick"
          @pane-click="model.onPaneClick"
          @pane-context-menu="model.onPaneContextMenu"
          @node-context-menu="model.onNodeContextMenu"
          @connect-start="model.onConnectStart"
          @connect="model.onConnect"
          @edge-update="model.onEdgeUpdate"
          @connect-end="model.onConnectEnd"
          @node-drag-start="model.onNodeDragStart"
          @node-drag="model.onNodeDrag"
          @node-drag-stop="model.onNodeDragStop"
          @edge-mouse-enter="model.onEdgeMouseEnter"
          @edge-mouse-leave="model.onEdgeMouseLeave"
          @move="model.onViewportMove"
        >
          <Background pattern-color="var(--wf-dot)" :gap="20" :size="1.25" />
          <Controls position="bottom-left" :show-interactive="false" />
          <MiniMap v-if="!model.inspectorVisible" position="bottom-right" :pannable="true" :zoomable="true" :width="150" :height="96" node-color="var(--wf-minimap-node)" />
        </VueFlow>

        <div v-if="model.dragHudText" class="wf-drag-hud" role="status" aria-live="polite">{{ model.dragHudText }}</div>

        <PortConnectionPopover
          v-if="model.portPopoverModel"
          :node-id="model.portPopoverModel.nodeId"
          :port-id="model.portPopoverModel.portId"
          :port-label="model.portPopoverModel.portLabel"
          :tone="model.portPopoverModel.tone"
          :connections="model.portPopoverModel.connections"
          :route-targets="model.portPopoverModel.routeTargets"
          :quick-steps="model.portPopoverModel.quickSteps"
          :left="model.portPopoverModel.left"
          :top="model.portPopoverModel.top"
          :caret-side="model.portPopoverModel.caretSide"
          :read-only="!!model.viewingRun"
          @close="model.closePortPopover"
          @jump-node="model.portJumpToNode"
          @edit-edge="model.portEditEdge"
          @disconnect-edge="model.portDisconnectEdge"
          @connect-existing="model.portConnectExisting"
          @insert-step="model.portInsertStep"
        />

        <div v-if="model.isEmpty" class="wf-empty-canvas">
          <div class="wf-empty-flow" aria-hidden="true">
            <span class="wf-gnode wf-gnode--start"></span>
            <span class="wf-gwire"></span>
            <span class="wf-gnode wf-gnode--block"></span>
            <span class="wf-gwire"></span>
            <span class="wf-gnode wf-gnode--block"></span>
          </div>
          <p class="wf-empty-title">Add your first step</p>
          <p class="wf-empty-sub">Drag a Start or Block from the left — or press ⌘K to search.</p>
        </div>

        <div v-if="model.viewingRun && model.failedNode" class="wf-run-fail-strip" role="status">
          <Icon icon="tabler:alert-triangle" aria-hidden="true" />
          <span class="wf-run-fail-strip-txt"><strong>{{ model.failedNodeTitle }}</strong> failed<span v-if="model.failedReason">: {{ model.failedReason }}</span>.</span>
          <Button severity="secondary" outlined @click="model.openFailedDetails"><Icon icon="tabler:list-search" aria-hidden="true" /><span>View details</span></Button>
        </div>

        <div v-if="model.connectStatus && model.connectStatus !== 'neutral' && model.connectHintPosition" class="wf-connect-hint" :class="`is-${model.connectStatus}`" :style="{ left: model.connectHintPosition.left + 'px', top: model.connectHintPosition.top + 'px' }">
          <Icon :icon="model.connectStatus === 'ok' ? 'tabler:plug-connected' : model.connectStatus === 'warn' ? 'tabler:wand' : 'tabler:plug-connected-x'" aria-hidden="true" />
          <span>{{ model.connectStatus === 'ok' ? 'Compatible' : model.connectStatus === 'warn' ? (model.connectMessage || 'Needs a mapping') : (model.connectMessage || 'Incompatible') }}</span>
        </div>

        <AutoMapReveal
          v-for="a in model.autoMapAnchored"
          :key="a.id"
          :entry="a.entry"
          :style="{ left: a.left + 'px', top: a.top + 'px', visibility: a.placed ? 'visible' : 'hidden', '--wf-overlay-max-height': a.maxHeight + 'px' }"
          @measure="model.measureAuto(a.id, $event)"
          @open="model.openAutoMapped"
          @dismiss="model.dismissAutoMapped"
        />
        <EdgeIntentPopover
          v-if="model.pendingEdge && model.pendingAnchor"
          :key="model.pendingEdge.id"
          :workflow-id="workflowId"
          :edge="model.pendingEdge"
          :available-steps="model.availableSteps"
          :style="{ left: model.pendingAnchor.left + 'px', top: model.pendingAnchor.top + 'px', visibility: model.pendingOverlaySize ? 'visible' : 'hidden', '--wf-overlay-max-height': model.pendingAnchor.maxHeight + 'px' }"
          @measure="model.measurePending"
          @accept="model.acceptPending"
          @suggest-node="model.showSuggestedNode"
          @open-mapper="model.openPendingMapper"
          @dismiss="model.dismissPending"
        />

        <div v-if="model.loading" class="wf-canvas-loading"><ProgressSpinner class="wf-status-spinner" stroke-width="4" aria-label="Loading workflow canvas" /></div>
      </main>

      <Button v-if="!model.panelOpen && (model.hasSelection || model.viewingRun)" class="wf-panel-rail" text rounded severity="secondary" title="Show inspector" aria-label="Show inspector" @click="model.openInspector"><Icon icon="tabler:chevron-left" aria-hidden="true" /></Button>
      <Drawer
        v-if="model.narrowEditor"
        class="wf-inspector-drawer"
        :visible="model.inspectorVisible"
        position="right"
        :modal="true"
        :dismissable="false"
        :pt="{ mask: { onMousedown: closeOnMask } }"
        :close-on-escape="true"
        :show-close-icon="false"
        :style="{ width: 'min(356px, calc(100vw - 44px))' }"
        aria-label="Workflow inspector"
        @update:visible="(visible) => { if (!visible) model.leaveInspectorLevel() }"
      >
        <RunNodeOutput
          v-if="model.viewingRun"
          :workflow-id="workflowId"
          :run="model.viewingRun"
          :node="model.selectedNode"
          :node-status="model.selectedRunStatus"
          :node-headers="model.viewingNodeHeaders"
          :pinned-output="model.selectedNodeHasPinnedOutput"
          :answer-route="model.selectedRunAnswerRoute"
          @close="model.leaveInspectorLevel"
          @exit-run="model.stopRun"
          @rerun="model.rerunSameInput(model.viewingRun)"
          @toggle-pin="model.togglePinOutput"
          @select-node="model.focusNode"
        />
        <NodeConfigPanel
          v-else-if="model.hasSelection"
          :workflow-id="workflowId"
          :node="model.selectedNode"
          :edge="model.selectedEdge"
          :note="model.selectedNote"
          :catalog="model.catalog"
          :edge-upstream-schema="model.selectedEdgeUpstream"
          :edge-downstream-schema="model.selectedEdgeDownstream"
          :edge-source-title="model.selectedEdgeSourceTitle"
          :edge-target-title="model.selectedEdgeTargetTitle"
          :node-upstream-schema="model.selectedNodeUpstream"
          :combine-branch-conflict="model.selectedCombineConflict"
          :node-out-edges="model.selectedNodeOutEdges"
          :has-pinned-output="model.selectedNodeHasPinnedOutput"
          :pinned-output="model.selectedNodePinnedOutput"
          :upstream-source-title="model.selectedNodeUpstreamTitle"
          :upstream-pinned-output="model.selectedNodeUpstreamPinnedOutput"
          :latest-run-input="model.selectedNodeLatestInput"
          :latest-run-output="model.selectedNodeLatestOutput"
          @update-node="model.updateNode"
          @remove-node="model.removeSelectedNode"
          @update-edge="model.updateEdge"
          @remove-edge="model.removeSelectedEdge"
          @update-note="model.updateNote"
          @remove-note="model.removeSelectedNote"
          @close="model.clearSelection"
          @toggle-pin="model.togglePinOutput"
          @select-node="(id) => model.select('node', id)"
          @select-edge="(id) => model.select('edge', id)"
        />
      </Drawer>
      <template v-else>
        <RunNodeOutput
          v-if="model.panelOpen && model.viewingRun"
          :workflow-id="workflowId"
          :run="model.viewingRun"
          :node="model.selectedNode"
          :node-status="model.selectedRunStatus"
          :node-headers="model.viewingNodeHeaders"
          :pinned-output="model.selectedNodeHasPinnedOutput"
          :answer-route="model.selectedRunAnswerRoute"
          @close="model.leaveInspectorLevel"
          @exit-run="model.stopRun"
          @rerun="model.rerunSameInput(model.viewingRun)"
          @toggle-pin="model.togglePinOutput"
          @select-node="model.focusNode"
        />
        <NodeConfigPanel
          v-else-if="model.panelOpen && model.hasSelection"
          :workflow-id="workflowId"
          :node="model.selectedNode"
          :edge="model.selectedEdge"
          :note="model.selectedNote"
          :catalog="model.catalog"
          :edge-upstream-schema="model.selectedEdgeUpstream"
          :edge-downstream-schema="model.selectedEdgeDownstream"
          :edge-source-title="model.selectedEdgeSourceTitle"
          :edge-target-title="model.selectedEdgeTargetTitle"
          :node-upstream-schema="model.selectedNodeUpstream"
          :combine-branch-conflict="model.selectedCombineConflict"
          :node-out-edges="model.selectedNodeOutEdges"
          :has-pinned-output="model.selectedNodeHasPinnedOutput"
          :pinned-output="model.selectedNodePinnedOutput"
          :upstream-source-title="model.selectedNodeUpstreamTitle"
          :upstream-pinned-output="model.selectedNodeUpstreamPinnedOutput"
          :latest-run-input="model.selectedNodeLatestInput"
          :latest-run-output="model.selectedNodeLatestOutput"
          @update-node="model.updateNode"
          @remove-node="model.removeSelectedNode"
          @update-edge="model.updateEdge"
          @remove-edge="model.removeSelectedEdge"
          @update-note="model.updateNote"
          @remove-note="model.removeSelectedNote"
          @close="model.clearSelection"
          @toggle-pin="model.togglePinOutput"
          @select-node="(id) => model.select('node', id)"
          @select-edge="(id) => model.select('edge', id)"
        />
      </template>
    </div>
  </div>
</template>
