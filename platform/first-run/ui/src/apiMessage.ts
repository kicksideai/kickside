// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// apiMessage returns the error an API answered with, or the fallback for
// transport failures that carry no message for a person.
export function apiMessage(cause: unknown, fallback: string): string {
  const body = (cause as { response?: { data?: { error?: unknown } } })?.response?.data
  if (typeof body?.error === 'string' && body.error.trim()) return body.error.trim()
  if (cause instanceof Error && cause.message && !/status code \d+|Network Error/.test(cause.message)) return cause.message
  return fallback
}
