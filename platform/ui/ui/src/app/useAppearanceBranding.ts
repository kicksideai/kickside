import { ref, type Ref } from 'vue'
import { api } from '@wippy-fe/proxy'
import { ApiResponseError } from '../apiMessage.ts'
import { logoUploadProblem, type LogoUploadLimits } from './logoUpload.ts'

interface AppearanceBrandingOptions {
  logoUrl: Ref<string>
  // The limits the settings read reports; the server checks every upload.
  limits: Ref<LogoUploadLimits | null | undefined>
  error: Ref<string>
  apiError: (error: unknown, fallback: string) => string
}

export function useAppearanceBranding({ logoUrl, limits, error, apiError }: AppearanceBrandingOptions) {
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
      const response = await api.post('/api/v1/nav/logo', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      const { data } = response
      if (!data?.success || !data.url) throw new ApiResponseError(response, 'upload failed')
      logoUrl.value = data.url
    } catch (cause) {
      error.value = apiError(cause, 'upload failed')
    } finally {
      uploadingLogo.value = false
      input.value = ''
    }
  }

  function removeLogo() { logoUrl.value = '' }

  return { uploadingLogo, uploadLogo, removeLogo }
}
