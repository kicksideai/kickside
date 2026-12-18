// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// One create action per screen: the header owns it, the empty state is text and icon only.
it('has no create button inside the empty state', () => {
  const source = readFileSync(resolve(__dirname, 'automations.vue'), 'utf8')
  const empty = source.slice(source.indexOf('No automations yet'), source.indexOf('No matches'))
  expect(empty).not.toContain('<Button')
})
