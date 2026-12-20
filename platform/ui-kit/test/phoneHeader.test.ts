// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const head = readFileSync(resolve(__dirname, '../package/kx-head.css'), 'utf8')
const phone = head.slice(head.indexOf('@media (max-width: 767px)'))

// On a phone the shell's top bar carries the page name: the header drops icon, title and description.
it('drops the icon, title and description of the page header on phones', () => {
  expect(phone).toMatch(/\.kx-head-icon,\s*\.kx-head-text\s*{\s*display:\s*none/)
})

it('lets the search take the rest of the row beside the primary action on phones', () => {
  expect(phone).toMatch(/\.kx-head-actions\s*{[^}]*flex:\s*1 1 100%/)
  expect(phone).toMatch(/\.kx-head-actions \.kx-search\s*{[^}]*flex:\s*1 1 140px/)
})
