<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import InputGroup from 'primevue/inputgroup'
import InputGroupAddon from 'primevue/inputgroupaddon'
import InputText from 'primevue/inputtext'
import Paginator from 'primevue/paginator'
import Select from 'primevue/select'
import { api, host, loadByTagName } from '@wippy-fe/proxy'
import { subscribeComponentMeta } from '@kickside/ui-kit/componentRealtime'
import { formatDateTime } from '@widgets/app/datetime'
import UploadPreviewDrawer from './UploadPreviewDrawer.vue'
import type { Upload, UploadsMeta } from './uploads.types.ts'
import {
  canPreview, failureReason, formatSize, formatUploadRequestError, isFailed, isWorking, normStatus,
  statusLabel, statusSeverity, typeIcon, typeLabel, uploadLabel,
} from './uploads.format.ts'
import { useUploadArtifacts } from './useUploadArtifacts.ts'
import { useComponentProps, useComponentEvents } from '../constants'

const TERMINAL = new Set(['completed', 'error'])
const PAGE_SIZE = 30

// Status filter choices, declared as an options array for the PrimeVue Select.
const STATUS_OPTIONS = [
  { label: 'All status', value: 'all' },
  { label: 'Uploaded', value: 'uploaded' },
  { label: 'Processing', value: 'processing' },
  { label: 'Completed', value: 'completed' },
  { label: 'Error', value: 'error' },
]

// The list is server-paginated/-searched (the user can have far more than one
// page of files), so `uploads` holds only the current page and `total` is the
// full filtered count from the server.
const uploads = ref<Upload[]>([])
const total = ref(0)
const loading = ref(false)
const listError = ref('')
const deliveryError = ref('')
const uploadFailures = ref<string[]>([])
const dragOver = ref(false)
const uploadingCount = ref(0)
const query = ref('')
const statusFilter = ref('all')
const page = ref(1)
const deleteErrors = ref<Record<string, string>>({})
const unlistedDeleteErrors = computed(() => Object.entries(deleteErrors.value)
  .filter(([id]) => !uploads.value.some(upload => upload.uuid === id)))
let listRead: Promise<void> | null = null
let listRefreshQueued = false
let disposed = false
const retrying = ref(false)
const retryError = ref<{ uploadId: string; message: string } | null>(null)

const {
  preview, artifactView, partsExpanded, busyAction,
  activePreviewSource,
  openPreview: showPreview, closePreview: hidePreview, viewOriginal, viewPrimary, viewArtifact,
  currentArtifacts, partsTotal, partsPage, partsPages, partsRangeStart, partsRangeEnd,
  hasPrimary, primaryKind, artifactsLoading, artifactsError, gotoPartsPage, downloadActive, openActive,
} = useUploadArtifacts(deliveryError)

const drawerRetryError = computed(() => {
  const failure = retryError.value
  return failure && failure.uploadId === preview.value?.uuid ? failure.message : ''
})
const drawerRequestErrors = computed(() =>
  [artifactsError.value, deliveryError.value, drawerRetryError.value].filter(Boolean))

const routeProps = useComponentProps()
const emit = useComponentEvents()
const previewError = ref('')
const previewLoading = ref(false)
let previewRead = 0

let pendingRoute: string | null = null

function navigatePreview(id = '') {
  pendingRoute = id
  emit('navigate', { path: id })
}

function openPreview(upload: Upload) {
  previewRead++
  previewError.value = ''
  previewLoading.value = false
  showPreview(upload)
  navigatePreview(upload.uuid)
}

function closePreview() {
  previewRead++
  previewError.value = ''
  previewLoading.value = false
  hidePreview()
  navigatePreview()
}

watch(() => routeProps.value.route, async (route) => {
  const id = String(route ?? '').replace(/^\/+|\/+$/g, '')
  // Ignore an older host echo until the latest click's route returns.
  if (pendingRoute !== null && id !== pendingRoute) return
  pendingRoute = null
  if (id === preview.value?.uuid) return
  const read = ++previewRead
  previewError.value = ''
  previewLoading.value = false
  hidePreview()
  if (!id) return
  previewLoading.value = true
  let failure: unknown
  try {
    const response = await api.get(`/api/v1/uploads/${encodeURIComponent(id)}`)
    if (read !== previewRead) return
    if (response.data.success && response.data.upload) {
      const upload = response.data.upload as Upload
      showPreview({ ...upload, filename: upload.filename || String(upload.meta?.filename || '') })
      return
    }
    failure = { response }
  } catch (cause) {
    failure = cause
  } finally {
    if (read === previewRead) previewLoading.value = false
  }
  if (read !== previewRead) return
  const listed = uploads.value.find(upload => upload.uuid === id)
  const message = await formatUploadRequestError(listed && uploadLabel(listed), failure, 'Failed to load upload')
  if (read === previewRead) previewError.value = message
}, { immediate: true })

const componentId = ref('')
const meta = ref<UploadsMeta>({})
let componentUnsub: (() => void) | null = null
let connectedComponentId = ''

// In-flight count from the component's public meta (counts every queued/processing
// upload, across pages), falling back to the current page's non-terminal rows when
// meta has not arrived yet.
const pendingCount = computed(() => {
  if (typeof meta.value.pending_count === 'number') return meta.value.pending_count
  return uploads.value.filter(u => !TERMINAL.has(normStatus(u.status))).length
})

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))
const isInitialEmpty = computed(() => !loading.value && !listError.value && !total.value && !query.value && statusFilter.value === 'all')

// ── Server-driven list ────────────────────────────────────────────────────────
function fetchUploads(): Promise<void> {
  if (disposed) return Promise.resolve()
  listRefreshQueued = true
  if (listRead) return listRead
  loading.value = true
  // One read plus a queued refresh covers invalidations received while awaiting
  // the server. Start in a microtask so synchronous API failures cannot retain a
  // settled promise and prevent later refreshes.
  listRead = Promise.resolve().then(async () => {
    try {
      while (listRefreshQueued && !disposed) {
        listRefreshQueued = false
        const requestedPage = page.value
        const requestedQuery = query.value.trim()
        const requestedStatus = statusFilter.value
        const isCurrent = () => !disposed && requestedPage === page.value
          && requestedQuery === query.value.trim() && requestedStatus === statusFilter.value
        listError.value = ''
        try {
          const params: Record<string, unknown> = { limit: PAGE_SIZE, offset: (requestedPage - 1) * PAGE_SIZE }
          if (requestedQuery) params.q = requestedQuery
          if (requestedStatus !== 'all') params.status = requestedStatus
          const response = await api.get('/api/v1/uploads/list', { params })
          if (!isCurrent()) continue
          const { data } = response
          if (!data.success) throw { response }
          uploads.value = data.uploads || []
          total.value = Number(data.meta?.total ?? uploads.value.length)
          if (typeof data.component_id === 'string') componentId.value = data.component_id
        } catch (cause) {
          const message = await formatUploadRequestError('Uploads', cause, 'Failed to load uploads')
          if (!isCurrent()) continue
          uploads.value = []
          total.value = 0
          listError.value = message
        }
      }
    } finally {
      listRead = null
      if (!disposed) loading.value = false
    }
  })
  return listRead
}

function goto(p: number) {
  const next = Math.max(1, Math.min(totalPages.value, p))
  if (next === page.value) return
  page.value = next
  void fetchUploads()
}

// Debounced search; a filter/search change resets to the first page.
let searchTimer: ReturnType<typeof setTimeout> | null = null
watch(query, () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => { page.value = 1; void fetchUploads() }, 300)
})
watch(statusFilter, () => { page.value = 1; void fetchUploads() })

// Stay live off the uploads component's canonical public-meta topic. Every upload
// lifecycle milestone (queued/completed/failed/deleted) advances the read-model and
// fans out as component.meta.changed; the paginated/searched list cannot ride a
// summary payload, so meta.changed is the invalidation signal to refetch this page.
// Realtime only -- no polling.
function connectRealtime() {
  if (disposed) return
  const id = componentId.value
  if (!id || connectedComponentId === id) return
  if (componentUnsub) componentUnsub()
  componentUnsub = null
  connectedComponentId = ''
  componentUnsub = subscribeComponentMeta(id, (event) => {
    meta.value = { ...meta.value, ...(event.meta as UploadsMeta) }
    void fetchUploads()
  })
  if (componentUnsub) connectedComponentId = id
}
watch(componentId, () => { connectRealtime() })

async function uploadOne(file: File) {
  const form = new FormData()
  form.append('file', file)
  // File the upload into the workspace (root) as a `file` component via the pipeline's
  // universal stage -- the same path the workspace surface uses. Empty target = root.
  form.append('metadata', JSON.stringify({ target_parent_id: '', filename: file.name }))
  let failure: unknown
  try {
    const response = await api.post('/api/v1/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } })
    if (response.data.success) return
    failure = { response }
  } catch (cause) {
    failure = cause
  }
  uploadFailures.value.push(await formatUploadRequestError(file.name, failure, 'Upload failed'))
}

async function uploadFiles(files: FileList | File[]) {
  const list = Array.from(files)
  if (!list.length) return
  if (uploadingCount.value === 0) uploadFailures.value = []
  uploadingCount.value += list.length
  try {
    for (const f of list) await uploadOne(f)
  } finally {
    uploadingCount.value = Math.max(0, uploadingCount.value - list.length)
    // Show the freshly-uploaded files (newest first) on page one.
    page.value = 1
    await fetchUploads()
  }
}

function pickFiles() {
  const input = document.createElement('input')
  input.type = 'file'
  input.multiple = true
  input.onchange = () => { if (input.files?.length) void uploadFiles(input.files) }
  input.click()
}
function onDrop(e: DragEvent) {
  e.preventDefault()
  dragOver.value = false
  if (e.dataTransfer?.files?.length) void uploadFiles(e.dataTransfer.files)
}

// Delete confirmation runs through the host confirm dialog (the facade iframe is
// sandboxed without allow-modals, so window.confirm is unavailable). The host
// resolves true/false; only an accept proceeds to the delete.
async function askRemove(u: Upload) {
  const ok = await host.confirm({
    header: 'Delete upload',
    message: 'Deletes the file everywhere; workspace links are removed.',
    icon: 'tabler:trash',
    acceptLabel: 'Delete',
    rejectLabel: 'Cancel',
    acceptProps: { severity: 'danger' },
    rejectProps: { severity: 'secondary', outlined: true },
  })
  if (!ok) return
  await doRemove(u)
}

async function doRemove(u: Upload) {
  delete deleteErrors.value[u.uuid]
  let failure: unknown
  try {
    const response = await api.delete(`/api/v1/uploads/${encodeURIComponent(u.uuid)}`)
    if (response.data.success) {
      if (preview.value?.uuid === u.uuid) closePreview()
      // The page may now be short a row; clamp if we deleted the last item on it.
      if (uploads.value.length === 1 && page.value > 1) page.value -= 1
      await fetchUploads()
      return
    }
    failure = { response }
  } catch (cause) {
    failure = cause
  }
  deleteErrors.value[u.uuid] = await formatUploadRequestError(uploadLabel(u), failure, 'Failed to delete upload')
}

async function retryUpload(u: Upload) {
  if (retrying.value) return
  const read = previewRead
  retrying.value = true
  retryError.value = null
  try {
    const response = await api.post(`/api/v1/uploads/${encodeURIComponent(u.uuid)}/retry`)
    if (!response.data.success) throw { response }
    if (read === previewRead) closePreview()
    await fetchUploads()
  } catch (cause) {
    const message = await formatUploadRequestError(uploadLabel(u), cause, 'Failed to retry upload')
    retryError.value = { uploadId: u.uuid, message }
  } finally {
    retrying.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && preview.value) closePreview()
}

async function refreshUploads() {
  try {
    await fetchUploads()
    connectRealtime()
  } catch (cause) {
    listError.value = await formatUploadRequestError('Uploads', cause, 'Host API unavailable')
  }
}

useHostVisibilityRefresh(refreshUploads)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  loadByTagName('wc-resource-view', { timeoutMs: 10000 }).catch(() => {})
})

onBeforeUnmount(() => {
  disposed = true
  listRefreshQueued = false
  previewRead++
  window.removeEventListener('keydown', onKeydown)
  if (searchTimer) clearTimeout(searchTimer)
  if (componentUnsub) componentUnsub()
  componentUnsub = null
  connectedComponentId = ''
})
</script>

<template>
  <div class="kx">
    <header class="kx-head">
      <div class="kx-head-icon"><Icon icon="tabler:files" aria-hidden="true" /></div>
      <div class="kx-head-text">
        <h1 class="kx-title">Uploads</h1>
        <p class="kx-head-sub">Files your agents can read and process.</p>
      </div>
      <div class="kx-head-actions">
        <span v-if="!listError" class="kx-count-muted">{{ total }} file{{ total !== 1 ? 's' : '' }}</span>
        <span v-if="pendingCount" class="kx-pending"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> {{ pendingCount }} processing</span>
        <InputGroup class="kx-search">
          <InputGroupAddon>
            <Icon icon="tabler:search" aria-hidden="true" />
          </InputGroupAddon>
          <InputText
            v-model="query"
            placeholder="Search files…"
            aria-label="Search files"
            data-testid="uploads-search-input"
          />
          <InputGroupAddon v-if="query">
            <Button
              type="button"
              text
              severity="secondary"
              size="small"
              aria-label="Clear search"
              data-testid="uploads-search-clear"
              @click="query = ''"
            >
              <template #icon="{ class: iconClass }">
                <Icon icon="tabler:x" :class="iconClass" aria-hidden="true" />
              </template>
            </Button>
          </InputGroupAddon>
        </InputGroup>
        <Select
          v-model="statusFilter"
          class="kx-select"
          :options="STATUS_OPTIONS"
          option-label="label"
          option-value="value"
          aria-label="Filter by status"
        />
        <Button
          v-if="!isInitialEmpty"
          type="button"
          data-testid="uploads-header-upload"
          :label="uploadingCount > 0 ? 'Uploading…' : 'Upload'"
          :loading="uploadingCount > 0"
          :disabled="uploadingCount > 0"
          @click="pickFiles">
          <template #icon="{ class: iconClass }">
            <Icon icon="tabler:upload" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
      </div>
    </header>

    <div v-if="listError" class="kx-err" role="alert">{{ listError }}</div>
    <div v-if="retryError && !drawerRetryError" class="kx-err" role="alert">{{ retryError.message }}</div>
    <div v-for="[id, message] in unlistedDeleteErrors" :key="id" class="kx-err" role="alert">{{ message }}</div>
    <div v-if="previewLoading" class="kx-loading" role="status">Loading file…</div>
    <div v-if="previewError && !preview" class="kx-err" role="alert" data-testid="uploads-link-error">
      {{ previewError }}
      <Button label="Close preview" severity="secondary" outlined @click="closePreview" />
    </div>

    <div class="kx-body">
      <div class="kx-main">
        <div
          v-if="!isInitialEmpty"
          class="kx-drop"
          :class="{ dragover: dragOver, busy: uploadingCount > 0 }"
          role="button"
          tabindex="0"
          aria-label="Upload files"
          @click="uploadingCount === 0 && pickFiles()"
          @keydown.enter="uploadingCount === 0 && pickFiles()"
          @keydown.space.prevent="uploadingCount === 0 && pickFiles()"
          @dragover.prevent="dragOver = true"
          @dragleave="dragOver = false"
          @drop="onDrop"
        >
          <Icon :icon="uploadingCount > 0 ? 'tabler:loader-2' : 'tabler:cloud-upload'" :class="['kx-drop-ico', uploadingCount > 0 && 'spin']" aria-hidden="true" />
          <p class="kx-drop-title">{{ uploadingCount > 0 ? 'Uploading…' : 'Drop files or click to browse' }}</p>
          <p class="kx-drop-sub">Documents convert to markdown; images and text are stored for agents.</p>
        </div>

        <div v-if="uploadFailures.length" class="kx-err kx-upload-errors" role="alert">
          <ul>
            <li v-for="(failure, index) in uploadFailures" :key="index">{{ failure }}</li>
          </ul>
        </div>

        <div v-if="loading && !uploads.length" class="kx-loading"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading…</div>

        <div
          v-else-if="isInitialEmpty"
          class="kx-drop kx-drop-empty kx-empty"
          :class="{ dragover: dragOver, busy: uploadingCount > 0 }"
          role="button"
          tabindex="0"
          aria-label="Upload files"
          @click="uploadingCount === 0 && pickFiles()"
          @keydown.enter="uploadingCount === 0 && pickFiles()"
          @keydown.space.prevent="uploadingCount === 0 && pickFiles()"
          @dragover.prevent="dragOver = true"
          @dragleave="dragOver = false"
          @drop="onDrop"
        >
          <div class="kx-empty-ico"><Icon :icon="uploadingCount > 0 ? 'tabler:loader-2' : 'tabler:cloud-upload'" :class="uploadingCount > 0 && 'spin'" aria-hidden="true" /></div>
          <div class="kx-empty-title">{{ uploadingCount > 0 ? 'Uploading…' : 'No uploads yet' }}</div>
          <div class="kx-empty-sub">Drop a document, image, or text file here, or browse to make it available to your agents.</div>
          <Button
            type="button"
            class="kx-empty-cta"
            data-testid="uploads-empty-upload"
            :label="uploadingCount > 0 ? 'Uploading…' : 'Upload files'"
            :loading="uploadingCount > 0"
            :disabled="uploadingCount > 0"
            @click.stop="pickFiles">
            <template #icon="{ class: iconClass }">
              <Icon icon="tabler:upload" :class="iconClass" aria-hidden="true" />
            </template>
          </Button>
        </div>

        <div v-else-if="!listError && !uploads.length" class="kx-empty">
          <div class="kx-empty-title">No matches</div>
          <div class="kx-empty-sub">No files match the current search or filter.</div>
        </div>

        <template v-else-if="uploads.length">
          <div class="kx-list">
            <div
              v-for="u in uploads"
              :key="u.uuid"
              class="kx-row"
            >
              <span class="kx-ficon"><Icon :icon="typeIcon(u.mime_type)" aria-hidden="true" /></span>
              <div class="kx-id">
                <div class="kx-name" :title="uploadLabel(u)">{{ uploadLabel(u) }}</div>
                <div class="kx-sub"><span class="kx-type">{{ typeLabel(u) }}</span> · {{ formatSize(u.size) }}</div>
                <div v-if="isFailed(u)" class="kx-err-reason" data-testid="uploads-row-reason" :title="failureReason(u)">{{ failureReason(u) }}</div>
                <div v-if="deleteErrors[u.uuid]" class="kx-err-reason" role="alert">{{ deleteErrors[u.uuid] }}</div>
              </div>
              <Tag :severity="statusSeverity(u.status)" class="kx-badge kx-tag-sm">
                <Icon v-if="!TERMINAL.has(u.status)" icon="tabler:loader-2" class="spin" aria-hidden="true" />
                {{ statusLabel(u.status) }}
              </Tag>
              <span class="kx-date">{{ formatDateTime(u.created_at) }}</span>
              <div class="kx-actions">
                <Button
                  v-if="canPreview(u)"
                  type="button"
                  text
                  rounded
                  size="small"
                  data-testid="uploads-row-preview"
                  :data-upload-id="u.uuid"
                  :aria-label="`Preview ${uploadLabel(u)}`"
                  @click="openPreview(u)"
                >
                  <template #icon="{ class: iconClass }">
                    <Icon icon="tabler:eye" :class="iconClass" aria-hidden="true" />
                  </template>
                </Button>
                <Button
                  type="button"
                  text
                  rounded
                  size="small"
                  severity="danger"
                  data-testid="uploads-row-delete"
                  :data-upload-id="u.uuid"
                  :aria-label="`Delete ${uploadLabel(u)}`"
                  @click="askRemove(u)"
                >
                  <template #icon="{ class: iconClass }">
                    <Icon icon="tabler:trash" :class="iconClass" aria-hidden="true" />
                  </template>
                </Button>
              </div>
              <span v-if="isWorking(u)" class="kx-progress" aria-hidden="true"></span>
            </div>
          </div>

          <Paginator
            v-if="totalPages > 1"
            :first="(page - 1) * PAGE_SIZE"
            :rows="PAGE_SIZE"
            :total-records="total"
            :page-link-size="5"
            template="CurrentPageReport PrevPageLink PageLinks NextPageLink"
            current-page-report-template="{first}–{last} of {totalRecords}"
            data-testid="uploads-pager"
            aria-label="Pagination"
            :pt="{
              prev: { 'data-testid': 'uploads-pager-previous' },
              next: { 'data-testid': 'uploads-pager-next' },
            }"
            @page="goto($event.page + 1)"
          />
        </template>
      </div>
    </div>

    <UploadPreviewDrawer
      v-model:parts-expanded="partsExpanded"
      :preview="preview"
      :artifact-view="artifactView"
      :busy-action="busyAction"
      :current-artifacts="currentArtifacts"
      :parts-total="partsTotal"
      :parts-page="partsPage"
      :parts-pages="partsPages"
      :parts-range-start="partsRangeStart"
      :parts-range-end="partsRangeEnd"
      :has-primary="hasPrimary"
      :primary-kind="primaryKind"
      :artifacts-loading="artifactsLoading"
      :active-preview-source="activePreviewSource"
      :download-active="downloadActive"
      :open-active="openActive"
      :close-preview="closePreview"
      :view-original="viewOriginal"
      :view-primary="viewPrimary"
      :view-artifact="viewArtifact"
      :goto-parts-page="gotoPartsPage"
      :retrying="retrying"
      :request-errors="drawerRequestErrors"
      :retry-upload="retryUpload"
    />

  </div>
</template>
