// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const styles = readFileSync(resolve(__dirname, 'styles.css'), 'utf8')

describe('chat start note', () => {
  it('styles its links as links, apart from the note text', () => {
    const rule = /\.kx-chat-start-note a\s*\{([^}]*)\}/.exec(styles)?.[1] ?? ''
    expect(rule).toMatch(/color:\s*var\(--p-primary-color\)/)
    expect(rule).toMatch(/text-decoration:\s*underline/)
  })
})
