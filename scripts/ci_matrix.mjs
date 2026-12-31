#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Select native gates for a PR and its transitive in-repository consumers. */

import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { load, loadAll } from './yaml_safe.mjs'

export const MATRIX = '.github/module-matrix.json'
export const PRECHECK = 'kickside-ci/precheck'
export const PRECHECK_APP = 6318073

function cmpStr(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

function toPosix(p) {
  return p.split(path.sep).join('/')
}

function gitPaths(repository, ...args) {
  const output = execFileSync('git', args, { cwd: repository, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  const trimmed = output.replace(/\0+$/, '')
  return trimmed ? trimmed.split('\0') : []
}

function gitText(repository, ...args) {
  return execFileSync('git', args, { cwd: repository, encoding: 'utf8' }).trim()
}

export function owner(filePath, modules) {
  let best = null
  for (const mod of modules) {
    if (filePath.startsWith(mod + '/') && (!best || mod.length > best.length)) best = mod
  }
  return best
}

function testSource(relPath) {
  const parts = relPath.split('/')
  return (
    parts[0].startsWith('test') ||
    parts[parts.length - 1].startsWith('vitest.config.') ||
    /\.(?:spec|test)(?:\.[cm]?[jt]sx?)?$/.test(relPath) ||
    parts.slice(0, -1).some(part => part === 'test' || part === 'tests' || part === '__tests__')
  )
}

function changedMatrixModules(repository, base, head) {
  const rows = (revision) => {
    const content = execFileSync('git', ['show', `${revision}:${MATRIX}`], { cwd: repository, encoding: 'utf8' })
    const matrix = JSON.parse(content)
    const keys = Object.keys(matrix)
    if (keys.length !== 1 || keys[0] !== 'include') return null
    return new Map(matrix.include.map(row => [`${row.module}\0${row.engine}`, row]))
  }
  const before = rows(base)
  const after = rows(head)
  if (!before || !after) return null
  const changed = new Set()
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    if (JSON.stringify(before.get(key)) !== JSON.stringify(after.get(key))) {
      changed.add(key.split('\0')[0])
    }
  }
  return changed
}

function isRelativeTo(candidate, base) {
  const rel = path.relative(base, candidate)
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))
}

function targetPath(candidatePath, repository) {
  let target
  try {
    target = fs.realpathSync(candidatePath)
  } catch {
    target = path.resolve(candidatePath)
  }
  return isRelativeTo(target, repository) ? toPosix(path.relative(repository, target)) : null
}

export function dependencyGraph(repository, modules) {
  const repo = fs.realpathSync(repository)
  const identities = new Map()
  for (const mod of modules) {
    const manifest = load(fs.readFileSync(path.join(repo, mod, 'wippy.yaml'), 'utf8'))
    identities.set(`${manifest.organization}/${manifest.module}`, mod)
  }
  const consumers = new Map(modules.map(m => [m, new Set()]))
  const harnessConsumers = new Map(modules.map(m => [m, new Set()]))
  // Modules whose build or harness reads the test files of another module.
  const testConsumers = new Map(modules.map(m => [m, new Set()]))
  const testHarnessConsumers = new Map(modules.map(m => [m, new Set()]))
  const external = new Map([...modules, null].map(m => [m, new Set()]))
  const resolved = new Map([...modules, null].map(m => [m, new Set()]))

  for (const relPath of gitPaths(repo, 'ls-files', '-z')) {
    const source = path.join(repo, relPath)
    const mod = owner(relPath, modules)
    const harness = Boolean(mod && testSource(relPath.slice(mod.length + 1)))
    const deps = new Set()
    const read = (candidate) => {
      const target = targetPath(candidate, repo)
      const dep = target === null ? null : owner(target + '/', modules)
      if (!dep) return null
      deps.add(dep)
      const inside = target.slice(dep.length + 1)
      if (dep !== mod && (testSource(inside) || testSource(inside + '/'))) {
        (harness ? testHarnessConsumers : testConsumers).get(dep).add(mod)
      }
      return dep
    }

    let lstat
    try {
      lstat = fs.lstatSync(source)
    } catch {
      continue
    }
    if (lstat.isSymbolicLink()) read(source)
    const baseName = path.posix.basename(relPath)
    if (baseName === 'wippy.lock') {
      const lock = load(fs.readFileSync(source, 'utf8')) || {}
      for (const entry of lock.modules || []) {
        resolved.get(mod).add(entry.name)
        const dep = identities.get(entry.name)
        if (dep) deps.add(dep)
      }
    }
    const ext = path.posix.extname(relPath)
    if (ext === '.yaml' || ext === '.yml') {
      const text = fs.readFileSync(source, 'utf8')
      if (text.includes('ns.dependency') || baseName === '.wippy.yaml') {
        for (const doc of loadAll(text)) {
          if (doc && typeof doc === 'object' && !Array.isArray(doc)) {
            const replacements = doc.workspace?.replacements
            if (replacements && typeof replacements === 'object') {
              for (const [component, ref] of Object.entries(replacements)) {
                if (typeof ref !== 'string') continue
                if (read(path.resolve(path.dirname(source), ref))) resolved.get(mod).add(component)
              }
            }
            for (const entry of doc.entries || []) {
              if (entry && entry.kind === 'ns.dependency') {
                const dep = identities.get(entry.component)
                if (dep) deps.add(dep)
                else external.get(mod).add(entry.component)
              }
            }
          }
        }
      }
    }
    if (mod && ['.json', '.ts', '.tsx', '.js', '.mjs', '.vue'].includes(ext) && !lstat.isDirectory()) {
      const text = fs.readFileSync(source, 'utf8')
      for (const match of text.matchAll(/["'](\.{1,2}\/[^"'\n]+)["']/g)) {
        read(path.resolve(path.dirname(source), match[1]))
      }
    }
    for (const dep of deps) {
      (harness ? harnessConsumers : consumers).get(dep).add(mod)
    }
  }
  for (const mod of [...modules, null]) {
    const extSet = external.get(mod)
    const resSet = resolved.get(mod)
    let unresolved = false
    for (const item of extSet) {
      if (!resSet.has(item)) { unresolved = true; break }
    }
    if (unresolved) {
      for (const dep of modules) consumers.get(dep).add(mod)
    }
  }
  return { consumers, harnessConsumers, testConsumers, testHarnessConsumers }
}

export function selectMatrix(repository, eventName, event) {
  const repo = fs.realpathSync(repository)
  const matrix = JSON.parse(fs.readFileSync(path.join(repo, MATRIX), 'utf8'))
  if (eventName !== 'pull_request' || event.pull_request.head.ref.startsWith('release-please--')) {
    return matrix
  }
  const pr = event.pull_request
  const changed = gitPaths(repo, 'diff', '--name-only', '-z', '--no-renames', `${pr.base.sha}...${pr.head.sha}`, '--')
  const modules = [...new Set(matrix.include.map(row => row.module))].sort(cmpStr)
  const hasMatrixChange = changed.includes(MATRIX)
  const nonMatrixChanged = changed.filter(p => p !== MATRIX)
  const selected = new Set(nonMatrixChanged.map(p => owner(p, modules)))
  if (selected.has(null)) return matrix

  let matrixModules = new Set()
  if (hasMatrixChange) {
    const base = gitText(repo, 'merge-base', pr.base.sha, pr.head.sha)
    matrixModules = changedMatrixModules(repo, base, pr.head.sha)
    if (!matrixModules) return matrix
  }
  const { consumers, harnessConsumers, testConsumers, testHarnessConsumers } = dependencyGraph(repo, modules)
  // A module's own test files are read by its own gate, not by the modules that depend on it.
  const testFile = (file) => testSource(file.slice(owner(file, modules).length + 1))
  const sources = new Set(nonMatrixChanged.filter(p => !testFile(p)).map(p => owner(p, modules)))
  for (const mod of [...selected]) {
    for (const consumer of testConsumers.get(mod)) {
      if (consumer === null) return matrix
      sources.add(consumer)
    }
    for (const consumer of testHarnessConsumers.get(mod)) selected.add(consumer)
  }
  const pending = [...sources]
  while (pending.length > 0) {
    const current = pending.pop()
    for (const consumer of consumers.get(current) || []) {
      if (consumer === null) return matrix
      if (!sources.has(consumer)) {
        sources.add(consumer)
        pending.push(consumer)
      }
    }
  }
  for (const mod of sources) selected.add(mod)
  for (const mod of sources) {
    for (const hc of harnessConsumers.get(mod) || []) selected.add(hc)
  }
  for (const mod of matrixModules) selected.add(mod)
  return { include: matrix.include.filter(row => selected.has(row.module)) }
}

export function passedRows(answer, head, committed) {
  const runs = (answer.check_runs || []).filter(
    r => r && r.name === PRECHECK && r.app && r.app.id === PRECHECK_APP,
  )
  if (runs.length === 0) {
    return { rows: new Set(), base: null, reason: `no pre-check of app ${PRECHECK_APP} on ${head}` }
  }
  const run = runs.reduce((best, cur) => (cur.id > best.id ? cur : best), runs[0])
  if (run.head_sha !== head) {
    return { rows: new Set(), base: null, reason: `the pre-check is of another commit, ${run.head_sha}` }
  }
  if (run.status !== 'completed' || run.conclusion !== 'success') {
    return { rows: new Set(), base: null, reason: `the pre-check is ${run.conclusion || run.status}` }
  }
  const completedMs = Date.parse(run.completed_at)
  if (!Number.isFinite(completedMs) || completedMs / 1000 < committed) {
    return { rows: new Set(), base: null, reason: 'the pre-check is older than the head' }
  }
  let base
  let rows
  try {
    const text = JSON.parse(run.output.text)
    if (!text || typeof text !== 'object' || typeof text.base !== 'string' || !Array.isArray(text.rows)) {
      throw new Error('invalid')
    }
    base = text.base
    rows = new Set()
    for (const item of text.rows) {
      if (!Array.isArray(item) || item.length !== 2 || typeof item[0] !== 'string' || typeof item[1] !== 'string') {
        throw new Error('invalid')
      }
      rows.add(`${item[0]}\0${item[1]}`)
    }
  } catch {
    return { rows: new Set(), base: null, reason: 'the pre-check does not name its base and rows' }
  }
  return { rows, base, reason: `the pre-check passed ${rows.size} rows on ${head} merged into ${base}` }
}

function stillPassed(repository, rows, base, head) {
  const parents = gitText(repository, 'rev-list', '--parents', '-n1', 'HEAD').split(/\s+/).slice(1)
  if (parents.length !== 2 || parents[1] !== head) {
    return { rows: new Set(), reason: `the checkout is not a merge of ${head}` }
  }
  if (!/^[0-9a-f]{40}$/.test(base) || spawnSync('git', ['merge-base', '--is-ancestor', base, parents[0]], { cwd: repository, stdio: 'ignore' }).status !== 0) {
    return { rows: new Set(), reason: `main at ${parents[0]} does not contain the base of the pre-check, ${base}` }
  }
  const changed = new Set(
    selectMatrix(repository, 'pull_request', {
      pull_request: { base: { sha: base }, head: { sha: parents[0], ref: 'main' } },
    }).include.map(row => `${row.module}\0${row.engine}`),
  )
  const kept = new Set()
  let again = 0
  for (const key of rows) {
    if (changed.has(key)) again++
    else kept.add(key)
  }
  return {
    rows: kept,
    reason: again > 0 ? `${again} of them run again, main changed since the pre-check` : 'main did not change them since',
  }
}

async function precheck(repository, head) {
  const committed = Number.parseInt(gitText(repository, 'show', '-s', '--format=%ct', head), 10)
  const query = new URLSearchParams({ check_name: PRECHECK, filter: 'latest', per_page: '100' }).toString()
  let rows
  let base
  let reason
  try {
    const url = `${process.env.GITHUB_API_URL}/repos/${process.env.GITHUB_REPOSITORY}/commits/${head}/check-runs?${query}`
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 30_000)
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
        signal: controller.signal,
      })
      const payload = await response.json()
      ;({ rows, base, reason } = passedRows(payload, head, committed))
    } finally {
      clearTimeout(timer)
    }
  } catch (error) {
    return { rows: new Set(), reason: `GitHub gave no usable answer about the pre-check (${error})` }
  }
  if (rows.size === 0) return { rows, reason }
  const checked = stillPassed(repository, rows, base, head)
  return { rows: checked.rows, reason: `${reason}; ${checked.reason}` }
}

export function remainingRows(matrix, passed) {
  return { include: matrix.include.filter(row => !passed.has(`${row.module}\0${row.engine}`)) }
}

async function main() {
  let repository = process.cwd()
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--repository' && args[i + 1]) repository = args[++i]
    else throw new Error(`Unknown argument: ${args[i]}`)
  }
  const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
  const eventName = process.env.GITHUB_EVENT_NAME
  const selected = selectMatrix(repository, eventName, event)
  const modules = [...new Set(selected.include.map(row => row.module))].sort(cmpStr)
  let matrix = selected
  if (JSON.stringify(selected) !== JSON.stringify(selectMatrix(repository, 'push', event))) {
    const { rows: passed, reason } = await precheck(repository, event.pull_request.head.sha)
    matrix = remainingRows(selected, passed)
    console.log(`Pre-check: ${reason}`)
    const includedSet = new Set(matrix.include)
    const skipped = selected.include.filter(row => !includedSet.has(row))
    console.log(skipped.length > 0 ? 'Not run again, passed in the pre-check:' : 'Pre-check covers no selected row: every selected row runs')
    for (const row of skipped) console.log(`  ${row.module} / ${row.engine}`)
  }
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `matrix=${JSON.stringify(matrix)}\nmodules=${JSON.stringify(modules)}\n`,
  )
  console.log(`Select ${modules.length} modules / ${matrix.include.length} module-engine jobs`)
  console.log(modules.join('\n'))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(err => {
    process.stderr.write(`${err.stderr || ''}${err.message}\n`)
    process.exit(1)
  })
}
