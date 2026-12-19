// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// On a phone the shell's top bar names the page: the System header keeps only its links.
it('hides the System header icon and title on phones and puts the links in the tab row', () => {
  const source = readFileSync(resolve(__dirname, 'system.vue'), 'utf8')
  const phone = source.slice(source.indexOf('@media (max-width: 767px)'))
  expect(phone).toMatch(/\.system-head \.kx-head-icon,\s*\.system-head \.kx-head-text\s*{\s*display:\s*none/)
  expect(phone).toMatch(/\.system-head\s*{\s*display:\s*contents/)
  expect(phone).toMatch(/\.system-head-links\s*{[^}]*grid-row:\s*1/)

  expect(phone).toMatch(/\.p-tablist-prev-button\)[^}]*position:\s*static !important/)
})
