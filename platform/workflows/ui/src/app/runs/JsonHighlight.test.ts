// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import JsonHighlight from './JsonHighlight.vue'

describe('JsonHighlight', () => {
  it('tokenizes JSON keys, strings, numbers, and booleans without raw HTML injection', () => {
    const payload = JSON.stringify({ high_or_critical: 2, ok: true, note: '<img src=x onerror=alert(1)>' }, null, 2)
    const wrapper = mount(JsonHighlight, { props: { text: payload } })
    expect(wrapper.findAll('.wf-j-key').map((el) => el.text())).toEqual(['"high_or_critical"', '"ok"', '"note"'])
    expect(wrapper.findAll('.wf-j-num').map((el) => el.text())).toEqual(['2'])
    expect(wrapper.findAll('.wf-j-bool').map((el) => el.text())).toEqual(['true'])
    expect(wrapper.findAll('.wf-j-str').map((el) => el.text())).toEqual(['"<img src=x onerror=alert(1)>"'])
    expect(wrapper.find('img').exists()).toBe(false)
  })
})
