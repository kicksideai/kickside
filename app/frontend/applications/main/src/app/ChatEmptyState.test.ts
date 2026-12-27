// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import { routerKey } from 'vue-router'
import { AXIOS_INSTANCE, HOST_API } from '../constants'
import type { NavItem } from '../composables/useSurfaces'
import ChatEmptyState from './ChatEmptyState.vue'

const navItems = ref<NavItem[]>([])
const loaded = ref(true)
const loadNav = vi.fn(async () => {})

vi.mock('../composables/useSurfaces', () => ({
  useSurfaces: () => ({ navItems, loaded, loadNav }),
}))

function navItem(path: string): NavItem {
  return {
    id: path,
    path,
    label: path,
    icon: 'tabler:box',
    route_name: path.replace(/^\//, ''),
    category: '',
    order: 0,
  }
}

let wrapper: VueWrapper | undefined

beforeEach(() => {
  navItems.value = []
  loaded.value = true
  loadNav.mockClear()
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function mountEmptyState(getImpl: (url: string) => Promise<unknown>) {
  const api = { get: vi.fn(getImpl) }
  const host = { navigate: vi.fn() }
  const router = { push: vi.fn(async () => {}) }
  wrapper = mount(ChatEmptyState, {
    props: { modelValue: '' },
    global: {
      provide: {
        [AXIOS_INSTANCE as symbol]: api,
        [HOST_API as symbol]: host,
        [routerKey as symbol]: router,
      },
    },
  })
  return { wrapper, api, host, router }
}

describe('ChatEmptyState', () => {
  it('shows accessible system and connection links and navigates via Vue Router', async () => {
    navItems.value = [navItem('/system'), navItem('/connections')]
    const { wrapper: el, router } = mountEmptyState(async (url) => {
      if (url === '/api/v1/settings/tabs') {
        return { data: { success: true, tabs: [{ key: 'models' }, { key: 'modules' }, { key: 'appearance' }] } }
      }
      if (url === '/api/v1/models/classes') {
        return { data: { success: true, classes: [{ models: [] }] } }
      }
      return { data: { success: false } }
    })
    await flushPromises()

    const hrefs = el.findAll('.kx-chat-empty__link').map(a => a.attributes('href'))
    expect(hrefs).toEqual(['/system/models', '/system/modules', '/connections', '/system/appearance'])
    expect(el.find('.kx-chat-empty__cta').exists()).toBe(true)

    await el.get('.kx-chat-empty__cta').trigger('click')
    expect(router.push).toHaveBeenCalledWith('/system/models')

    await el.get('a[href="/connections"]').trigger('click')
    expect(router.push).toHaveBeenCalledWith('/connections')
  })

  it('omits system links and the Connect model CTA for non-admin accounts without /system', async () => {
    navItems.value = [navItem('/connections')]
    const { wrapper: el, api } = mountEmptyState(async (url) => {
      if (url === '/api/v1/models/classes') {
        return { data: { success: true, classes: [{ models: [] }] } }
      }
      throw new Error(`unexpected request: ${url}`)
    })
    await flushPromises()

    expect(api.get).not.toHaveBeenCalledWith('/api/v1/settings/tabs')
    expect(el.find('.kx-chat-empty__cta').exists()).toBe(false)
    const hrefs = el.findAll('.kx-chat-empty__link').map(a => a.attributes('href'))
    expect(hrefs).toEqual(['/connections'])
  })

  it('omits /connections and unavailable system tabs on a lean install', async () => {
    navItems.value = [navItem('/system')]
    const { wrapper: el } = mountEmptyState(async (url) => {
      if (url === '/api/v1/settings/tabs') {
        return { data: { success: true, tabs: [{ key: 'models' }] } }
      }
      if (url === '/api/v1/models/classes') {
        return { data: { success: true, classes: [{ models: [] }] } }
      }
      return { data: { success: false } }
    })
    await flushPromises()

    expect(el.find('.kx-chat-empty__cta').exists()).toBe(true)
    const hrefs = el.findAll('.kx-chat-empty__link').map(a => a.attributes('href'))
    expect(hrefs).toEqual(['/system/models'])
  })
})
