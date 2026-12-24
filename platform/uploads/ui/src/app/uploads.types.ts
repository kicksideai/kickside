export interface UploadsMeta {
  status?: string
  file_count?: number
  pending_count?: number
  total_bytes?: number
  last_completed_at?: string
  last_upload_id?: string
}

export interface Upload {
  raw_url?: string | null
  content_description?: ContentDescription
  view_url?: string | null
  uuid: string
  filename: string
  size: number
  mime_type: string
  status: string
  error?: string
  created_at: number | string
  updated_at?: number | string
  meta?: Record<string, unknown>
  page_failure?: PageFailure
  failure?: UploadFailure
  missing_text_reason?: string
}

// The failure a processing stage named for the whole upload, as the server recorded it.
export interface UploadFailure {
  code: string
  size?: number
  limit?: number
}

// The first page text recognition could not read, as the server recorded it.
export interface PageFailure {
  page: number
  code: string
  failed_pages: number
  size?: number
  width?: number
  height?: number
  max_bytes?: number
  max_edge?: number
}

export interface ContentDescription {
  kind: string
  mime_type: string
  text_available: boolean
  inline: boolean
  text_preview?: string
  preview_truncated?: boolean
}

export interface UploadArtifact {
  artifact_id: string
  upload_id: string
  parent_artifact_id?: string | null
  kind: string
  role?: string | null
  mime_type: string
  content_description?: ContentDescription
  label?: string | null
  ordinal?: number
  checksum?: string | null
  size?: number | null
  occurrence_count?: number | null
  duplicate_count?: number | null
  occurrence_labels?: string[] | null
  raw_url?: string | null
  locator?: Record<string, unknown>
  metadata?: Record<string, unknown>
}

export interface ArtifactState {
  loaded: boolean
  loading: boolean
  error: string
  source?: ContentDescription
  primary: UploadArtifact | null
  parts: UploadArtifact[]
  total: number
  page: number
}

export interface PreviewSource {
  contentType: string
  textAvailable?: boolean
  sourceUrl: string
  previewText?: string
  previewTruncated?: boolean
  filename: string
}
