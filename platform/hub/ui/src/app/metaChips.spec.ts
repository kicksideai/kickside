// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// The last chip of a module card ends in an ellipsis (its text is the tooltip) instead of running past the card.
it('truncates the last module card chip with an ellipsis', () => {
  const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
  const rule = css.split('\n').find(line => line.startsWith('.feat-meta .meta-pill:last-child'))
  expect(rule).toContain('display: block')
  expect(rule).toContain('text-overflow: ellipsis')
})
