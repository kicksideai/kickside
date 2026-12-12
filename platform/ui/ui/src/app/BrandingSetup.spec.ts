// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'

const calls: { method: string; url: string; body?: unknown }[] = []
const emitted: { event: string; detail: unknown }[] = []
const nav = { logo_url: '', layout: 'vertical' }
const limits = {
  max_bytes: 2 * 1024 * 1024,
  formats: [
    { label: 'PNG', mime: 'image/png', extensions: ['png'] },
    { label: 'JPG', mime: 'image/jpeg', extensions: ['jpg', 'jpeg'] },
  ],
}

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: async (url: string) => {
      calls.push({ method: 'GET', url })
      return { data: { success: true, config: { ...nav }, logo_upload: limits } }
    },
    put: vi.fn(async (url: string, body: unknown) => {
      calls.push({ method: 'PUT', url, body })
      return { status: 200, data: { success: true } }
    }),
    post: async (url: string) => {
      calls.push({ method: 'POST', url })
      return { data: { success: true, url: '/logo.png' } }
    },
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({}),
  useEvents: () => (event: string, detail: unknown) => { emitted.push({ event, detail }) },
}))
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], render: () => null } }))

const { default: BrandingSetup } = await import('./BrandingSetup.vue')

beforeEach(() => {
  calls.length = 0
  emitted.length = 0
  nav.logo_url = ''
  nav.layout = 'vertical'
})

async function open() {
  const wrapper = mount(BrandingSetup)
  await flushPromises()
  return wrapper
}

describe('branding form element', () => {
  it('saves only the changed layout and reports a change', async () => {
    const wrapper = await open()
    const radios = wrapper.findAll<HTMLInputElement>('input[type="radio"]')
    expect(radios.map(r => r.element.value)).toEqual(['vertical', 'horizontal'])
    expect(radios[0].element.checked).toBe(true)
    await radios[1].setValue(true)
    expect(emitted).toContainEqual({ event: 'change', detail: { logo_url: '', layout: 'horizontal' } })
    await wrapper.get('[data-primary]').trigger('click')
    await flushPromises()
    expect(calls).toContainEqual({ method: 'PUT', url: '/api/v1/nav/config', body: { layout: 'horizontal' } })
    expect(emitted).toContainEqual({ event: 'done', detail: { changed: true } })
  })

  it.each([
    ['shows the API error', Object.assign(new Error('Request failed'), {
      response: { status: 422, data: { error: 'Choose a different navigation layout.' } },
    }), 'Choose a different navigation layout.'],
    ['shows the exception message', new Error('Connection reset by peer'), 'Connection reset by peer'],
    ['shows the fallback when there is no message', { response: { status: 422, data: {} } },
      'The logo and layout could not be saved. Try again.'],
  ])('%s when saving the layout', async (_scenario, cause, message) => {
    vi.mocked(api.put).mockRejectedValueOnce(cause)
    const wrapper = await open()
    await wrapper.findAll('input[type="radio"]')[1].setValue(true)
    await wrapper.get('[data-primary]').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe(message)
  })

  it.each([
    ['Choose a different navigation layout.', 'Choose a different navigation layout.'],
    [undefined, 'The logo and layout could not be saved. Try again.'],
  ])('shows the failed save response with error %s', async (error, message) => {
    vi.mocked(api.put).mockResolvedValueOnce({ status: 200, data: { success: false, error } })
    const wrapper = await open()
    await wrapper.findAll('input[type="radio"]')[1].setValue(true)
    await wrapper.get('[data-primary]').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe(message)
    expect(emitted.some(event => event.event === 'done')).toBe(false)
  })

  it('reports no change without writing when nothing changed', async () => {
    const wrapper = await open()
    await wrapper.get('[data-primary]').trigger('click')
    await flushPromises()
    expect(calls.filter(c => c.method !== 'GET')).toEqual([])
    expect(emitted).toContainEqual({ event: 'done', detail: { changed: false } })
  })

  it('shows the upload limits Appearance reports and checks a chosen file before uploading', async () => {
    const wrapper = await open()
    expect(wrapper.text()).toContain('PNG, JPG · up to 2 MB.')
    const input = wrapper.get<HTMLInputElement>('input[type="file"]')
    expect(input.attributes('accept')).toBe('image/png,.png,image/jpeg,.jpg,.jpeg')
    Object.defineProperty(input.element, 'files', { value: [new File(['<svg/>'], 'logo.svg', { type: 'image/svg+xml' })], configurable: true })
    await input.trigger('change')
    await flushPromises()
    expect(wrapper.text()).toContain('Choose a PNG, JPG image.')
    expect(calls.some(c => c.url === '/api/v1/nav/logo')).toBe(false)
  })

  it('reports skip and back to the host', async () => {
    const wrapper = await open()
    const buttons = wrapper.findAll('button')
    await buttons.find(b => b.text() === 'Skip for now')!.trigger('click')
    await buttons.find(b => b.text() === 'Back')!.trigger('click')
    expect(emitted.map(e => e.event)).toEqual(['skip', 'back'])
  })
})
