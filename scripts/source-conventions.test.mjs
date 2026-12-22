// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SKIP = new Set(['.git', '.wippy', 'node_modules'])
const DECODE_ALLOWED = new Set(['tostring', 'type', 'string.sub'])
const ERROR_NAME = '(?:err(?:or)?|failure|[A-Za-z_]\\w*_(?:err|error|failure)|(?:err|error)_\\w+)'

function walk(bases, predicate) {
  const out = []
  for (const base of bases) {
    const start = join(ROOT, base)
    if (!existsSync(start)) continue
    function visit(dir) {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (SKIP.has(entry.name)) continue
        const full = join(dir, entry.name)
        if (entry.isDirectory()) visit(full)
        else if (predicate(entry.name, full)) out.push(full)
      }
    }
    visit(start)
  }
  return out.sort()
}

function callArguments(source, openParen) {
  let depth = 0
  let quote = null
  const args = []
  let start = openParen + 1
  for (let i = openParen; i < source.length; i += 1) {
    const ch = source[i]
    if (quote) {
      if (ch === '\\') { i += 1; continue }
      if (ch === quote) quote = null
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '(' || ch === '{' || ch === '[') {
      depth += 1
    } else if (ch === ')' || ch === '}' || ch === ']') {
      depth -= 1
      if (depth === 0) {
        args.push(source.slice(start, i).trim())
        return { args, end: i }
      }
    } else if (ch === ',' && depth === 1) {
      args.push(source.slice(start, i).trim())
      start = i + 1
    }
  }
  return null
}

function maskLuaLexemes(source) {
  const re = /(?<comment>--\[(?<ce>=*)\[[\s\S]*?\]\k<ce>\]|--[^\n]*)|(?<long>\[(?<se>=*)\[[\s\S]*?\]\k<se>\])|(?<str>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g
  return source.replace(re, (...args) => {
    const groups = args.at(-1)
    const raw = args[0]
    if (groups.comment !== undefined) return raw.replace(/[^\n]/g, ' ')
    return `"${raw.slice(1, -1).replace(/[^\n]/g, ' ')}"`
  })
}

function withoutCaseConversion(code) {
  const chars = [...code]
  const re = /\bstring\.(?:lower|upper)\s*\(/g
  for (const m of code.matchAll(re)) {
    const parsed = callArguments(code, m.index + m[0].length - 1)
    if (!parsed || parsed.args.length !== 1) continue
    for (let i = m.index; i < m.index + m[0].length; i += 1) {
      if (chars[i] !== '\n') chars[i] = ' '
    }
    if (chars[parsed.end] !== '\n') chars[parsed.end] = ' '
  }
  return chars.join('')
}

function isStageErrorResult(code, offset, helpers) {
  const tail = code.slice(offset).replace(/^\s+/, '')
  if (!tail.startsWith(',')) return false
  const third = tail.slice(1).replace(/^\s+/, '')
  const variable = third.match(/^(?:err(?:or)?|[A-Za-z_]\w*_(?:err|error))\b/)
  if (variable) return /^\s*(?:$|\n|;|end\b|elseif\b|else\b)/.test(third.slice(variable[0].length))
  const call = third.match(/^([A-Za-z_][A-Za-z0-9_.:]*)\s*\(/)
  if (!call || (!helpers.has(call[1]) && call[1] !== 'errors.new' && call[1] !== 'errors.wrap')) return false
  const parsed = callArguments(third, call[0].length - 1)
  return Boolean(parsed && /^\s*(?:$|\n|;|end\b|elseif\b|else\b)/.test(third.slice(parsed.end + 1)))
}

function lineNumber(source, offset) {
  let line = 1
  for (let i = 0; i < offset; i += 1) {
    if (source[i] === '\n') line += 1
  }
  return line
}

function nativeErrorViolations(source) {
  const code = withoutCaseConversion(maskLuaLexemes(source))
  const helpers = new Set([...code.matchAll(/\bfunction\s+([A-Za-z_]\w*(?:[.:][A-Za-z_]\w*)*)\s*\([^)]*\)\s*:\s*error\b/g)].map(m => m[1]))
  const found = []
  for (const m of code.matchAll(/\breturn\s+(?:nil|false)\s*,\s*(?:(?:nil|false)\s*,\s*)*"\s*"/g)) {
    if (!isStageErrorResult(code, m.index + m[0].length, helpers)) {
      found.push([m.index, 'literal error return'])
    }
  }
  const caseConv = '(?:\\s*:\\s*(?:lower|upper)\\s*\\(\\s*\\))*'
  const render = `(?:tostring\\s*\\(\\s*${ERROR_NAME}\\b(?:\\s+or\\s+[A-Za-z_]\\w*)?\\s*\\)|${ERROR_NAME}\\s*:\\s*message\\s*\\(\\s*\\))${caseConv}`
  const aliases = new Set()
  for (;;) {
    const expr = render + (aliases.size ? `|\\b(?:${[...aliases].sort().join('|')})\\b` : '')
    const re = new RegExp(`\\b(?:local\\s+)?([A-Za-z_]\\w*)\\s*=\\s*(?:${expr})(?![\\w.:])`, 'g')
    let changed = false
    for (const m of code.matchAll(re)) {
      if (!aliases.has(m[1])) { aliases.add(m[1]); changed = true }
    }
    if (!changed) break
  }
  const expr = `(?:${render}${aliases.size ? `|\\b(?:${[...aliases].sort().join('|')})\\b` : ''})${caseConv}`
  const operand = `(?:${expr}|\\b${ERROR_NAME}\\b)${caseConv}`
  const machineOrLiteral = '(?:"(?:\\s*)"|\\b[A-Za-z_]\\w*\\.ERROR(?:\\.[A-Za-z_]\\w*)+)'
  const patterns = [
    new RegExp(`${operand}\\s*:\\s*(?:find|match)\\s*\\(`, 'g'),
    new RegExp(`\\bstring\\.(?:find|match)\\s*\\(\\s*${operand}\\s*,`, 'g'),
    new RegExp(`\\b[A-Za-z_]\\w*\\s*\\[\\s*${expr}\\s*\\]`, 'g'),
    new RegExp(`${operand}\\s*(?:==|~=)\\s*${machineOrLiteral}`, 'g'),
    new RegExp(`${machineOrLiteral}\\s*(?:==|~=)\\s*${operand}`, 'g'),
  ]
  const offsets = new Set()
  for (const pattern of patterns) {
    for (const m of code.matchAll(pattern)) offsets.add(m.index)
  }
  for (const offset of [...offsets].sort((a, b) => a - b)) {
    found.push([offset, 'error text matching'])
  }
  return found.sort((a, b) => a[0] - b[0])
}

// Released migrations are immutable once shipped and are never edited.
const RELEASED_MIGRATION_SKIP = new Set([
  'core/core/src/migrations/24_workload_identity.lua',
])

test('converted modules return native errors and avoid error message matching', () => {
  const modules = JSON.parse(readFileSync(join(ROOT, 'scripts/native-error-modules.json'), 'utf8'))
  assert.ok(Array.isArray(modules) && modules.length > 0 && new Set(modules).size === modules.length)
  for (const skipped of RELEASED_MIGRATION_SKIP) {
    assert.ok(existsSync(join(ROOT, skipped)), `skipped released migration is missing: ${skipped}`)
  }
  const violations = []
  for (const mod of modules) {
    const srcRoot = join(ROOT, mod, 'src')
    assert.ok(existsSync(srcRoot), `${mod}/src is missing`)
    for (const file of walk([`${mod}/src`], name => name.endsWith('.lua'))) {
      const rel = relative(ROOT, file)
      if (RELEASED_MIGRATION_SKIP.has(rel)) continue
      const source = readFileSync(file, 'utf8')
      for (const [offset, reason] of nativeErrorViolations(source)) {
        violations.push(`${rel}:${lineNumber(source, offset)}: ${reason}`)
      }
    }
  }
  assert.deepEqual(violations, [])
})

test('harness replacements target module package directories, never /src', () => {
  const violations = []
  for (const file of walk(['core', 'platform', 'app'], name => name === '.wippy.yaml')) {
    const lines = readFileSync(file, 'utf8').split('\n')
    for (let i = 0; i < lines.length; i += 1) {
      if (/kickside\/[a-zA-Z0-9_-]+:\s.*\/src\/?$/.test(lines[i])) {
        violations.push(`${relative(ROOT, file)}:${i + 1}: ${lines[i].trim()}`)
      }
    }
  }
  assert.deepEqual(violations, [])
})

test('harness app:db entries use sqlite_path instead of literal :memory:', () => {
  const violations = []
  for (const file of walk(['core', 'platform', 'app'], name => name === '_index.yaml')) {
    const lines = readFileSync(file, 'utf8').split('\n')
    let indent = null
    for (let i = 0; i < lines.length; i += 1) {
      const item = lines[i].match(/^(\s*)- name: (\S+)\s*$/)
      if (item) {
        indent = item[2] === 'db' ? item[1] : null
        continue
      }
      if (indent !== null && /^\s+file:\s*["']?:memory:["']?\s*$/.test(lines[i])) {
        violations.push(`${relative(ROOT, file)}:${i + 1}: ${lines[i].trim()}`)
      }
    }
  }
  assert.deepEqual(violations, [])
})

test('sqlite_path harnesses declare both override and vars default', () => {
  const violations = []
  for (const index of walk(['core', 'platform', 'app'], name => name === '_index.yaml')) {
    const text = readFileSync(index, 'utf8')
    if (!text.includes('kind: db.sql.sqlite') || !text.includes('${sqlite_path}')) continue
    const cfg = [join(dirname(index), '.wippy.yaml'), join(dirname(dirname(index)), '.wippy.yaml')].find(existsSync)
    const rel = relative(ROOT, index)
    if (!cfg) {
      violations.push(`no .wippy.yaml for harness index: ${rel}`)
      continue
    }
    const cfgText = readFileSync(cfg, 'utf8')
    const cfgRel = relative(ROOT, cfg)
    if (!/["']?app:db:file["']?:\s*["']?\$\{sqlite_path\}["']?/.test(cfgText)) {
      violations.push(`missing app:db:file sqlite_path override: ${cfgRel} (for ${rel})`)
    }
    if (!/^\s+sqlite_path:/m.test(cfgText)) {
      violations.push(`missing vars.sqlite_path default: ${cfgRel} (for ${rel})`)
    }
  }
  assert.deepEqual(violations, [])
})

test('json.decode never receives a multi-return call expression as its final argument', () => {
  const violations = []
  for (const file of walk(['core', 'platform', 'app/src'], name => name.endsWith('.lua'))) {
    const source = readFileSync(file, 'utf8')
    for (const m of source.matchAll(/json\.decode\s*\(/g)) {
      const parsed = callArguments(source, m.index + m[0].length - 1)
      if (!parsed || !parsed.args.length) continue
      const last = parsed.args.at(-1)
      const call = last.match(/^([A-Za-z_][A-Za-z0-9_.:]*)\s*\(/)
      if (!call || DECODE_ALLOWED.has(call[1])) continue
      const inner = callArguments(last, call[0].length - 1)
      if (inner && inner.end === last.length - 1) {
        const line = lineNumber(source, m.index)
        violations.push(`${relative(ROOT, file)}:${line}: ${source.split('\n')[line - 1].trim()}`)
      }
    }
  }
  assert.deepEqual(violations, [])
})
