// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import CanvasToolbar from './CanvasToolbar.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))

let wrapper: VueWrapper | undefined
afterEach(() => wrapper?.unmount())

function toolbar(runActive: boolean, viewingRun = false) {
  return wrapper = mount(CanvasToolbar, {
    props: {
      paletteOpen: false, countLabel: '', canUndo: false, canRedo: false, viewingRun,
      layoutDir: 'TB', runsOpen: false, runActive, simBusy: false, publishedVersion: 1,
      exportBusy: false, historyOpen: false, publishBusy: false,
    },
    global: { plugins: [PrimeVue] },
  })
}

it('offers Run when no run is shown', () => {
  const button = toolbar(false).get('button[title="Run with an input"]')
  expect(button.text()).toBe('Run')
})

it('names the control that leaves a live run for what it does and says the run is not cancelled', async () => {
  const view = toolbar(true, false)
  const button = view.get('button[title="Close the run view. The run itself keeps going."]')
  expect(button.text()).toBe('Close run')
  expect(view.text()).not.toContain('Stop')
  await button.trigger('click')
  expect(view.emitted('run')).toHaveLength(1)
})

it('offers no run control in the toolbar while a run is viewed, the run banner leaves the view', () => {
  const view = toolbar(true, true)
  expect(view.find('button[title="Run with an input"]').exists()).toBe(false)
  expect(view.text()).not.toContain('Close run')
  expect(view.text()).not.toContain('Stop')
})

it('keeps Run available while a finished run is viewed', () => {
  const view = toolbar(false, true)
  expect(view.get('button[title="Run with an input"]').text()).toBe('Run')
})
