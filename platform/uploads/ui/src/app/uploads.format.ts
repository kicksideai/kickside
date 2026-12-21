export { typeIcon, formatSize } from '@widgets/app/fileMetadata'
import { errMsg } from '@kickside/ui-kit/errMsg'
import { formatSize } from '@widgets/app/fileMetadata'
import type { PageFailure, Upload, UploadArtifact, UploadFailure } from './uploads.types.ts'

export function normStatus(status: string): string {
  return status === 'failed' ? 'error' : (status || 'uploaded')
}

export function isFailed(upload: Upload): boolean {
  return normStatus(upload.status) === 'error'
}

// The badge is a PrimeVue Tag, so the state maps to a severity the theme
// already paints - no KickSide colour class in between.
export function statusSeverity(status: string): string {
  switch (normStatus(status)) {
    case 'completed': return 'success'
    case 'error': return 'danger'
    case 'processing': return 'info'
    default: return 'warn'
  }
}

export function statusLabel(status: string): string {
  const normalized = normStatus(status)
  return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

export function uploadLabel(upload: Upload): string {
  return (upload.filename || '').trim() || 'Untitled file'
}

const ERROR_BODY_LIMIT = 4 * 1024
const ERROR_REASON_LIMIT = 320

function readableReason(value: string): string {
  const reason = value.slice(0, ERROR_REASON_LIMIT + 1).trim()
  if (reason.startsWith('<') || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(reason)) return ''
  return reason.length > ERROR_REASON_LIMIT ? reason.slice(0, ERROR_REASON_LIMIT - 1).trimEnd() + '…' : reason
}

async function uploadErrorBody(body: unknown): Promise<unknown> {
  if (!(body instanceof Blob)) return body
  const type = body.type.split(';', 1)[0].trim()
  const json = type === 'application/json' || type.endsWith('+json')
  if (json ? body.size > ERROR_BODY_LIMIT : type && type !== 'text/plain') return undefined
  try {
    const text = await body.slice(0, ERROR_BODY_LIMIT).text()
    return json ? JSON.parse(text) : text
  } catch {
    return undefined
  }
}

export async function formatUploadRequestError(filename: string | undefined, cause: unknown, fallback: string): Promise<string> {
  const response = (cause as { response?: { data?: unknown; status?: number; statusText?: string } } | null)?.response
  const body = await uploadErrorBody(response?.data)
  const declaredReason = readableReason(typeof body === 'string' ? body : errMsg({ response: { data: body } }, ''))
  const status = response?.status
  const httpReason = status && status >= 400 ? readableReason(response?.statusText || '') || `HTTP ${status}` : ''
  const reason = declaredReason || httpReason || readableReason(errMsg({ message: (cause as Error | null)?.message }, '')) || fallback
  return `${filename || 'File'} · ${reason}`
}

// Short, human label instead of the raw mime (e.g. the very long
// application/vnd.openxmlformats-...wordprocessingml.document).
export function typeLabel(upload: Upload): string {
  const mime = upload.mime_type || ''
  if (mime.startsWith('image/')) return mime.slice(6).toUpperCase() + ' image'
  if (mime === 'application/pdf') return 'PDF'
  if (mime.includes('word') || mime.includes('opendocument.text')) return 'Word'
  if (mime.includes('sheet') || mime.includes('excel') || mime.includes('spreadsheet')) return 'Spreadsheet'
  if (mime.includes('presentation') || mime.includes('powerpoint')) return 'Presentation'
  if (mime === 'application/rtf') return 'Rich text'
  if (mime === 'application/epub+zip') return 'EPUB'
  if (mime === 'text/markdown') return 'Markdown'
  if (mime === 'text/csv') return 'CSV'
  if (mime === 'application/json') return 'JSON'
  if (mime.startsWith('text/')) return 'Text'
  const extension = (upload.filename || '').split('.').pop()
  return extension && extension !== upload.filename ? extension.toUpperCase() : (mime || 'File')
}

// Present a pipeline error to the user: drop the internal "namespace:entry:line:"
// location prefix and humanize raw byte counts.
export function formatError(raw: string): string {
  let message = raw.trim().replace(/^[\w.]+:[\w.]+:\d+:\s*/, '')
  message = message.replace(/(\d{4,})\s*bytes/g, (_match, count) => formatSize(Number(count)))
  message = message.replace(/\(max\s+(\d{4,})\)/g, (_match, count) => `(max ${formatSize(Number(count))})`)
  return message ? message.charAt(0).toUpperCase() + message.slice(1) : message
}

const TRANSCRIPTION_KEYS = ['ocr_error', 'asr_error', 'conversion_error']
const TRANSCRIPTION_MESSAGES: Record<string, string> = {
  transcription_failed: 'Text recognition failed.',
  persist_failed: 'The recognized text could not be saved.',
  storage_unavailable: 'The stored file could not be read.',
  storage_stat_failed: 'The stored file could not be read.',
  storage_read_failed: 'The stored file could not be read.',
  storage_pointer_missing: 'The stored file is missing.',
  no_text_detected: 'No text was found in this file.',
  too_large: 'The file is too large for transcription.',
  transcript_too_large: 'The transcript is too large to keep.',
  transcriber_missing: 'This audio has no text because no transcriber is installed. An administrator can add one in System > Modules. Then upload the file again.',
  transcriber_unavailable: 'This audio has no text because the transcriber could not be started. An administrator can check it in System > Modules. Then upload the file again.',
}
const TRANSCRIPTION_OUTCOMES = new Set(['no_text_detected', 'too_large', 'transcript_too_large', 'transcriber_missing', 'transcriber_unavailable'])

export interface UploadNotice {
  tone: 'error' | 'info'
  text: string
}

export function transcriptionCode(upload: Upload): string {
  for (const key of TRANSCRIPTION_KEYS) {
    const code = upload.meta?.[key]
    if (typeof code === 'string' && code) return code
  }
  return ''
}

function tooLarge(failure: PageFailure, subject: string, plural: string): string {
  const { size, width, height, max_bytes: maxBytes, max_edge: maxEdge } = failure
  const edge = Math.max(width || 0, height || 0)
  if (maxEdge && edge > maxEdge) {
    return `${subject} is ${width} × ${height} pixels; ${plural} up to ${maxEdge} pixels on the longest side can be read.`
  }
  if (maxBytes && size && size > maxBytes) {
    return `${subject} is ${formatSize(size)}; ${plural} up to ${formatSize(maxBytes)} can be read.`
  }
  return `${subject} is too large for text recognition.`
}

// One sentence for the page the server could not read, from its code and data.
function pageFailureReason(upload: Upload): string {
  const failure = upload.page_failure
  if (!failure) return ''
  const image = (upload.mime_type || '').startsWith('image/')
  const page = `Page ${failure.page}`
  let reason = ''
  if (failure.code === 'image_too_large') {
    reason = image ? tooLarge(failure, 'This image', 'images') : tooLarge(failure, page, 'pages')
  } else if (failure.code === 'unsupported_image_format') {
    reason = image ? 'This image format cannot be read by text recognition.' : `${page} is in an image format text recognition cannot read.`
  } else if (failure.code === 'transcription_failed' && !image) {
    reason = `Text recognition could not read page ${failure.page}.`
  } else if (failure.code === 'render_failed' && !image) {
    reason = `${page} could not be turned into an image for text recognition.`
  }
  const more = failure.failed_pages - 1
  if (!reason || image || more < 1) return reason
  return `${reason} ${more === 1 ? '1 more page' : `${more} more pages`} could not be read.`
}

// One sentence for the failure a stage named for the whole upload.
function uploadFailureReason(failure: UploadFailure | undefined): string {
  switch (failure?.code) {
    case 'document_too_large':
      return failure.size && failure.limit
        ? `This file is ${formatSize(failure.size)}; files up to ${formatSize(failure.limit)} can be added.`
        : 'This file is larger than files that can be added.'
    case 'document_unreadable':
      return 'This file could not be read. It may be damaged.'
    case 'recognition_unavailable':
      return 'Text recognition could not use its model. Retry, or check the recognition model in settings.'
    default:
      return ''
  }
}

// Why a failed upload failed, for the list row and the preview.
export function failureReason(upload: Upload): string {
  const code = transcriptionCode(upload)
  return uploadFailureReason(upload.failure) || pageFailureReason(upload) || TRANSCRIPTION_MESSAGES[code] ||
    (code ? 'Text recognition failed.' : upload.error ? formatError(upload.error) : 'Upload processing failed.')
}

export function uploadNotice(upload: Upload): UploadNotice | null {
  if (isFailed(upload)) return { tone: 'error', text: failureReason(upload) }
  const code = transcriptionCode(upload)
  if (!code || normStatus(upload.status) !== 'completed') return null
  if (TRANSCRIPTION_OUTCOMES.has(code)) return { tone: 'info', text: TRANSCRIPTION_MESSAGES[code] }
  return { tone: 'info', text: `${TRANSCRIPTION_MESSAGES[code] || 'Text recognition did not complete.'} The extracted text is shown.` }
}

export function canPreview(upload: Upload): boolean {
  const status = normStatus(upload.status)
  return status === 'completed' || status === 'error' || status === 'processing'
}

const TERMINAL = new Set(['completed', 'error'])

export function isWorking(upload: Upload): boolean {
  return !TERMINAL.has(normStatus(upload.status))
}

export function isPrimaryMarkdown(artifact: UploadArtifact): boolean {
  return artifact.role === 'primary' && (artifact.kind === 'markdown' || artifact.mime_type === 'text/markdown')
}

export function artifactLabel(artifact: UploadArtifact): string {
  if (isPrimaryMarkdown(artifact)) return 'Markdown'
  if (artifact.role === 'extracted-image') return artifact.label || 'Image'
  return artifact.label || artifact.role || artifact.kind || artifact.artifact_id
}

export function artifactMeta(artifact: UploadArtifact): string {
  const dimensions = typeof artifact.metadata?.width === 'number' && typeof artifact.metadata?.height === 'number'
    ? `${artifact.metadata.width}×${artifact.metadata.height}`
    : null
  const bits = [
    isPrimaryMarkdown(artifact) ? 'Converted markdown' : (artifact.role === 'extracted-image' ? 'Extracted image' : artifact.kind),
    artifact.mime_type,
    artifact.size ? formatSize(artifact.size) : null,
    dimensions,
    artifact.occurrence_count && artifact.occurrence_count > 1 ? `${artifact.occurrence_count} occurrences` : null,
  ]
  return bits.filter(Boolean).join(' · ')
}
