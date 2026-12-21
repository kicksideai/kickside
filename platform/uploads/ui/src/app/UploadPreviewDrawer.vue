<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import { formatDateTime } from '@widgets/app/datetime'
import type { PreviewSource, Upload, UploadArtifact } from './uploads.types.ts'
import {
  artifactLabel,
  artifactMeta,
  formatSize,
  typeIcon,
  typeLabel,
  uploadLabel,
  uploadNotice,
} from './uploads.format.ts'

interface Props {
  preview: Upload | null
  artifactView: UploadArtifact | null
  busyAction: boolean
  partsExpanded: boolean
  currentArtifacts: UploadArtifact[]
  partsTotal: number
  partsPage: number
  partsPages: number
  partsRangeStart: number
  partsRangeEnd: number
  hasPrimary: boolean
  primaryKind?: string
  artifactsLoading: boolean
  activePreviewSource: (upload: Upload) => PreviewSource
  downloadActive: () => Promise<void>
  openActive: () => Promise<void>
  closePreview: () => void
  viewOriginal: () => void
  viewPrimary: () => void
  viewArtifact: (artifact: UploadArtifact) => void
  gotoPartsPage: (page: number) => void
  retrying: boolean
  requestErrors?: string[]
  retryUpload: (upload: Upload) => Promise<void>
}

const props = defineProps<Props>()
const source = computed(() => props.preview ? props.activePreviewSource(props.preview) : null)
const isPrimary = computed(() => props.artifactView?.role === 'primary')
const notice = computed(() => props.preview
  ? uploadNotice(props.preview) || (props.preview.status === 'processing'
    ? { tone: 'info', text: 'Processing. Retry is available if the job has stopped.' } : null)
  : null)
const previewMeta = computed(() => props.preview
  ? [typeLabel(props.preview), formatSize(props.preview.size), formatDateTime(props.preview.created_at)].filter(Boolean).join(' · ')
  : '')
const emit = defineEmits<{ (event: 'update:partsExpanded', value: boolean): void }>()
</script>

<template>
  <!-- Preview side panel: a right-docked overlay Drawer. It floats over the list
       (never an inline split), so the list keeps full width and the viewer gets
       maximum, full-bleed space. The theme's PrimeVuePlugin keeps the Drawer's
       portal inline in this component's shadow root by default, so the
       shadow-scoped kx-* body styles reach the panel. The width rides on the
       drawer root as an inline style: the portal mounts outside the .kx
       wrapper, so an ancestor-scoped width selector never matches it. -->
  <Drawer
    :visible="!!preview"
    position="right"
    :modal="true"
    :dismissable="true"
    :close-on-escape="true"
    :show-close-icon="false"
    class="kx-side-drawer"
    :pt="{ root: { style: 'width: min(1400px, 82vw)' }, content: { class: 'kx-side-drawer-content' } }"
    aria-label="File preview"
    @update:visible="(visible) => { if (!visible) closePreview() }"
  >
    <div v-if="preview" class="kx-side">
      <header class="kx-pv-head">
        <span class="kx-ficon"><Icon :icon="typeIcon(preview.mime_type)" aria-hidden="true" /></span>
        <div class="kx-pv-id">
          <div class="kx-pv-name" :title="uploadLabel(preview)">{{ uploadLabel(preview) }}</div>
          <div class="kx-pv-sub">{{ previewMeta }}</div>
        </div>
        <Button
          type="button"
          text
          rounded
          size="small"
          data-testid="uploads-preview-download"
          :disabled="busyAction"
          aria-label="Download"
          @click="downloadActive"
        >
          <template #icon="{ class: iconClass }">
            <Icon
              :icon="busyAction ? 'tabler:loader-2' : 'tabler:download'"
              :class="[iconClass, busyAction && 'spin']"
              aria-hidden="true"
            />
          </template>
        </Button>
        <Button
          type="button"
          text
          rounded
          size="small"
          data-testid="uploads-preview-open"
          :disabled="busyAction"
          aria-label="Open in new tab"
          @click="openActive"
        >
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:external-link" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
        <Button
          type="button"
          text
          rounded
          size="small"
          data-testid="uploads-preview-close"
          aria-label="Close preview"
          @click="closePreview"
        >
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:x" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </header>

      <div v-for="(error, index) in requestErrors" :key="index" class="kx-pv-fail" role="alert"><span>{{ error }}</span></div>

      <!-- A failed upload keeps its original bytes, so the drawer still opens: state
           the failure here instead of showing an empty Markdown view. -->
      <div
        v-if="notice"
        :class="['kx-pv-fail', { 'kx-pv-info': notice.tone === 'info' }]"
        :role="notice.tone === 'error' ? 'alert' : 'status'"
        data-testid="uploads-preview-error"
      >
        <div class="kx-pv-msg">
          <Icon :icon="notice.tone === 'error' ? 'tabler:alert-triangle' : 'tabler:info-circle'" aria-hidden="true" />
          <span>{{ notice.text }}</span>
        </div>
        <Button
          v-if="notice.tone === 'error' || preview.status === 'processing'"
          type="button"
          class="kx-pv-retry"
          size="small"
          :severity="notice.tone === 'error' ? 'danger' : 'secondary'"
          outlined
          label="Retry"
          data-testid="uploads-preview-retry"
          :loading="retrying"
          :disabled="retrying"
          @click="retryUpload(preview)"
        >
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:refresh" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </div>

      <!-- The original and the converted primary content share the viewer. -->
      <div class="kx-views">
        <Button
          type="button"
          class="kx-part"
          size="small"
          rounded
          :outlined="!!artifactView"
          label="File"
          data-testid="uploads-view-file"
          :aria-pressed="!artifactView"
          :pt="{ label: { class: 'kx-part-label' } }"
          @click="viewOriginal"
        >
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:file" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
        <Button
          v-if="hasPrimary"
          type="button"
          class="kx-part"
          size="small"
          rounded
          :outlined="!isPrimary"
          :label="primaryKind === 'markdown' ? 'Markdown' : 'Extracted text'"
          :data-testid="primaryKind === 'markdown' ? 'uploads-view-markdown' : 'uploads-view-primary'"
          :aria-pressed="isPrimary"
          :pt="{ label: { class: 'kx-part-label' } }"
          @click="viewPrimary"
        >
          <template #icon="{ class: iconClass }">
            <Icon :icon="primaryKind === 'markdown' ? 'tabler:markdown' : 'tabler:file-text'" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </div>

      <div v-if="source?.contentType" class="kx-pv-view" :class="{ 'kx-pv-padded': source.textAvailable }">
        <p v-if="source.previewTruncated" role="status">Showing the first rows. Download the file to view all rows.</p>
        <wc-resource-view
          v-if="source.sourceUrl || source.previewText !== undefined"
          :key="artifactView ? `${preview.uuid}:${artifactView.artifact_id}` : preview.uuid"
          class="kx-pv-rv"
          :content-type="source.contentType"
          :source="source.previewText"
          :source-url="source.sourceUrl"
          :filename="source.filename"
          :alt="source.filename"
        />
        <p v-else>Inline preview is unavailable. Download the file to view its contents.</p>
      </div>

      <!-- Extracted parts (page images, etc.), paginated since a file can have
           hundreds. Collapsed by default so the viewer keeps the full height. -->
      <div v-if="partsTotal || artifactsLoading" class="kx-parts-panel" :class="{ open: partsExpanded }">
        <div class="kx-parts-head">
          <Button
            type="button"
            text
            size="small"
            label="Parts"
            :badge="String(partsTotal)"
            badge-severity="secondary"
            data-testid="uploads-parts-toggle"
            :aria-expanded="partsExpanded"
            aria-controls="uploads-extracted-parts"
            @click="emit('update:partsExpanded', !partsExpanded)"
          >
            <template #icon="{ class: iconClass }">
              <Icon
                :icon="partsExpanded ? 'tabler:chevron-down' : 'tabler:chevron-right'"
                :class="iconClass"
                aria-hidden="true"
              />
            </template>
          </Button>
          <template v-if="partsExpanded && partsPages > 1">
            <span class="kx-parts-range">{{ partsRangeStart }}–{{ partsRangeEnd }}</span>
            <div class="kx-parts-pager">
              <Button
                type="button"
                text
                rounded
                size="small"
                data-testid="uploads-parts-previous"
                :disabled="partsPage <= 1"
                aria-label="Previous parts"
                @click="gotoPartsPage(partsPage - 1)"
              >
                <template #icon="{ class: iconClass }">
                  <Icon icon="tabler:chevron-left" :class="iconClass" aria-hidden="true" />
                </template>
              </Button>
              <span class="kx-parts-pageno">{{ partsPage }} / {{ partsPages }}</span>
              <Button
                type="button"
                text
                rounded
                size="small"
                data-testid="uploads-parts-next"
                :disabled="partsPage >= partsPages"
                aria-label="Next parts"
                @click="gotoPartsPage(partsPage + 1)"
              >
                <template #icon="{ class: iconClass }">
                  <Icon icon="tabler:chevron-right" :class="iconClass" aria-hidden="true" />
                </template>
              </Button>
            </div>
          </template>
        </div>
        <div
          v-show="partsExpanded"
          id="uploads-extracted-parts"
          class="kx-parts-list"
          role="region"
          aria-label="Extracted parts"
        >
          <Button
            v-for="artifact in currentArtifacts"
            :key="artifact.artifact_id"
            type="button"
            class="kx-part"
            size="small"
            rounded
            :outlined="artifactView?.artifact_id !== artifact.artifact_id"
            :label="artifactLabel(artifact)"
            :disabled="!artifact.raw_url"
            :title="artifactMeta(artifact)"
            data-testid="uploads-view-artifact"
            :data-artifact-id="artifact.artifact_id"
            :aria-pressed="artifactView?.artifact_id === artifact.artifact_id"
            :pt="{ label: { class: 'kx-part-label' } }"
            @click="viewArtifact(artifact)"
          >
            <template #icon="{ class: iconClass }">
              <Icon :icon="typeIcon(artifact.mime_type)" :class="iconClass" aria-hidden="true" />
            </template>
          </Button>
          <span v-if="artifactsLoading" class="kx-part-loading"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /></span>
        </div>
      </div>
    </div>
  </Drawer>
</template>
