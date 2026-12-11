// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The authenticated API for this standalone page. Modules bundled from their
// owners import it as the host proxy's `api`; requests carry the stored session.
import axios from 'axios'
import { notifySessionExpired, readToken } from './session.ts'

export const api = axios.create({ headers: { Accept: 'application/json' } })

api.interceptors.request.use((config) => {
  const token = readToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

api.interceptors.response.use(undefined, (error) => {
  if (error?.response?.status === 401) notifySessionExpired()
  return Promise.reject(error)
})

export function apiMessage(cause: unknown, fallback: string): string {
  const body = (cause as { response?: { data?: { error?: unknown } } })?.response?.data
  if (typeof body?.error === 'string' && body.error.trim()) return body.error.trim()
  if (cause instanceof Error && cause.message && !/status code \d+|Network Error/.test(cause.message)) return cause.message
  return fallback
}
