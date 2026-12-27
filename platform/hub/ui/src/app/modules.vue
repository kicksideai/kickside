<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Select from 'primevue/select'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import KxContextMenu, { type KxMenuItem } from '@kickside/ui-kit/KxContextMenu.vue'
import KxSearchField from '@kickside/ui-kit/KxSearchField.vue'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import AnchoredPanel from '@widgets/app/AnchoredPanel.vue'
import { isAppModule, moduleKey, resolvedDependencyVersion } from '../lib.ts'
import type { InstalledRow } from './modules-page.types.ts'
import { useModulesPage } from './useModulesPage.ts'
import InstallDialog from './InstallDialog.vue'
import ModuleCard from './ModuleCard.vue'
import ModuleDetailView from './ModuleDetailView.vue'
import FirstBootStatus from './FirstBootStatus.vue'
import HubTokenPanel from './HubTokenPanel.vue'

const page = useModulesPage()
const {
  LABEL, UNINSTALL_MIGRATION_OPTIONS,
  initialLoading, accessDenied, statusBanner,
  hubConnected, hubError, hubTokenExpired, hubTokenActionLabel, showTokenPanel,
  selected, openDetail,
  installed, installedFilter, installedKindFilter, installedTotal,
  updateScanLoading, scanProgress, updateStage, updateOperationTitle,
  updateStepCounter, updateProgressPercent, updateReassurance, updateElapsedSec, updateProgressLabel,
  updateAllRunning, updatingComponent, updateBusy, updateAllError, availableUpdates,
  installedLoading, installedError, installedOpen, catalog, catalogLoading, catalogError,
  browseFilter, sortBy, availableItems, featured, sortedItems, visibleInstalled,
  catalogItemFor, installedAccent, installedIcon, installedIsRoot, installedIsPrivate, installedRole,
  installedSummary, installedCanUpdate, installedUpdateDisabledReason,
  installedCanUninstall, installedUninstallDisabledReason, installedMigrationSummary,
  updateInfoForDep, updateStatusLabel, updateStatusIcon, updateStatusBusy,
  scanInstalledUpdates, updateInstalledDependency, updateAllAvailable, refreshAll,
  installTarget, closeInstallDialog, onInstallChanged, openUpdateDialog,
  uninstallDialogOpen, uninstallDep, uninstallPolicy, uninstallRunning,
  uninstallPreviewLoading, uninstallPreview, uninstallExecution, uninstallCode,
  uninstallError, uninstallRequiredBy, uninstallBlockedReason, uninstallActionBlockedReason,
  uninstallPhase, uninstallElapsedSec, installRun, installsLocked,
  openUninstallDialog, previewUninstall, executionStepLabel, runUninstall,
} = page

// The page has one primary action: look for updates, then apply what the scan found. The rest is in the menu.
const offersUpdateAll = computed(() => updateAllRunning.value || availableUpdates.value.length > 0)

function showsUpdate(dep: InstalledRow): boolean {
  const info = updateInfoForDep(dep)
  return Boolean(info && info.status !== 'current')
}

// KxContextMenu opens at a point; its width puts the menu under the button, ending at the same edge.
const MENU_WIDTH = 168
const moreEl = ref<HTMLElement | null>(null)
const menuAt = ref<{ x: number; y: number } | null>(null)
const menuItems = computed<KxMenuItem[]>(() => [
  { label: 'Refresh', action: () => { void refreshAll() }, disabled: installedLoading.value || catalogLoading.value },
  ...(offersUpdateAll.value
    ? [{ label: 'Scan updates again', action: () => { void scanInstalledUpdates() }, disabled: updateScanLoading.value || updateBusy.value || installedLoading.value }]
    : []),
  { label: hubTokenActionLabel.value, action: openTokenPanel },
])

function openMenu() {
  const box = moreEl.value?.getBoundingClientRect()
  if (box) menuAt.value = { x: box.right - MENU_WIDTH, y: box.bottom + 4 }
}

function openTokenPanel() {
  showTokenPanel.value = true
}
</script>

<template>
  <div class="km">
    <div v-if="statusBanner" class="km-banner" :class="statusBanner.kind === 'ok' ? 'km-banner-ok' : 'km-banner-err'">{{ statusBanner.message }}</div>

    <div v-if="initialLoading" class="km-loading km-center km-initial-loading" role="status" aria-live="polite">
      <Icon icon="tabler:loader-2" class="km-i spin" aria-hidden="true" /> Loading modules…
    </div>

    <div v-else-if="accessDenied" class="km-denied">
      <div class="km-denied-box">
        <Icon icon="tabler:lock" class="km-denied-icon" aria-hidden="true" />
        <p class="km-denied-title">Admins only</p>
        <p class="km-denied-sub">You need admin access to manage modules.</p>
      </div>
    </div>

    <div v-else class="km-scroll">
      <!-- ───────────────────────── Detail view — the module page (hub layout) ───────────────────────── -->
      <ModuleDetailView v-if="selected" :page="page" />

      <!-- ───────────────────────── List view ───────────────────────── -->
      <div v-else class="km-list">
        <FirstBootStatus :run="installRun.run.value" :run-rows="installRun.rows.value" />
        <!-- Discovery: the tagged catalog. The System tab already titles this
             "Modules", so no in-component section title — just the toolbar. -->
        <section>
          <div class="km-controls km-sec-bar-toolbar">
            <KxSearchField v-model="browseFilter" class="km-filter" placeholder="Filter…" />
            <Select
              v-model="sortBy"
              class="km-sort"
              :options="[
                { label: 'Top downloads', value: 'downloads' },
                { label: 'Name A→Z', value: 'name' },
                { label: 'Recently updated', value: 'recent' },
              ]"
              option-label="label"
              option-value="value"
              aria-label="Sort modules"
            />
            <div class="km-actions">
              <span class="km-actions-note">{{ availableUpdates.length ? `${availableUpdates.length} update${availableUpdates.length === 1 ? '' : 's'} available` : `${installedTotal} installed` }}</span>
              <Button v-if="offersUpdateAll" size="small" :disabled="installsLocked || updateBusy || updateScanLoading" @click="updateAllAvailable">
                <Icon :icon="updateAllRunning ? 'tabler:loader-2' : 'tabler:download'" :class="['km-i', updateAllRunning && 'spin']" aria-hidden="true" /> Update all
              </Button>
              <Button v-else size="small" :disabled="updateScanLoading || updateBusy || installedLoading || installedTotal === 0" @click="scanInstalledUpdates">
                <Icon :icon="updateScanLoading ? 'tabler:loader-2' : 'tabler:refresh-dot'" :class="['km-i', updateScanLoading && 'spin']" aria-hidden="true" /> {{ updateScanLoading && scanProgress ? `Scanning ${scanProgress.done} / ${scanProgress.total}…` : 'Scan updates' }}
              </Button>
              <span ref="moreEl" class="km-more">
                <Button size="small" severity="secondary" outlined aria-label="More module actions" title="More module actions" aria-haspopup="menu" :aria-expanded="Boolean(menuAt)" @click="openMenu">
                  <template #icon="{ class: iconClass }"><Icon icon="tabler:dots" :class="iconClass" aria-hidden="true" /></template>
                </Button>
              </span>
            </div>
          </div>

          <div v-if="(updateScanLoading || updateBusy) && updateProgressLabel" class="km-msg km-msg-info km-progress-card inst-progress">
            <div class="km-progress-head">
              <Icon icon="tabler:loader-2" class="km-i spin" aria-hidden="true" />
              <div class="km-progress-live" role="status" aria-live="polite">
                <span v-if="updateOperationTitle" class="km-progress-title">{{ updateOperationTitle }}</span>
                <span class="km-progress-stage">{{ updateProgressLabel }}</span>
                <span v-if="updateStepCounter" class="hub-tag kx-tag-sm km-progress-step">Step {{ updateStepCounter.index }}/{{ updateStepCounter.total }}</span>
              </div>
              <span v-if="updateElapsedSec > 0" class="km-elapsed" aria-hidden="true">{{ updateElapsedSec }}s</span>
            </div>
            <div class="km-progress-track" role="progressbar" :aria-label="updateProgressLabel" :aria-valuenow="updateProgressPercent ?? undefined" aria-valuemin="0" aria-valuemax="100">
              <div class="km-progress-fill" :class="{ indeterminate: updateProgressPercent === null }" :style="updateProgressPercent !== null ? { width: `${updateProgressPercent}%` } : undefined" />
            </div>
            <div v-if="updateReassurance" class="km-progress-hint" role="status" aria-live="polite">{{ updateReassurance }}</div>
          </div>

          <div v-if="updateAllError" :class="['km-msg', updateAllError.kind === 'warn' ? 'km-msg-warn' : 'km-msg-err']" role="alert">
            <Icon :icon="updateAllError.kind === 'warn' ? 'tabler:alert-triangle' : 'tabler:alert-circle'" class="km-i" aria-hidden="true" />
            <span>{{ updateAllError.message }} <code v-if="updateAllError.code">({{ updateAllError.code }})</code></span>
          </div>

          <div v-if="hubError" class="km-msg km-msg-err">{{ hubError }}</div>

          <div v-if="!hubConnected && hubTokenExpired" class="km-msg km-msg-warn">
            <span>Your Wippy Hub token is expired.</span>
            <Button size="small" severity="secondary" outlined @click="openTokenPanel">Replace token</Button>
          </div>

          <div v-if="catalogError" class="km-msg km-msg-err">{{ catalogError }}</div>

          <div v-if="catalogLoading || installedLoading" class="km-loading km-center" role="status">
            <Icon icon="tabler:loader-2" class="km-i spin" aria-hidden="true" /> Loading the catalog…
          </div>

          <template v-else-if="availableItems.length > 0">
            <div v-if="featured.length">
              <div class="hub-section-head">
                <Icon icon="tabler:flame" class="km-i km-flame" aria-hidden="true" />
                <span class="hub-section-title">Most popular</span>
                <span class="hub-section-sub">by downloads</span>
              </div>
              <div class="mod-grid">
                <div class="mod-list">
                  <ModuleCard v-for="m in featured" :key="moduleKey(m)" class="feat-card" :module="m" @open="openDetail(m)" />
                </div>
              </div>
            </div>

            <!-- Always headed, so the count is always visible. -->
            <div>
              <div class="hub-section-head">
                <Icon icon="tabler:apps" class="km-i km-accent" aria-hidden="true" />
                <span class="hub-section-title">{{ featured.length ? 'All modules' : 'Available' }}</span>
                <span class="hub-section-sub">{{ availableItems.length }} available</span>
              </div>
              <div class="mod-grid">
                <div class="mod-list">
                  <ModuleCard v-for="m in sortedItems" :key="moduleKey(m)" class="mod-card" :module="m" @open="openDetail(m)" />
                </div>
              </div>
            </div>
          </template>

          <EmptyState
            v-else-if="!catalogError && catalog.length === 0"
            class="km-empty"
            icon="tabler:package-off"
            :title="`No modules tagged ${LABEL} are published yet`"
            :hint="hubConnected ? undefined : 'Private modules show once a Hub token is set.'"
            :cta="hubConnected ? undefined : 'Set Hub token'"
            @cta="openTokenPanel"
          />
          <EmptyState v-else-if="!catalogError && browseFilter" class="km-empty" icon="tabler:filter-off" title="No available modules match this filter" />
          <EmptyState v-else-if="!catalogError" class="km-empty" icon="tabler:circle-check" title="Every available module is installed" hint="Manage them under Installed below." />
        </section>

        <!-- Installed modules stay out of discovery, but remain immediately visible. -->
        <section v-if="installed.length > 0 || installedError" class="km-installed">
          <button class="km-collapse-head" :aria-expanded="installedOpen" @click="installedOpen = !installedOpen">
            <Icon :icon="installedOpen ? 'tabler:chevron-down' : 'tabler:chevron-right'" class="km-i" aria-hidden="true" />
            <span class="km-h2">Installed</span>
            <span v-cut-title class="km-sub kx-cut">
              {{ visibleInstalled.length }}<template v-if="visibleInstalled.length !== installedTotal"> of {{ installedTotal }}</template>
              module{{ visibleInstalled.length === 1 ? '' : 's' }}
            </span>
            <span v-if="availableUpdates.length" class="hub-tag kx-tag-sm badge-warn">{{ availableUpdates.length }} update{{ availableUpdates.length === 1 ? '' : 's' }}</span>
          </button>

          <template v-if="installedOpen">
            <div v-if="installedError" class="km-msg km-msg-err km-mb">{{ installedError }}</div>

            <div v-if="installed.length > 0" class="inst-toolbar">
              <KxSearchField v-model="installedFilter" class="km-filter" placeholder="Search installed" />
              <Select
                v-model="installedKindFilter"
                class="km-sort"
                :options="[
                  { label: 'All installed', value: 'all' },
                  { label: 'Root only', value: 'root' },
                  { label: 'Transitive only', value: 'transitive' },
                  { label: 'Local replacements', value: 'local' },
                ]"
                option-label="label"
                option-value="value"
                aria-label="Filter installed modules"
              />
            </div>

            <div v-if="visibleInstalled.length > 0" class="inst-grid">
              <div class="inst-list">
                <button
                  v-for="dep in visibleInstalled"
                  :key="dep.id"
                  class="inst-row"
                  :class="showsUpdate(dep) && 'has-update'"
                  :style="{ '--accent': installedAccent(dep) }"
                  @click="openDetail(dep)"
                >
                  <span class="inst-icon"><Icon :icon="installedIcon(dep)" class="km-i" aria-hidden="true" /></span>
                  <span class="inst-main">
                    <span class="inst-head">
                      <span v-cut-title class="inst-name kx-cut">{{ dep.component }}</span>
                      <span v-if="isAppModule(catalogItemFor(dep.component))" class="hub-tag kx-tag-sm badge-app">app</span>
                      <span class="hub-tag kx-tag-sm" :class="installedIsRoot(dep) && 'inst-common badge-installed'">{{ installedRole(dep) }}</span>
                      <span v-if="installedIsPrivate(dep)" class="hub-tag kx-tag-sm badge-private" title="Private Hub module"><Icon icon="tabler:lock" aria-hidden="true" />private</span>
                      <span v-if="dep.source" class="hub-tag kx-tag-sm" :class="dep.source === 'hub' && 'inst-common'">{{ dep.source }}</span>
                      <span
                        v-if="showsUpdate(dep)"
                        class="hub-tag kx-tag-sm inst-update"
                        :class="updateInfoForDep(dep)?.status"
                        :title="updateInfoForDep(dep)?.message || ''"
                      >
                        <Icon :icon="updateStatusIcon(dep)" :class="updateStatusBusy(dep) && 'spin'" aria-hidden="true" />{{ updateStatusLabel(dep) }}
                      </span>
                    </span>
                    <span v-cut-title class="inst-text kx-cut">{{ installedSummary(dep) }}</span>
                    <span v-if="updateInfoForDep(dep)?.message" v-cut-title class="inst-update-msg kx-clamp-2">{{ updateInfoForDep(dep)?.message }}</span>
                  </span>
                  <span class="hub-tag kx-tag-sm inst-ver">{{ resolvedDependencyVersion(dep) }}</span>
                  <span class="inst-migs">{{ installedMigrationSummary(dep) }}</span>
                  <div class="inst-actions">
                    <button
                      v-if="updateInfoForDep(dep)?.status === 'available' || updateStatusBusy(dep)"
                      class="km-icon-btn"
                      :disabled="installsLocked || updateStatusBusy(dep) || updateBusy || updateScanLoading"
                      :aria-label="`Update ${dep.component}`"
                      @click.stop="updateInstalledDependency(dep)"
                    >
                      <Icon :icon="updateStatusIcon(dep)" :class="['km-i', updateStatusBusy(dep) && 'spin']" aria-hidden="true" />
                    </button>
                    <button v-else-if="installedCanUpdate(dep)" class="km-icon-btn" :disabled="installsLocked || updateBusy || updateScanLoading" :aria-label="`Open update planner for ${dep.component}`" @click.stop="openUpdateDialog(dep)"><Icon icon="tabler:refresh-dot" class="km-i" aria-hidden="true" /></button>
                    <button v-else class="km-icon-btn" disabled :title="installedUpdateDisabledReason(dep)" :aria-label="`Cannot update ${dep.component}: ${installedUpdateDisabledReason(dep)}`"><Icon icon="tabler:refresh-off" class="km-i" aria-hidden="true" /></button>
                    <button v-if="installedCanUninstall(dep)" class="km-icon-btn km-danger" :disabled="installsLocked || updateBusy || updateScanLoading" :aria-label="`Uninstall ${dep.component}`" @click.stop="openUninstallDialog(dep)"><Icon icon="tabler:trash" class="km-i" aria-hidden="true" /></button>
                    <button v-else class="km-icon-btn" disabled :title="installedUninstallDisabledReason(dep)" :aria-label="`Cannot uninstall ${dep.component}: ${installedUninstallDisabledReason(dep)}`"><Icon icon="tabler:trash-off" class="km-i" aria-hidden="true" /></button>
                  </div>
                  <Icon icon="tabler:chevron-right" class="km-i km-chev" aria-hidden="true" />
                </button>
              </div>
            </div>
            <EmptyState v-else-if="installed.length > 0" class="km-empty" icon="tabler:filter-off" title="No installed modules match this filter" />
          </template>
        </section>
      </div>
    </div>

    <KxContextMenu v-if="menuAt" :x="menuAt.x" :y="menuAt.y" :items="menuItems" @close="menuAt = null" />
    <AnchoredPanel v-model:open="showTokenPanel" :anchor="moreEl" align="right" :width="300">
      <HubTokenPanel :page="page" />
    </AnchoredPanel>

    <!-- Install / Update dialog (two-pane: sections + live status) -->
    <InstallDialog
      v-if="installTarget"
      :open="true"
      :mode="installTarget.mode"
      :component="installTarget.component"
      :version="installTarget.version"
      :current-id="installTarget.currentId"
      :catalog-item="installTarget.catalogItem"
      :installed-dep="installTarget.installedDep"
      @close="closeInstallDialog"
      @changed="onInstallChanged"
    />

    <!-- Uninstall dialog -->
    <Dialog
      v-model:visible="uninstallDialogOpen"
      modal
      :closable="!uninstallRunning"
      :dismissable-mask="!uninstallRunning"
      :close-on-escape="!uninstallRunning"
      class="km-dialog"
      :pt="{ header: { class: 'km-modal-head' }, content: { class: 'km-dialog-content' }, footer: { class: 'km-modal-foot' } }"
      :style="{ width: 'min(560px, calc(100vw - 40px))' }"
    >
        <template #header><span>Uninstall module</span></template>

        <div class="km-modal-body">
          <p class="km-uninstall-target">
            Uninstall <code class="km-mono">{{ uninstallDep?.component }}</code>
            <span class="km-dim">({{ uninstallDep?.id }})</span>
          </p>

          <div>
            <label class="km-label">Migration policy</label>
            <Select
              v-model="uninstallPolicy"
              class="km-sort km-w-full"
              :options="UNINSTALL_MIGRATION_OPTIONS"
              option-label="label"
              option-value="value"
              aria-label="Uninstall migration policy"
            />
            <p class="km-req-desc">Default <code class="km-mono">block</code>. Choose <code class="km-mono">down</code> only if the module's down migrations are safe; data loss is possible.</p>
          </div>

          <div v-if="uninstallError" class="km-msg km-msg-err">
            <span v-if="uninstallCode" class="km-code">{{ uninstallCode }}</span>{{ uninstallError }}
            <div v-if="uninstallRequiredBy.length" class="km-mt">required by: {{ uninstallRequiredBy.join(', ') }}</div>
          </div>
          <div v-if="uninstallBlockedReason" class="km-msg km-msg-info">
            <strong>Uninstall blocked:</strong> {{ uninstallBlockedReason }}
          </div>

          <div v-if="uninstallPreviewLoading" class="km-running">
            <Icon icon="tabler:loader-2" class="km-i spin km-accent" aria-hidden="true" />
            <span class="km-grow km-running-label">Previewing uninstall</span>
          </div>

          <div v-else-if="uninstallPreview" class="km-uninstall-preview">
            <div v-if="uninstallPreview.warnings?.length" class="km-msg">
              <div v-for="w in uninstallPreview.warnings" :key="w">{{ w }}</div>
            </div>
            <div v-if="uninstallPreview.removed?.length" class="km-preview-block">
              <div class="km-preview-title">Removed</div>
              <div v-for="r in uninstallPreview.removed" :key="r.name || r.component" class="km-preview-row">
                <Icon icon="tabler:minus" class="km-i-xs km-danger-fg" aria-hidden="true" />
                <span class="km-mono">{{ r.name || r.component }}</span>
                <span class="km-grow" />
                <span class="km-dim">{{ r.version }}</span>
              </div>
            </div>
            <div v-if="uninstallPreview.kept?.length" class="km-preview-block">
              <div class="km-preview-title">Kept, still needed</div>
              <div v-for="k in uninstallPreview.kept" :key="k.name || k.component" class="km-preview-row">
                <Icon icon="tabler:lock" class="km-i-xs km-dim" aria-hidden="true" />
                <span class="km-mono">{{ k.name || k.component }}</span>
                <span class="km-grow" />
                <span class="km-dim">{{ k.version }}</span>
              </div>
            </div>
            <div v-if="uninstallPreview.kept_under_uncertainty?.length" class="km-preview-block">
              <div class="km-preview-title">Kept because usage is unclear</div>
              <div v-for="k in uninstallPreview.kept_under_uncertainty" :key="k.name || k.component" class="km-preview-row">
                <Icon icon="tabler:help" class="km-i-xs km-dim" aria-hidden="true" />
                <span class="km-mono">{{ k.name || k.component }}</span>
                <span class="km-grow" />
                <span class="km-dim">{{ k.reason || k.version }}</span>
              </div>
            </div>
          </div>

          <div v-if="uninstallExecution.length" class="km-ledger">
            <div class="km-panel-title">Uninstall steps</div>
            <div v-for="(s, i) in uninstallExecution" :key="`${s.step}-${i}`" class="km-ledger-row" :class="s.status === 'failed' || s.status === 'rollback_failed' ? 'km-ledger-bad' : s.status === 'rolled_back' ? 'km-ledger-warn' : 'km-ledger-ok'">
              <span class="km-ledger-step">{{ i + 1 }}</span>
              <span class="km-grow">{{ executionStepLabel(s) }}</span>
              <span class="km-chip">{{ s.status }}</span>
              <span v-if="s.message" class="km-ledger-msg">{{ s.message }}</span>
            </div>
          </div>

          <div v-if="uninstallRunning" class="km-running">
            <Icon icon="tabler:loader-2" class="km-i spin km-accent" aria-hidden="true" />
            <span class="km-grow km-running-label">{{ uninstallPhase }}</span>
            <span class="km-dim">{{ uninstallElapsedSec }}s</span>
          </div>
        </div>

        <template #footer>
          <Button size="small" severity="secondary" text :disabled="uninstallRunning" @click="uninstallDialogOpen = false">Cancel</Button>
          <Button size="small" severity="secondary" outlined :disabled="uninstallRunning || uninstallPreviewLoading" @click="previewUninstall">
            <Icon :icon="uninstallPreviewLoading ? 'tabler:loader-2' : 'tabler:eye'" :class="['km-i', uninstallPreviewLoading && 'spin']" aria-hidden="true" /> Preview
          </Button>
          <Button size="small" severity="danger" :disabled="!!uninstallActionBlockedReason" :title="uninstallActionBlockedReason || undefined" @click="runUninstall">
            <Icon :icon="uninstallRunning ? 'tabler:loader-2' : 'tabler:trash'" :class="['km-i', uninstallRunning && 'spin']" aria-hidden="true" /> Uninstall
          </Button>
        </template>
    </Dialog>
  </div>
</template>
