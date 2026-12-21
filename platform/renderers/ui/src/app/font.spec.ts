// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import postcss from 'postcss'
import { expect, it } from 'vitest'
import styles from '../styles.css?inline'

// test/font.browser.mjs compares the rendered typefaces in a browser.
it('leaves the typeface of a viewer to the page that shows it', () => {
  const fonts: string[] = []
  postcss.parse(styles).walkDecls('font-family', declaration => {
    const rule = declaration.parent
    if (rule?.type === 'rule' && (rule as postcss.Rule).selectors.includes(':host')) fonts.push(declaration.value)
  })
  expect(fonts.length).toBeGreaterThan(0)
  expect(fonts.at(-1)).toBe('inherit')
})
