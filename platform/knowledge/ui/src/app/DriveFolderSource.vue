<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Button from 'primevue/button'
import { api } from '@wippy-fe/proxy'
import { errMsg } from '@kickside/ui-kit/errMsg'
import WcMount from '@widgets/app/WcMount.vue'
import DriveFolderSyncs from './DriveFolderSyncs.vue'
import { DATA_SYNC_TYPE, DRIVE_FOLDER_SOURCE, KNOWLEDGE_UPLOAD_SINK } from './driveSync'

const props = defineProps<{ kbId: string }>()

interface Folder { id: string; name: string }
interface DriveItem { id: string; name: string; kind: 'folder' | 'file'; source_url: string }
interface Location {
  action: 'list_folders' | 'list_shared_drives'
  label: string
  drive_id?: string
  parent_id?: string
}
interface FolderPage {
  success: boolean
  items?: Folder[]
  parent?: Folder
  next_cursor?: Record<string, unknown>
  error?: string
}

interface SourceSchema {
  type?: string
  properties?: Record<string, SourceSchema>
}

interface SourcePort {
  id: string
  surface: string
  config_schema?: { include_subfolders?: { type?: string; default?: boolean } }
  output_schema?: SourceSchema
}

async function sourceSupportsRecursion() {
  const { data } = await api.get<{ success: boolean; sources?: SourcePort[] }>('/api/v1/automations/sources')
  if (!data.success || !Array.isArray(data.sources)) return false
  const port = data.sources.find((source: SourcePort) => source?.id === DRIVE_FOLDER_SOURCE && source.surface === 'collection')
  const field = port?.config_schema?.include_subfolders
  const relativePath = port?.output_schema?.properties?.attachment?.properties?.ref?.properties?.relative_path
  return field?.type === 'boolean' && field.default === false && relativePath?.type === 'string'
}

const endpoint = computed(() => `/api/v1/knowledge/${encodeURIComponent(props.kbId)}/drive-folders`)
const actorId = ref('')
const connectionId = ref('')
const locations = ref<Location[]>([])
const location = computed(() => locations.value.at(-1))
const parent = ref<Folder>()
const items = ref<Folder[]>([])
const cursor = ref<FolderPage['next_cursor']>()
const loading = ref(false)
const linking = ref(false)
const browseError = ref('')
const linkError = ref('')
const linkedSource = ref('')
const driveLink = ref('')
const resolving = ref(false)
const resolved = ref<DriveItem>()
const linkAvailable = ref(false)
const includeSubfolders = ref(false)
const recursiveAvailable = ref(false)
let generation = 0
let active = true
let install: { component_id: string; request_id: string } | undefined

onMounted(async () => {
  try {
    const { data } = await api.get<{ available: boolean; link_available?: boolean; recursive_supported?: boolean; actor_id?: string }>(endpoint.value)
    if (active && data.available && data.actor_id) {
      actorId.value = data.actor_id
      linkAvailable.value = data.link_available === true
      if (data.recursive_supported) {
        const supported = await sourceSupportsRecursion()
        if (active) recursiveAvailable.value = supported
      }
    }
  } catch { /* The source controls are optional and require write access. */ }
})
onBeforeUnmount(() => {
  active = false
  generation += 1
})

function resetPage() {
  generation += 1
  parent.value = undefined
  items.value = []
  cursor.value = undefined
  loading.value = false
  browseError.value = ''
  linkError.value = ''
  install = undefined
}

function chooseConnection(value: unknown) {
  const id = (value as { connection_id?: unknown } | undefined)?.connection_id
  const next = typeof id === 'string' ? id : ''
  if (linking.value || next === connectionId.value) return
  connectionId.value = next
  locations.value = []
  resetPage()
  driveLink.value = ''
  resolved.value = undefined
}

async function loadPage(append = false) {
  const target = location.value
  if (!target || !connectionId.value || loading.value) return
  const request = ++generation
  loading.value = true
  browseError.value = ''
  try {
    const { data } = await api.post<FolderPage>(endpoint.value, {
      connection_id: connectionId.value,
      action: target.action,
      drive_id: target.drive_id,
      parent_id: target.parent_id,
      cursor: append ? cursor.value : undefined,
    })
    if (request !== generation) return
    if (!data.success) throw new Error(data.error || 'Could not load Drive folders')
    parent.value = data.parent
    const rows = new Map((append ? items.value : []).map(folder => [folder.id, folder]))
    for (const folder of Array.isArray(data.items) ? data.items : []) rows.set(folder.id, folder)
    items.value = [...rows.values()]
    cursor.value = data.next_cursor
  } catch (cause) {
    if (request === generation) browseError.value = errMsg(cause, 'Could not load Drive folders')
  } finally {
    if (request === generation) loading.value = false
  }
}

function navigate(next?: Location) {
  if (linking.value) return
  resetPage()
  if (next) locations.value.push(next)
  else locations.value.pop()
  void loadPage()
}

function openFolder(folder: Folder) {
  if (location.value?.action === 'list_shared_drives') {
    navigate({ action: 'list_folders', label: folder.name, drive_id: folder.id })
  } else {
    navigate({ action: 'list_folders', label: folder.name, drive_id: location.value?.drive_id, parent_id: folder.id })
  }
}

function recursiveFolderConfig() {
  return recursiveAvailable.value ? { include_subfolders: includeSubfolders.value } : {}
}

async function linkFolder() {
  const folder = parent.value
  if (linking.value || loading.value || !folder || !connectionId.value) return
  install ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() }
  const request = generation
  linking.value = true
  linkError.value = ''
  try {
    const { data } = await api.post<{ success: boolean; id?: string; error?: string }>('/api/v1/automations/selected', {
      ...install,
      principal: { kind: 'user', id: actorId.value },
      type: DATA_SYNC_TYPE,
      parent_id: props.kbId,
      input: {
        title: `Google Drive · ${folder.name}`,
        enabled: true,
        reconcile: true,
        trigger: {
          v: 2,
          source: DRIVE_FOLDER_SOURCE,
          backfill: 'all',
          schedule: { type: 'interval', expression: '15m' },
          config: { connection_id: connectionId.value, folder_id: folder.id, propagate_removals: true, ...recursiveFolderConfig() },
        },
        sink_port: KNOWLEDGE_UPLOAD_SINK,
        sink_config: { kb_id: props.kbId },
        transform: { kind: 'none' },
      },
    })
    if (request !== generation) return
    if (!data.success || data.id !== install.component_id) {
      throw new Error(errMsg({ response: { data } }, 'Could not confirm the Drive folder link'))
    }
    linkedSource.value = folder.name
    install = undefined
  } catch (cause) {
    if (request === generation) linkError.value = errMsg(cause, 'Could not link the Drive folder')
  } finally {
    if (request === generation) linking.value = false
  }
}

async function resolveDriveItem() {
  const value = driveLink.value.trim()
  if (resolving.value || linking.value || !connectionId.value || !value) return
  resolving.value = true
  linkError.value = ''
  resolved.value = undefined
  install = undefined
  try {
    const { data } = await api.post<{ success: boolean; item?: DriveItem; error?: string }>(
      `/api/v1/knowledge/${encodeURIComponent(props.kbId)}/drive-items`,
      { connection_id: connectionId.value, value },
    )
    const item = data.item
    if (!data.success || !item || (item.kind !== 'folder' && item.kind !== 'file') || !item.id || !item.name || !item.source_url) {
      throw new Error(data.error || 'Could not find that Drive item')
    }
    resolved.value = item
  } catch (cause) {
    linkError.value = errMsg(cause, 'Could not find that Drive item. Check the link and this connection’s access.')
  } finally {
    resolving.value = false
  }
}

async function linkResolved() {
  const item = resolved.value
  if (linking.value || resolving.value || !item || !connectionId.value) return
  install ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() }
  linking.value = true
  linkError.value = ''
  try {
    const config = item.kind === 'file'
      ? { connection_id: connectionId.value, file_id: item.id, source_url: item.source_url }
      : { connection_id: connectionId.value, folder_id: item.id, propagate_removals: true, ...recursiveFolderConfig() }
    const { data } = await api.post<{ success: boolean; id?: string; error?: string }>('/api/v1/automations/selected', {
      ...install,
      principal: { kind: 'user', id: actorId.value },
      type: DATA_SYNC_TYPE,
      parent_id: props.kbId,
      input: {
        title: `Google Drive · ${item.name}`,
        enabled: true,
        reconcile: true,
        trigger: {
          v: 2,
          source: DRIVE_FOLDER_SOURCE,
          backfill: 'all',
          schedule: { type: 'interval', expression: '15m' },
          config,
        },
        sink_port: KNOWLEDGE_UPLOAD_SINK,
        sink_config: { kb_id: props.kbId },
        transform: { kind: 'none' },
      },
    })
    if (!data.success || data.id !== install.component_id) {
      throw new Error(errMsg({ response: { data } }, 'Could not confirm the Drive link'))
    }
    linkedSource.value = item.name
    resolved.value = undefined
    driveLink.value = ''
    install = undefined
  } catch (cause) {
    linkError.value = errMsg(cause, `Could not link the Drive ${item.kind}`)
  } finally {
    linking.value = false
  }
}
</script>

<template>
  <section v-if="actorId" class="kx-form kx-drive-source" aria-label="Google Drive source">
    <h3 class="kx-field-lbl">Google Drive source</h3>
    <DriveFolderSyncs :kb-id="kbId" :linked-source="linkedSource" :recursive-available="recursiveAvailable" />
    <p v-if="linkedSource" role="status">
      {{ linkedSource }} is linked. File changes sync every 15 minutes. A separate reconciliation checks for missing files. Manage the sync in Automations.
    </p>
    <div :inert="linking || resolving">
      <WcMount
        tag="wc-connection-picker"
        provider="google"
        label="Google Drive connection"
        :config="{ connection_id: connectionId }"
        :attrs="{ 'reply-only': 'false' }"
        @change="chooseConnection"
      />
    </div>
    <div v-if="connectionId && linkAvailable" class="kx-drive-link">
      <label class="kx-field-lbl" for="drive-link">Paste a Google Drive folder or file link</label>
      <div class="kx-drive-actions">
        <input id="drive-link" v-model="driveLink" type="url" inputmode="url" placeholder="Google Drive link or ID" :disabled="linking || resolving" @keyup.enter="resolveDriveItem" />
        <Button type="button" label="Check link" size="small" outlined :loading="resolving" :disabled="!driveLink.trim() || linking" @click="resolveDriveItem" />
      </div>
      <p v-if="resolved" class="kx-2p-r-note" role="status">
        {{ resolved.kind === 'file' ? 'File' : 'Folder' }} found: <strong>{{ resolved.name }}</strong>
        <label v-if="resolved.kind === 'folder' && recursiveAvailable"><input v-model="includeSubfolders" type="checkbox" :disabled="linking" /> Include sub-folders</label>
        <Button type="button" :label="`Link this ${resolved.kind}`" size="small" :loading="linking" :disabled="resolving" @click="linkResolved" />
      </p>
    </div>
    <p v-if="linkError" role="alert" class="kx-err inline">{{ linkError }}</p>
    <template>
      <div v-if="connectionId && !location" class="kx-drive-actions">
        <Button type="button" label="My Drive" size="small" outlined @click="navigate({ action: 'list_folders', label: 'My Drive' })" />
        <Button type="button" label="Shared drives" size="small" outlined @click="navigate({ action: 'list_shared_drives', label: 'Shared drives' })" />
      </div>
      <template v-if="location">
        <div class="kx-drive-actions">
          <Button type="button" label="Back" severity="secondary" size="small" text :disabled="linking" @click="navigate()" />
          <span>{{ location.label }}</span>
        </div>
        <p v-if="loading" role="status">Loading Drive folders…</p>
        <p v-if="browseError" role="alert" class="kx-err inline">{{ browseError }}</p>
        <p v-else-if="!loading && !items.length && !cursor" class="kx-2p-r-note">
          {{ location.action === 'list_shared_drives' ? 'No shared drives found.' : 'No subfolders found.' }}
        </p>
        <ul v-if="items.length" class="kx-drive-folders">
          <li v-for="folder in items" :key="folder.id">
            <Button type="button" :label="folder.name" size="small" text :disabled="linking" @click="openFolder(folder)" />
          </li>
        </ul>
        <div class="kx-drive-actions">
          <Button v-if="browseError || cursor" type="button" :label="browseError ? 'Try again' : 'Load more'" size="small" outlined :disabled="loading || linking" @click="loadPage(!!cursor)" />
          <label v-if="parent && recursiveAvailable"><input v-model="includeSubfolders" type="checkbox" :disabled="linking" /> Include sub-folders</label>
          <Button v-if="parent" type="button" :label="linkError ? 'Retry linking folder' : 'Link this folder'" size="small" :loading="linking" :disabled="loading" @click="linkFolder" />
        </div>
        <p v-if="parent" class="kx-2p-r-note">{{ includeSubfolders ? 'Files in this folder and its sub-folders' : 'Only files directly in this folder' }} sync every 15 minutes. A separate reconciliation also checks for missing files.</p>
      </template>
    </template>
  </section>
</template>
