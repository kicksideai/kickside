// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The workspace identity Appearance owns: its name, logo and navigation layout.
// The setup page reads it once and the rail shows each edit as it happens.
import { reactive, ref } from 'vue'
import { api } from '@wippy-fe/proxy'

export type NavLayout = 'vertical' | 'horizontal'

export interface Identity {
  name: string
  logoUrl: string
  layout: NavLayout
  saved: { name: string; logoUrl: string; layout: NavLayout }
}

// The logo formats and size Appearance accepts, as its settings read reports them.
export interface LogoUpload {
  max_bytes: number
  formats: { label: string; mime: string; extensions: string[] }[]
}

interface NavConfigResponse {
  config?: { title?: string; logo_url?: string; layout?: string }
  logo_upload?: LogoUpload
}

export function useIdentity() {
  const identity = reactive<Identity>({
    name: '', logoUrl: '', layout: 'vertical',
    saved: { name: '', logoUrl: '', layout: 'vertical' },
  })
  const logoUpload = ref<LogoUpload | null>(null)

  async function load() {
    const { data } = await api.get<NavConfigResponse>('/api/v1/nav/list', { params: { manage: 1 } })
    const config = data.config || {}
    identity.name = config.title || ''
    identity.logoUrl = config.logo_url || ''
    identity.layout = config.layout === 'horizontal' ? 'horizontal' : 'vertical'
    identity.saved = { name: identity.name, logoUrl: identity.logoUrl, layout: identity.layout }
    logoUpload.value = data.logo_upload || null
  }

  // save writes only the given Appearance settings.
  async function save(fields: { title?: string; logo_url?: string; layout?: NavLayout }) {
    const { data } = await api.put<{ success?: boolean; error?: string }>('/api/v1/nav/config', fields)
    if (!data?.success) throw new Error(data?.error || 'The workspace settings could not be saved.')
    if (fields.title !== undefined) identity.saved.name = fields.title
    if (fields.logo_url !== undefined) identity.saved.logoUrl = fields.logo_url
    if (fields.layout !== undefined) identity.saved.layout = fields.layout
  }

  return { identity, logoUpload, load, save }
}
