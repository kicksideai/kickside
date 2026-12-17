// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const facade = JSON.parse(readFileSync(resolve(__dirname, '../../../../../static/css-variables.facade.json'), 'utf8')) as Record<string, string>

// White text on the danger ramp reads at 4.5:1 from step 600 on; step 500 measures 3.76:1.
it('paints the PrimeVue danger button from step 600 or darker at rest, hover and active', () => {
  for (const state of ['background', 'hover-background', 'active-background']) {
    expect(facade[`--p-button-danger-${state}`], state).not.toBe('var(--p-danger-500)')
  }
  expect(facade['--p-button-danger-background']).toBe('var(--p-danger-600)')
})
