// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, shallowMount } from '@vue/test-utils'
import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Uploads from './uploads.vue'
import { failureReason, uploadNotice } from './uploads.format'
import type { Upload } from './uploads.types'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
const props = ref({ route: '' })
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))
vi.mock('../constants', () => ({ useComponentProps: () => props, useComponentEvents: () => vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get, post: vi.fn(), delete: vi.fn() },
  host: { confirm: async () => true },
  loadByTagName: () => Promise.resolve(),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useHostVisibilityRefresh: (refresh: () => void) => onMounted(refresh) }
})
vi.mock('@kickside/ui-kit/componentRealtime', () => ({ subscribeComponentMeta: vi.fn() }))

const GENERIC = 'Upload processing failed. Check the file and try again.'
const MB = 1024 * 1024

const failed = (fields: Partial<Upload>): Upload => ({
  uuid: '0b0c9a52-55a5-4a39-9a2b-4f3e6a1d1d10', filename: 'scan.bmp', size: 4.5 * MB, mime_type: 'image/bmp',
  status: 'error', error: GENERIC, created_at: 0, meta: { ocr_error: 'transcription_failed' }, ...fields,
})

describe('the reason a failed upload gives', () => {
  it.each([
    {
      kind: 'an image over the size budget',
      upload: failed({ page_failure: { page: 1, code: 'image_too_large', failed_pages: 1, size: 4.5 * MB, width: 1500, height: 1000, max_bytes: 3.75 * MB, max_edge: 8000 } }),
      reason: 'This image is 4.5 MB; images up to 3.8 MB can be read.',
    },
    {
      kind: 'an image over the edge budget',
      upload: failed({ page_failure: { page: 1, code: 'image_too_large', failed_pages: 1, size: MB, width: 9000, height: 3000, max_bytes: 3.75 * MB, max_edge: 8000 } }),
      reason: 'This image is 9000 × 3000 pixels; images up to 8000 pixels on the longest side can be read.',
    },
    {
      kind: 'an image over a budget the record does not name',
      upload: failed({ page_failure: { page: 1, code: 'image_too_large', failed_pages: 1, size: 4.5 * MB } }),
      reason: 'This image is too large for text recognition.',
    },
    {
      kind: 'a document page over the size budget, with more failed pages',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', page_failure: { page: 3, code: 'image_too_large', failed_pages: 3, size: 9 * MB, max_bytes: 3.75 * MB, max_edge: 2576 } }),
      reason: 'Page 3 is 9.0 MB; pages up to 3.8 MB can be read. 2 more pages could not be read.',
    },
    {
      kind: 'a document page in a format recognition cannot read',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', page_failure: { page: 2, code: 'unsupported_image_format', failed_pages: 1 } }),
      reason: 'Page 2 is in an image format text recognition cannot read.',
    },
    {
      kind: 'a document page recognition could not read, with one more failed page',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', page_failure: { page: 1, code: 'transcription_failed', failed_pages: 2 } }),
      reason: 'Text recognition could not read page 1. 1 more page could not be read.',
    },
    {
      kind: 'an image recognition could not read',
      upload: failed({ mime_type: 'image/png', page_failure: { page: 1, code: 'transcription_failed', failed_pages: 1 } }),
      reason: 'Text recognition failed.',
    },
    {
      kind: 'a document over the size limit',
      upload: failed({ mime_type: 'application/pdf', filename: 'large.pdf', size: 6 * 1024, meta: {}, failure: { code: 'document_too_large', size: 6 * 1024, limit: 5000 } }),
      reason: 'This file is 6.0 KB; files up to 4.9 KB can be added.',
    },
    {
      kind: 'a document over a limit the record does not name',
      upload: failed({ mime_type: 'application/pdf', filename: 'large.pdf', meta: {}, failure: { code: 'document_too_large' } }),
      reason: 'This file is larger than files that can be added.',
    },
    {
      kind: 'a document that cannot be read',
      upload: failed({ mime_type: 'application/pdf', filename: 'broken.pdf', meta: {}, failure: { code: 'document_unreadable' } }),
      reason: 'This file could not be read. It may be damaged.',
    },
    {
      kind: 'recognition whose model could not be used',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', failure: { code: 'recognition_unavailable' } }),
      reason: 'Text recognition could not use its model. Retry, or check the recognition model in settings.',
    },
    {
      kind: 'a document page that could not be turned into an image',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', page_failure: { page: 4, code: 'render_failed', failed_pages: 1 } }),
      reason: 'Page 4 could not be turned into an image for text recognition.',
    },
    {
      kind: 'a document failure ahead of its page failure',
      upload: failed({ mime_type: 'application/pdf', filename: 'scan.pdf', failure: { code: 'recognition_unavailable' }, page_failure: { page: 1, code: 'transcription_failed', failed_pages: 1 } }),
      reason: 'Text recognition could not use its model. Retry, or check the recognition model in settings.',
    },
    {
      kind: 'a failure code the screen does not know',
      upload: failed({ mime_type: 'application/pdf', meta: {}, failure: { code: 'something_new' } }),
      reason: GENERIC,
    },
    {
      kind: 'a failure the server gave no code for',
      upload: failed({ mime_type: 'application/pdf', meta: {} }),
      reason: GENERIC,
    },
  ])('names $kind', ({ upload, reason }) => {
    expect(failureReason(upload)).toBe(reason)
  })
})

describe('audio that no transcriber could read', () => {
  it.each([
    ['transcriber_missing', 'This audio has no text because no transcriber is installed. An administrator can add one in System > Modules. Then upload the file again.'],
    ['transcriber_unavailable', 'This audio has no text because the transcriber could not be started. An administrator can check it in System > Modules. Then upload the file again.'],
  ])('says why and what to do for %s', (code, text) => {
    const upload = failed({ status: 'completed', error: undefined, mime_type: 'audio/wav', filename: 'call.wav', meta: { asr_error: code } })
    expect(uploadNotice(upload)).toEqual({ tone: 'info', text })
  })
})

describe('the Uploads screen', () => {
  beforeEach(() => {
    props.value = { route: '' }
    vi.resetAllMocks()
  })

  it('shows the reason on the failed row and in its preview', async () => {
    const upload = failed({ page_failure: { page: 1, code: 'image_too_large', failed_pages: 1, size: 4.5 * MB, width: 1500, height: 1000, max_bytes: 3.75 * MB, max_edge: 8000 } })
    const reason = 'This image is 4.5 MB; images up to 3.8 MB can be read.'
    get.mockImplementation(async (url: string) => {
      if (url.endsWith('/list')) return { data: { success: true, uploads: [upload], meta: { total: 1 } } }
      if (url.endsWith('/artifacts')) return { data: { success: true, artifacts: [] } }
      return { data: { success: true, upload } }
    })
    const wrapper = shallowMount(Uploads, { global: { stubs: {
      UploadPreviewDrawer: false,
      Drawer: { props: ['visible'], template: '<section v-if="visible"><slot /></section>' },
    } } })
    try {
      await flushPromises()
      const row = wrapper.get('[data-testid="uploads-row-reason"]')
      expect(row.text()).toBe(reason)
      expect(row.attributes('title')).toBe(reason)
      await wrapper.get('[data-testid="uploads-row-preview"]').trigger('click')
      await flushPromises()
      expect(wrapper.get('[data-testid="uploads-preview-error"]').text()).toBe(reason)
    } finally {
      wrapper.unmount()
    }
  })
})
