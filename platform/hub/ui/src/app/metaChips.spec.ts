// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// On a phone the version, downloads and licence chips of a module card wrap instead of running past the card.
it('lets the module card chips wrap on phones', () => {
  const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
  const phone = css.slice(css.indexOf('@media (max-width: 767px)'))
  expect(phone).toMatch(/\.feat-meta\s*{[^}]*flex-wrap:\s*wrap/)
  expect(phone).toMatch(/\.feat-meta \.meta-pill:last-child\s*{[^}]*overflow:\s*visible/)
})
