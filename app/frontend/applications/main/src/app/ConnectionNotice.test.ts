// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ConnectionNotice from './ConnectionNotice.vue'

it('says that KickSide does not answer, how to start it, and that the page recovers', () => {
  const notice = mount(ConnectionNotice).get('[role=alert]')
  expect(notice.text()).toBe('KickSide does not answer. If you stopped it, start it again in the terminal; this page then continues by itself.')
})
