// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'

const facade = JSON.parse(readFileSync(resolve(__dirname, '../../../../../static/css-variables.facade.json'), 'utf8')) as Record<string, string>

function luminance(rgb: string): number {
  const channels = (rgb.match(/\d+/g) ?? []).slice(0, 3).map(Number).map(value => {
    const unit = value / 255
    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

// The Wippy theme paints the filled danger button with the danger 500 step and white text, and
// outlined and text danger buttons with that step as ink; the base colour decides all of them.
it('the light danger base colour carries white text and ink on white at 4.5:1', () => {
  const base = facade['--p-danger']
  expect(typeof base).toBe('string')
  expect(1.05 / (luminance(base) + 0.05)).toBeGreaterThanOrEqual(4.5)
})
