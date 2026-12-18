// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// On a phone the module controls are two per row (each takes half the row), so the hub token button is never alone on a line.
it('gives every module control half the row on phones', () => {
  const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
  const phone = css.slice(css.indexOf('@media (max-width: 720px) {\n  /* Two controls per row'))
  expect(phone).toMatch(/\.km-controls > \.p-button, \.km-controls > \.km-hub-auth, \.km-controls > \.km-sort, \.km-controls \.km-filter \{ flex: 1 1 calc\(50% - 4px\)/)
})
