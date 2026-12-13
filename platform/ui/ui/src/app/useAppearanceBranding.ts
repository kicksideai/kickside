import { ref, type Ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { logoUploadProblem, type LogoUploadLimits } from './logoUpload.ts'

interface AppearanceBrandingOptions {
  logoUrl: Ref<string>
  // The limits the settings read reports; the server checks every upload.
  limits: Ref<LogoUploadLimits | null | undefined>
  error: Ref<string>
  apiError: (error: unknown, fallback: string) => string
  uploadFallback?: string
}

export function useAppearanceBranding({ logoUrl, limits, error, apiError, uploadFallback = 'upload failed' }: AppearanceBrandingOptions) {
  const uploadingLogo = ref(false)

  async function uploadLogo(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files && input.files[0]
    if (!file) return
    const problem = limits.value ? logoUploadProblem(file, limits.value) : ''
    if (problem) { error.value = problem; input.value = ''; return }
    uploadingLogo.value = true
    error.value = ''
    try {
      const form = new FormData()
      form.append('logo', file)
      const { data } = await api.post<{ success?: boolean; url?: string; error?: string }>(
        '/api/v1/nav/logo', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      if (data?.success && data.url) logoUrl.value = data.url
      else error.value = data?.error || uploadFallback
    } catch (cause) {
      error.value = apiError(cause, uploadFallback)
    } finally {
      uploadingLogo.value = false
      input.value = ''
    }
  }

  function removeLogo() { logoUrl.value = '' }

  return { uploadingLogo, uploadLogo, removeLogo }
}
