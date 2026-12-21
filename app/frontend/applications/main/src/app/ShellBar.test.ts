// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { mount } from '@vue/test-utils'
import ShellBar from './ShellBar.vue'
import { SHELL_BAR_KEY } from './shellBar'

function mountBar(title: string) {
  return mount(ShellBar, {
    global: {
      provide: {
        [SHELL_BAR_KEY as symbol]: { title: ref(title), sessionsRoute: ref(false), openNavigation: () => {}, openSessions: () => {} },
      },
    },
  })
}

describe('ShellBar', () => {
  it('names the current page beside the menu button, with the full name as its tooltip', () => {
    const name = mountBar('Connections').get('.shell-bar-title')
    expect(name.text()).toBe('Connections')
    expect(name.attributes('title')).toBe('Connections')
  })

  it('shows only the buttons when no menu entry owns the page', () => {
    expect(mountBar('').find('.shell-bar-title').exists()).toBe(false)
  })
})
