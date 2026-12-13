// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The logo formats and size Appearance accepts, as GET /nav/list?manage=1
// reports them in `logo_upload`, and how every logo picker presents them.

export interface LogoUploadFormat {
  label: string
  mime: string
  extensions: string[]
}

export interface LogoUploadLimits {
  max_bytes: number
  formats: LogoUploadFormat[]
}

const MB = 1024 * 1024

function megabytes(bytes: number): string {
  return `${Number((bytes / MB).toFixed(1))} MB`
}

// logoUploadAccept is the file input's accept list: each format's media type
// and extensions.
export function logoUploadAccept(limits: LogoUploadLimits | null | undefined): string | undefined {
  return limits?.formats.flatMap(format => [format.mime, ...format.extensions.map(ext => `.${ext}`)]).join(',')
}

// logoUploadHint names the accepted formats and the size limit.
export function logoUploadHint(limits: LogoUploadLimits | null | undefined): string {
  return limits ? `${limits.formats.map(format => format.label).join(', ')} · up to ${megabytes(limits.max_bytes)}.` : ''
}

// logoUploadProblem says why a chosen file cannot be uploaded, or returns ''
// when the limits accept it.
export function logoUploadProblem(file: Pick<File, 'type' | 'size'>, limits: LogoUploadLimits): string {
  if (!limits.formats.some(format => format.mime === file.type)) {
    return `Choose a ${limits.formats.map(format => format.label).join(', ')} image.`
  }
  if (file.size > limits.max_bytes) return `Choose an image up to ${megabytes(limits.max_bytes)}.`
  return ''
}
