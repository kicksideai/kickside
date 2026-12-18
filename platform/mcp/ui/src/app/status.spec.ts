// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

// The active chip text is the success colour mixed toward the text colour, not the bare success step.
it('reads the active status chip from the text-mixed success colour', () => {
  const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
  const block = css.slice(css.indexOf('.kx-status-on {'), css.indexOf('}', css.indexOf('.kx-status-on {')))
  expect(block).toContain('color: color-mix(in srgb, var(--p-success-500) 60%, var(--p-text-color))')
})
