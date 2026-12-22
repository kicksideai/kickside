// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

// `--p-*` belongs to the platform. A module may read any token the platform publishes and set a component token on its
// own class. CSS reports no error for a name that nothing publishes: the declaration drops, or its fallback stays.

/** The two files that between them define what `--p-*` means here. */
const FACADE_JSON = ['app', 'static', 'css-variables.facade.json']
const THEME_CSS = ['node_modules', '@wippy-fe', 'theme', 'theme-config.css']

interface Violation { file: string, token: string, fallback: boolean }

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = join(HERE, '..', '..', '..', '..', '..')
const SKIP = new Set(['node_modules', 'dist', 'coverage', '.vite', 'static'])

function walk(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    // TypeScript reads tokens too, in strings and style templates; specs only mention them.
    else if (p.endsWith('.css') || p.endsWith('.vue')
      || (p.endsWith('.ts') && !p.endsWith('.test.ts') && !p.endsWith('.spec.ts'))) out.push(p)
  }
  return out
}

/** The theme package in the nearest node_modules. */
function findThemeConfig(): string | null {
  let dir = HERE
  for (let i = 0; i < 8; i++) {
    const p = join(dir, ...THEME_CSS)
    if (existsSync(p)) return p
    const up = dirname(dir)
    if (up === dir) break
    dir = up
  }
  return null
}

/** Everything the platform publishes: the facade's variables and the theme package's declarations; each has names of its own. */
function publishedVocabulary(): Set<string> {
  const names = new Set<string>()

  const facade = join(REPO, ...FACADE_JSON)
  if (existsSync(facade)) {
    // Names are read at every level; dark values are nested under "@dark".
    for (const m of readFileSync(facade, 'utf8').matchAll(/"(--p-[a-z0-9-]+)"\s*:/gi)) names.add(m[1])
  }

  const theme = findThemeConfig()
  if (theme) {
    const css = readFileSync(theme, 'utf8')
    for (const m of css.matchAll(/(--p-[a-z0-9-]+)\s*:/gi)) names.add(m[1])
  }

  return names
}

/** Every module surface a `--p-*` read can hide in. */
function sources(): string[] {
  // The sign-in interface comes from the components checkout beside this repository.
  const sso = join(REPO, '..', 'components', 'sso', 'ui', 'src')
  expect(existsSync(sso), `the components checkout is missing: ${sso}`).toBe(true)
  const files = [...walk(HERE), ...walk(join(REPO, 'app', 'facade-src')), ...walk(sso)]
  // Modules, the sheets of the ui-kit, and the template that new modules are copied from.
  const roots: [string, string[]][] = [
    [join(REPO, 'platform'), ['ui', 'src']],
    [join(REPO, 'platform'), ['package']],
    [join(REPO, 'app', 'templates'), ['ui', 'src']],
  ]
  for (const [dir, leaf] of roots) {
    if (!existsSync(dir)) continue
    for (const mod of readdirSync(dir)) files.push(...walk(join(dir, mod, ...leaf)))
  }
  return files
}

describe('theme vocabulary', () => {
  const published = publishedVocabulary()

  it('resolves the published vocabulary', () => {
    expect(findThemeConfig(), '@wippy-fe/theme/theme-config.css not found - run npm install').not.toBeNull()
    expect(existsSync(join(REPO, ...FACADE_JSON)), 'css-variables.facade.json missing').toBe(true)
    expect(published.size).toBeGreaterThan(300)
    expect(sources().length, 'no source files scanned - a root moved or REPO resolved wrong').toBeGreaterThan(200)
  })

  it('reads only --p-* tokens the platform publishes', () => {
    const violations: Violation[] = []

    for (const file of sources()) {
      const css = readFileSync(file, 'utf8')

      // A file may read back a component token that it sets itself.
      const local = new Set<string>()
      for (const m of css.matchAll(/(--p-[a-z0-9-]+)\s*:/gi)) local.add(m[1])

      for (const m of css.matchAll(/var\(\s*(--p-[a-z0-9-]+)\s*(,)?/gi)) {
        const token = m[1]
        if (published.has(token) || local.has(token)) continue
        violations.push({ file: relative(REPO, file), token, fallback: Boolean(m[2]) })
      }
    }

    const report = violations
      .map(v => `${v.file}: var(${v.token})${v.fallback ? ' [has a fallback, so it renders - and silently stops tracking the theme]' : ' [no fallback: the declaration drops]'}`)
      .join('\n')

    expect(report, `--p-* tokens nothing publishes:\n${report}`).toBe('')
  })
})
