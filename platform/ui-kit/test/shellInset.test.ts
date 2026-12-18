// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const head = readFileSync(resolve(__dirname, '../package/kx-head.css'), 'utf8')

// On a phone the shell floats its menu button over the start of the page. The shared page header starts after it.
it('starts the page header row after the shell inset on phones, with the icon beside the title', () => {
  const phone = head.slice(head.indexOf('@media (max-width: 767px)'))
  expect(phone).toContain('padding-inline-start: calc(var(--kx-shell-inset-start, 0px)')
  expect(phone).toMatch(/\.kx-head-text\s*{[^}]*flex:\s*1 1 0/)
})
