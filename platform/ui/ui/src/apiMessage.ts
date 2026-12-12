// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
interface ApiResponse {
  status: number
  data: unknown
}

// The host Axios client attaches a response only when a server answered.
export function apiErrorResponse(cause: unknown): ApiResponse | undefined {
  if (!cause || typeof cause !== 'object' || !('response' in cause)) return
  const { response } = cause
  if (!response || typeof response !== 'object' || !('status' in response) || typeof response.status !== 'number') return
  return { status: response.status, data: 'data' in response ? response.data : undefined }
}

export function apiMessage(cause: unknown, fallback: string): string {
  const body = apiErrorResponse(cause)?.data
  if (!body || typeof body !== 'object') return fallback
  if ('error' in body && typeof body.error === 'string' && body.error.trim()) return body.error.trim()
  if ('message' in body && typeof body.message === 'string' && body.message.trim()) return body.message.trim()
  return fallback
}

// Some endpoints report a failed operation in a successful HTTP response.
export class ApiResponseError extends Error {
  constructor(readonly response: ApiResponse, fallback: string) {
    super(apiMessage({ response }, fallback))
  }
}
