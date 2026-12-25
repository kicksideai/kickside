// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getIcon } from '@iconify/vue'
import { hostIcons, registerHostIcons } from './hostIcons'

const HOST_FILES = [
  'app/ArtifactPanel.vue',
  'app/ChatEmptyState.vue',
  'app/MessagesDrawer.vue',
]

describe('host-mounted sessions icons', () => {
  it('registers every Tabler icon used in host-mounted components offline', () => {
    registerHostIcons()

    const expected = new Set<string>(['tabler:x', 'tabler:chevron-down'])
    for (const rel of HOST_FILES) {
      const source = readFileSync(resolve(__dirname, rel), 'utf8')
      for (const match of source.matchAll(/\btabler:[a-z0-9-]+\b/g)) {
        expected.add(match[0])
      }
    }

    expect(expected.size).toBeGreaterThanOrEqual(7)
    for (const name of expected) {
      const glyph = getIcon(name)
      expect(glyph, `${name} must be bundled for host-mounted components`).toBeTruthy()
      expect(glyph?.body.length, `${name} must have SVG path data`).toBeGreaterThan(0)
    }

    // Keep the emitted subset tight instead of bundling all 5,000+ Tabler icons.
    expect(Object.keys(hostIcons.icons).length).toBeLessThan(50)
  })
})
