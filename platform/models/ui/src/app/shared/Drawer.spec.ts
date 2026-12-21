// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PrimeDrawer from 'primevue/drawer'
import Drawer from './Drawer.vue'
import css from '../../styles.css?raw'
import index from '../../../../src/_index.yaml?raw'

describe('Models editor delivery and scrolling', () => {
  it('assigns the scrolling body to the provider editor without scrolling its footer', () => {
    const wrapper = mount(Drawer, {
      props: { open: true, title: 'Fixture provider' },
      slots: { default: '<form>Provider fields</form>', footer: '<button>Save provider</button>' },
    })
    const drawer = wrapper.getComponent(PrimeDrawer)
    expect(drawer.props('pt')).toEqual({ content: { class: 'km-drawer-content' } })
    const rule = css.match(/\.km-drawer-content\s*\{([^}]+)\}/)?.[1]
    expect(rule).toBeDefined()
    expect(rule).toMatch(/min-height:\s*0;/)
    expect(rule).toMatch(/overflow-y:\s*auto;/)
    expect(rule).toMatch(/overscroll-behavior:\s*contain;/)
    wrapper.unmount()
  })

  it('revalidates stable editor bundle names at the module static mount', () => {
    const mount = index.split('name: ui_static')[1]?.split(/\n  - name:/)[0]
    expect(mount).toContain('path: /kickside-models')
    expect(mount).toContain('cache: "no-cache"')
  })
})
