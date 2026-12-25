// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Published documentation resolves from the application source tree.
import { describe, test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = join(APP, 'src/app')

const check = (cwd) => {
  const result = spawnSync('node', ['scripts/check-wiki-sources.mjs'], { cwd, encoding: 'utf8', timeout: 30000 })
  assert.ifError(result.error)
  return result
}

test('the application sources pass the checker', () => {
  const result = check(APP)
  assert.equal(result.status, 0, result.stdout + result.stderr)
})

test('published pages include their source content', () => {
  const pages = []
  const declarations = readdirSync(SOURCES, { recursive: true, withFileTypes: true })
    .filter((item) => item.name === '_index.yaml')
    .map((item) => join(item.parentPath ?? item.path, item.name))
  for (const declaration of declarations) {
    for (const entry of readFileSync(declaration, 'utf8').split(/^\s*- name: /m).slice(1)) {
      if (!entry.includes('type: wippy.documentation.page')) continue
      const name = entry.split('\n')[0]
      const match = entry.match(/^\s+content: file:\/\/(\S+)\s*$/m)
      assert.ok(match, `${name}: page content must reference its source file`)
      const source = join(dirname(declaration), match[1])
      assert.ok(statSync(source, { throwIfNoEntry: false })?.isFile(), `${name}: page source must ship with the application`)
      assert.ok(readFileSync(source, 'utf8').trim(), `${name}: page source must contain documentation`)
      pages.push(name)
    }
  }
  assert.ok(pages.length, 'Application must declare documentation pages')
})

const HOME = `- name: documentation.home
  kind: registry.entry
  meta:
    type: wippy.documentation.page
  data:
    path: README.md
    document_kind: guide
    content: file://README.md
`

const NESTED = `- name: documentation.page
  kind: registry.entry
  meta:
    type: wippy.documentation.page
  data:
    path: docs/page.md
    document_kind: guide
    content: file://../docs/page.md
- name: documentation.template
  kind: registry.entry
  meta:
    type: wippy.documentation.page
  data:
    path: templates/plugin/plugin-template.md
    document_kind: guide
    content: file://../templates/plugin/plugin-template.md
- name: documentation.navigation
  kind: registry.entry
  meta:
    type: wippy.documentation.navigation
  data:
    items:
      - title: Pages
        items:
          - document: app:documentation.home
          - document: app:documentation.page
          - document: app:documentation.template
`

describe('the documentation checker', () => {
  let root

  const write = (name, content) => {
    mkdirSync(dirname(join(root, name)), { recursive: true })
    writeFileSync(join(root, name), content)
  }
  const registry = (rootIndent, nestedIndent) => {
    for (const [name, entries, indent] of [['_index.yaml', HOME, rootIndent], ['registry/_index.yaml', NESTED, nestedIndent]]) {
      const indented = entries.replace(/^(?=.*\S)/gm, ' '.repeat(indent))
      write(`src/app/${name}`, `version: "1.0"\nnamespace: app\nentries:\n${indented}`)
    }
  }
  const edit = (name, from, to) => {
    const path = join(root, 'src/app', name)
    writeFileSync(path, readFileSync(path, 'utf8').replaceAll(from, to))
  }
  const rejects = (message) => {
    const result = check(root)
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes(message), result.stderr)
  }

  beforeEach(() => {
    root = mkdtempSync(join(APP, 'test/wiki-check-'))
    symlinkSync(join(APP, 'node_modules'), join(root, 'node_modules'), 'dir')
    write('scripts/check-wiki-sources.mjs', readFileSync(join(APP, 'scripts/check-wiki-sources.mjs'), 'utf8'))
    write('templates/plugin/README.md', '# Template\n')
    write('src/app/templates/plugin/plugin-template.md', '# Template\n')
    write('src/app/documentation.lua', 'return {}\n')
    write('test/documentation/src/documentation.lua', 'return {}\n')
    write('src/app/README.md', '# Home\n')
    write('src/app/docs/page.md', '# Page\n')
    registry(0, 2)
  })
  afterEach(() => rmSync(root, { recursive: true, force: true }))

  test('registry sequences accept both indentation styles', () => {
    for (const indentation of [[0, 2], [2, 0]]) {
      registry(...indentation)
      const result = check(root)
      assert.equal(result.status, 0, result.stdout + result.stderr)
      assert.ok(result.stdout.includes('Documentation source check passed (3 pages,'), result.stdout)
    }
  })

  test('registry fields accept YAML quoting, order and comments', () => {
    write('src/app/_index.yaml', `version: "1.0"
namespace: app
entries:
- data:
    content: "file://README.md"
    document_kind: 'guide'
    path: "README.md" # published path
  meta: {type: 'wippy.documentation.page'}
  kind: "registry.entry"
  name: 'documentation.home'
`)
    const result = check(root)
    assert.equal(result.status, 0, result.stdout + result.stderr)
  })

  test('navigation rejects unknown pages', () => {
    for (const indentation of [[0, 2], [2, 0]]) {
      registry(...indentation)
      edit('registry/_index.yaml', 'document: app:documentation.home', 'document: "app:documentation.missing"')
      rejects('Documentation navigation references an unknown page: app:documentation.missing')
    }
  })

  test('unpublished sources fail', () => {
    write('src/app/docs/unpublished.md', '# Unpublished\n')
    rejects('Documentation page is not published by a registry entry: docs/unpublished.md')
  })

  test('invalid page fields fail', () => {
    edit('_index.yaml', '    document_kind: guide\n', '')
    rejects('Invalid documentation page entry: documentation.home')
  })

  test('malformed YAML fails', () => {
    appendFileSync(join(root, 'src/app/_index.yaml'), 'invalid: [\n')
    rejects('YAMLParseError')
  })

  test('a definition wiki fails', () => {
    appendFileSync(join(root, 'src/app/_index.yaml'), '- name: definition\n  kind: ns.definition\n  wiki: []\n')
    rejects('Documentation must use wippy.documentation.page registry entries')
  })

  test('legacy dashboards-plugin references fail', () => {
    write('src/app/docs/page.md', '# Page\n\nUse `kickside/dashboards-plugin`.\n')
    rejects('Forbidden legacy reference (legacy dashboards-plugin package) in documentation page: docs/page.md')
  })
})
