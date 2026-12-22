// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import ts from 'typescript'

const ENTRIES = ['index', 'artifacts', 'artifact_panel', 'artifact_coordinator', 'chat_coordinator', 'chat_empty_state']

// A managed host imports entries in a new frame before tag declaration runs.
describe('managed component entry exports', () => {
  for (const name of ENTRIES) {
    it(`exports the factory from the served ${name} entry`, () => {
      const source = readFileSync(resolve(__dirname, `../../static/${name}.js`), 'utf8')
      const module = ts.createSourceFile(`${name}.js`, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
      const exports = module.statements.flatMap(node => ts.isExportDeclaration(node) && node.exportClause && ts.isNamedExports(node.exportClause)
        ? node.exportClause.elements.map(specifier => specifier.name.text) : [])
      expect(exports).toContain('webComponent')
    })
  }
})

// The host layout names these two tags (`coordinators.chat` and the `chat`
// panel's `emptyState`); a tag that is not registered, or whose entry is not
// built, leaves the chat panel without its router or its empty state.
describe('chat panel components are registered and built', () => {
  // No YAML parser in this package: each registry entry starts at a "- name:" line.
  const text = readFileSync(resolve(__dirname, '../../src/_index.yaml'), 'utf8')
  const blocks = text.split(/^ {2}- name: /m).slice(1)
  const field = (block: string, key: string) => new RegExp(`^ {6}${key}: (.+)$`, 'm').exec(block)?.[1].trim()
  const entry = (name: string) => blocks.find(block => block.startsWith(`${name}\n`))

  it.each([
    ['chat_coordinator_view', 'kickside-chat-coordinator', 'chat_coordinator.js'],
    ['chat_empty_state_view', 'kickside-chat-empty-state', 'chat_empty_state.js'],
  ])('%s declares %s from a served entry', (entryName, tag, entryPoint) => {
    const block = entry(entryName)

    expect(block).toBeDefined()
    expect(field(block!, 'type')).toBe('view.component')
    expect(field(block!, 'tag_name')).toBe(tag)
    expect(field(block!, 'base_path')).toBe('kickside-sessions')
    expect(field(block!, 'entry_point')).toBe(entryPoint)
    expect(field(block!, 'auto_register')).toBe('true')
    expect(existsSync(resolve(__dirname, `../../static/${entryPoint}`))).toBe(true)
  })

  it('every declared view.component entry point is a built entry', () => {
    const declared = blocks
      .filter(block => field(block, 'type') === 'view.component')
      .map(block => String(field(block, 'entry_point')).replace(/\.js$/, ''))

    expect(declared.length).toBeGreaterThanOrEqual(6)
    for (const name of declared) expect(ENTRIES).toContain(name)
  })
})
