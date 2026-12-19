// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const css = readFileSync(resolve(__dirname, '../../../../../facade-src/host/40-chat-tab.css'), 'utf8')

// The navigation menu lists Chat, so a phone is not offered the edge tab.
it('hides the chat edge tab below the phone breakpoint', () => {
  const phone = css.slice(css.indexOf('@media (max-width: 767px)'))
  expect(phone).toMatch(/\.wippy-panel-tab\) \{ display: none; \}/)
})
