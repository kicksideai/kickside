// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const sheet = readFileSync(resolve(__dirname, '../../../../../../app/facade-src/custom/40-button.css'), 'utf8')

it('gives a small icon button a square of the small control height', () => {
  const body = sheet.match(/\.p-button\.p-component\.p-button-icon-only\.p-button-sm \{([^}]*)\}/)?.[1] ?? ''
  expect(body).toContain('width: var(--kx-control-height-sm, 30px)')
  expect(body).toContain('height: var(--kx-control-height-sm, 30px)')
})
