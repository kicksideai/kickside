import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

describe('automation checkbox theme contract', () => {
  it.each(['src/styles.css', 'src/task-styles.css', 'src/trigger-config/styles.css'])('%s draws checkboxes with the shared rule', (path) => {
    const css = read(path)
    expect(css).toMatch(/@import ["'](?:@kickside\/ui-kit\/kx-(?:controls|checkbox)|\.\/trigger-config\/styles)\.css["']/)
    expect(css).not.toContain('accent-color')
    expect(css).not.toMatch(/input::before/)
  })

  // Destructive button contrast comes from the theme tokens; the module sheet
  // keeps no local override and the shared ui-kit rule uses the contrast token.
  it('leaves destructive button contrast to the theme', () => {
    const css = read('src/styles.css')
    const controlsCss = read('node_modules/@kickside/ui-kit/kx-controls.css')
    expect(css).not.toMatch(/\.kx-btn-danger/)
    expect(css).not.toMatch(/\.p-button-danger\s*\{/)
    expect(controlsCss).toMatch(/\.kx-btn-danger\s*\{[^}]*color:\s*var\(--p-danger-contrast-color\)/)
  })
})
