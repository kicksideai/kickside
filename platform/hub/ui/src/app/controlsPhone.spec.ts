// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// On a phone the filter shares a row with the hub token button when no sort select sits beside it,
// so the token button is never alone on a line.
it('lets the module filter share a row with the hub token on phones', () => {
  const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
  expect(css).toMatch(/\.km-controls \.km-filter \{ flex: 1 1 140px; width: auto; order: 5; \}/)
  expect(css).toMatch(/\.km-controls > \.km-sort \{ order: 3; flex: 1 1 100px; min-width: 0; width: auto; \}/)
})
