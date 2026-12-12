// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The workspace identity Appearance owns: its name, logo and navigation layout.
// The setup page reads it once and the rail shows each edit as it happens.
import { reactive } from 'vue'
import { api } from '@wippy-fe/proxy'
import { ApiResponseError } from '../../../../ui/ui/src/apiMessage.ts'

export type NavLayout = 'vertical' | 'horizontal'

export interface Identity {
  name: string
  logoUrl: string
  layout: NavLayout
  saved: { name: string; logoUrl: string; layout: NavLayout }
}

interface NavConfigResponse {
  config?: { title?: string; logo_url?: string; layout?: string }
}

export function useIdentity() {
  const identity = reactive<Identity>({
    name: '', logoUrl: '', layout: 'vertical',
    saved: { name: '', logoUrl: '', layout: 'vertical' },
  })

  async function load() {
    const { data } = await api.get<NavConfigResponse>('/api/v1/nav/list', { params: { manage: 1 } })
    const config = data.config || {}
    identity.name = config.title || ''
    identity.logoUrl = config.logo_url || ''
    identity.layout = config.layout === 'horizontal' ? 'horizontal' : 'vertical'
    identity.saved = { name: identity.name, logoUrl: identity.logoUrl, layout: identity.layout }
  }

  // save writes only the given Appearance settings.
  async function save(fields: { title?: string; logo_url?: string; layout?: NavLayout }) {
    const response = await api.put<{ success?: boolean }>('/api/v1/nav/config', fields)
    if (!response.data?.success) throw new ApiResponseError(response, 'The workspace settings could not be saved.')
    if (fields.title !== undefined) identity.saved.name = fields.title
    if (fields.logo_url !== undefined) identity.saved.logoUrl = fields.logo_url
    if (fields.layout !== undefined) identity.saved.layout = fields.layout
  }

  return { identity, load, save }
}
