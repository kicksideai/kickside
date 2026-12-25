#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Publish the exact native archives verified against a Release Please PR. */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  DEFAULT_HUB_REGISTRY,
  approvedManifest,
  companionModules,
  declaredDependencies,
  registryEnv,
  withInstalledArtifacts,
  withPreparedArtifact,
} from './release_artifacts.mjs'

function cmpStr(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

function git(repository, ...args) {
  return execFileSync('git', args, { cwd: repository, encoding: 'utf8' }).trim()
}

function digest(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

export function publicationOrder(repository, modules, wippy) {
  if (modules.length < 2) return modules
  const sorted = [...modules].sort((a, b) => {
    const ab = a.targets.includes('build') ? 1 : 0
    const bb = b.targets.includes('build') ? 1 : 0
    return ab - bb || cmpStr(a.path, b.path)
  })
  const positions = new Map(sorted.map((m, i) => [m.name, i]))
  const buildDependencies = new Map()
  const depsOf = new Map()
  const indegree = new Map()
  const dependents = new Map()
  for (const m of sorted) {
    indegree.set(m.name, 0)
    dependents.set(m.name, [])
  }
  for (const mod of sorted) {
    const deps = declaredDependencies(wippy, { source: path.join(repository, mod.path), module: mod })
    if (mod.targets.includes('build')) {
      const inputs = execFileSync('make', ['-s', '--no-print-directory', 'release-build-inputs', `MOD=${mod.module}`], {
        cwd: repository,
        encoding: 'utf8',
      })
      for (const p of inputs.split(/\r?\n/).filter(Boolean)) {
        if (!buildDependencies.has(p)) {
          buildDependencies.set(p, declaredDependencies(wippy, { source: path.join(repository, p) }))
        }
        for (const d of buildDependencies.get(p)) deps.add(d)
      }
    }
    const localDeps = [...deps].filter(d => positions.has(d))
    depsOf.set(mod.name, localDeps)
    indegree.set(mod.name, localDeps.length)
    for (const d of localDeps) dependents.get(d).push(mod.name)
  }

  const ready = []
  for (const m of sorted) {
    if (indegree.get(m.name) === 0) ready.push(positions.get(m.name))
  }
  ready.sort((a, b) => a - b)
  const ordered = []
  while (ready.length > 0) {
    const mod = sorted[ready.shift()]
    ordered.push(mod)
    for (const dep of dependents.get(mod.name)) {
      const next = indegree.get(dep) - 1
      indegree.set(dep, next)
      if (next === 0) {
        ready.push(positions.get(dep))
        ready.sort((a, b) => a - b)
      }
    }
  }
  if (ordered.length !== sorted.length) {
    // Find a cycle for the error message.
    const remaining = new Set(sorted.filter(m => indegree.get(m.name) > 0).map(m => m.name))
    const visiting = []
    const visited = new Set()
    const findCycle = (node) => {
      const idx = visiting.indexOf(node)
      if (idx >= 0) return [...visiting.slice(idx), node]
      if (visited.has(node)) return null
      visiting.push(node)
      for (const dep of depsOf.get(node)) {
        if (!remaining.has(dep)) continue
        const found = findCycle(dep)
        if (found) return found
      }
      visiting.pop()
      visited.add(node)
      return null
    }
    let cycle = [...remaining]
    for (const node of remaining) {
      const found = findCycle(node)
      if (found) { cycle = found; break }
    }
    throw new Error(`Companion publication dependency cycle: ${cycle.join(' -> ')}`)
  }
  return ordered
}

export function verifiedRelease(repository, evidence, { verifyOnly }) {
  const release = JSON.parse(fs.readFileSync(path.join(evidence, 'release.json'), 'utf8'))
  const { base, head: candidate, source_tree: tree } = release
  if (release.repository !== 'kickside' || ![base, candidate, tree].every(v => /^[0-9a-f]{40}$/.test(v))) {
    throw new Error('Expected a Kickside release proof with exact commit and tree IDs')
  }
  if (git(repository, 'status', '--porcelain', '--untracked-files=all')) {
    throw new Error('Release must have a clean checkout')
  }
  const head = git(repository, 'rev-parse', 'HEAD')
  if (git(repository, 'show', '-s', '--format=%P', head) !== base) {
    throw new Error('Tagged release parent differs from the verified Release Please base')
  }
  if (git(repository, 'rev-parse', 'HEAD^{tree}') !== tree) {
    throw new Error('Tagged release tree differs from the verified Release Please head')
  }

  const before = JSON.parse(git(repository, 'show', `${base}:.release-please-manifest.json`))
  const versions = JSON.parse(fs.readFileSync(path.join(repository, '.release-please-manifest.json'), 'utf8'))
  const paths = Object.entries(versions).filter(([p, v]) => before[p] !== v).map(([p]) => p).sort(cmpStr)
  const removed = Object.keys(before).some(k => !Object.hasOwn(versions, k))
  if (removed || JSON.stringify(release.changed_public_paths) !== JSON.stringify(paths)) {
    throw new Error('Tagged release manifest changes differ from verification')
  }
  const modules = companionModules(repository, paths)
  if (paths.includes('app')) {
    const app = JSON.parse(fs.readFileSync(path.join(repository, '.github/modules.json'), 'utf8')).modules.app
    modules.push({ ...app, path: 'app', version: versions.app, name: `${app.organization}/${app.module}` })
  }
  const packages = JSON.parse(fs.readFileSync(path.join(repository, 'release-please-config.json'), 'utf8')).packages
  const manifestBytes = fs.readFileSync(path.join(evidence, 'artifacts.json'))
  const approved = approvedManifest(repository, head)
  if (approved === null && !verifyOnly) {
    throw new Error('Qualified publication requires a Hub-Artifact-Manifest-SHA256 trailer')
  }
  if (approved !== null && approved !== createHash('sha256').update(manifestBytes).digest('hex')) {
    throw new Error('Evidence manifest differs from the tagged Hub-Artifact-Manifest-SHA256')
  }
  const proofs = JSON.parse(manifestBytes.toString('utf8'))
  const engines = ['sqlite', 'postgres'].map(e => JSON.parse(fs.readFileSync(path.join(evidence, e, 'artifacts.json'), 'utf8')))
  const namesSorted = modules.map(m => m.name).sort(cmpStr)
  const sameKeys = obj => JSON.stringify(Object.keys(obj).sort(cmpStr)) === JSON.stringify(namesSorted)
  if (!sameKeys(proofs) || engines.some(rows => !sameKeys(rows))) {
    throw new Error('Expected both smoke engines to report every changed package')
  }
  for (const mod of modules) {
    if (mod.visibility !== 'public') {
      throw new Error(`Expected a public release package: ${mod.path}`)
    }
    const tag = `${packages[mod.path].component}-v${mod.version}`
    if (git(repository, 'rev-parse', '--verify', `refs/tags/${tag}^{commit}`) !== head) {
      throw new Error(`Publish from the exact release tag: ${tag}`)
    }
    const proof = proofs[mod.name]
    const filename = `${mod.name.replaceAll('/', '_')}-${mod.version}.wapp`
    if (proof.path !== mod.path || proof.version !== mod.version || proof.artifact !== filename || !/^[0-9a-f]{64}$/.test(proof.sha256)) {
      throw new Error(`Invalid verified archive identity: ${mod.name}`)
    }
    for (const rows of engines) {
      const row = rows[mod.name]
      const allowed = mod.path === 'app' ? ['exercised'] : ['exercised', 'packed-only']
      if (!allowed.includes(row.state) || Object.entries(proof).some(([k, v]) => row[k] !== v)) {
        throw new Error(`Smoke evidence differs from the verified archive: ${mod.name}`)
      }
    }
  }
  return { modules, proofs }
}

function publishedArchiveMatches(mod, wippy, expected, registry) {
  const filename = `${mod.module}-${mod.version}.wapp`
  try {
    return withInstalledArtifacts([mod], wippy, (vendor) => {
      const published = path.join(vendor, mod.organization, filename)
      if (!fs.existsSync(published) || !fs.statSync(published).isFile() || digest(published) !== expected) {
        throw new Error(`Published artifact differs from the verified release: ${mod.name}@${mod.version}`)
      }
      return true
    }, { registry })
  } catch (err) {
    const missing = `failed to download module: ${mod.name}@${mod.version}: module not found`
    const combined = `${err.stdout || ''}${err.stderr || ''}`
    if (!combined.includes(missing) || !('status' in err)) throw err
    return false
  }
}

function publishArchive(repository, mod, wippy, artifact, expected, registry) {
  const args = [
    'publish', '--config', path.join(repository, mod.path), '--version', mod.version,
    '--registry', registry,
    '--module-type', mod.type, '--wapp', artifact,
    '--create', '--module-visibility', mod.visibility,
  ]
  try {
    execFileSync(wippy, args, { cwd: repository, env: registryEnv(registry), stdio: 'inherit' })
  } catch (err) {
    if (publishedArchiveMatches(mod, wippy, expected, registry)) return
    throw err
  }
  if (!publishedArchiveMatches(mod, wippy, expected, registry)) {
    throw new Error(`Published artifact is unavailable: ${mod.name}@${mod.version}`)
  }
  console.log(`Verified ${mod.name}@${mod.version}`)
}

export function publishVerified(repository, evidence, wippy, { verifyOnly = false, registry = DEFAULT_HUB_REGISTRY } = {}) {
  const { modules, proofs } = verifiedRelease(repository, evidence, { verifyOnly })
  const companion = modules.filter(m => m.path !== 'app')
  const app = modules.filter(m => m.path === 'app')
  const ordered = [...publicationOrder(repository, companion, wippy), ...app]
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'kickside-publish-verified-'))
  try {
    const staged = new Map()
    for (const mod of ordered) {
      const proof = proofs[mod.name]
      const artifact = path.join(directory, proof.artifact)
      fs.copyFileSync(path.join(evidence, proof.artifact), artifact)
      if (digest(artifact) !== proof.sha256) {
        throw new Error(`Archive bytes differ from the verified release: ${mod.name}`)
      }
      staged.set(mod.name, artifact)
      console.log(`Checked ${mod.name}@${mod.version} sha256:${proof.sha256}`)
    }
    if (verifyOnly) return
    const missing = []
    for (const mod of ordered) {
      if (publishedArchiveMatches(mod, wippy, proofs[mod.name].sha256, registry)) {
        console.log(`Already published with matching digest: ${mod.name}@${mod.version}`)
      } else {
        missing.push(mod)
      }
    }
    for (const mod of missing) {
      publishArchive(repository, mod, wippy, staged.get(mod.name), proofs[mod.name].sha256, registry)
    }
  } finally {
    fs.rmSync(directory, { recursive: true, force: true })
  }
}

export function publish(repository, paths, wippy, { registry = DEFAULT_HUB_REGISTRY } = {}) {
  const modules = companionModules(repository, paths)
  const packages = JSON.parse(fs.readFileSync(path.join(repository, 'release-please-config.json'), 'utf8')).packages
  const head = git(repository, 'rev-parse', 'HEAD')
  if (approvedManifest(repository, head)) {
    throw new Error('This release requires qualified publication with --evidence')
  }
  if (modules.length > 0 && git(repository, 'status', '--porcelain', '--untracked-files=all')) {
    throw new Error('Release must have a clean checkout before building')
  }
  for (const mod of modules) {
    const tag = `${packages[mod.path].component}-v${mod.version}`
    if (git(repository, 'rev-parse', `${tag}^{commit}`) !== head) {
      throw new Error(`Publish from the exact release tag: ${tag}`)
    }
  }
  for (const mod of publicationOrder(repository, modules, wippy)) {
    console.log(`Preparing ${mod.name}@${mod.version}`)
    if (mod.targets.includes('build')) {
      execFileSync('make', ['-C', path.join(repository, mod.path), 'build'], { stdio: 'inherit' })
    }
    withPreparedArtifact(repository, mod, wippy, (artifact) => {
      const expected = digest(artifact)
      if (publishedArchiveMatches(mod, wippy, expected, registry)) {
        console.log(`Already published with matching digest: ${mod.name}@${mod.version}`)
      } else {
        publishArchive(repository, mod, wippy, artifact, expected, registry)
      }
    })
  }
}

function main() {
  let repository = null
  let evidence = null
  let wippy = 'wippy'
  let registry = DEFAULT_HUB_REGISTRY
  let verifyOnly = false
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--repository' && args[i + 1]) repository = args[++i]
    else if (args[i] === '--evidence' && args[i + 1]) evidence = args[++i]
    else if (args[i] === '--wippy' && args[i + 1]) wippy = args[++i]
    else if (args[i] === '--registry' && args[i + 1]) registry = args[++i]
    else if (args[i] === '--verify-only') verifyOnly = true
    else throw new Error(`Unknown argument: ${args[i]}`)
  }
  if (!repository) throw new Error('Usage: node scripts/publish-release-modules.mjs --repository DIR [--evidence DIR] [--wippy BIN] [--registry URL] [--verify-only]')
  if (evidence) {
    publishVerified(path.resolve(repository), path.resolve(evidence), wippy, { verifyOnly, registry })
  } else if (verifyOnly) {
    throw new Error('--verify-only requires --evidence')
  } else {
    publish(path.resolve(repository), JSON.parse(process.env.RELEASE_PATHS_JSON), wippy, { registry })
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main()
  } catch (err) {
    if (err.stdout) process.stderr.write(String(err.stdout))
    if (err.stderr) process.stderr.write(String(err.stderr))
    process.stderr.write(`${err.message}\n`)
    process.exit(1)
  }
}
